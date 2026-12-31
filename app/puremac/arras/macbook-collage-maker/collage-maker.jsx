"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, ImagePlus, Shuffle, X } from "lucide-react";
import { collageLayout, coverCrop, macScreens, printBorder } from "@/lib/collage-layout.mjs";
import "./collage-maker.css";

const samples = ["italy", "cove", "milo", "bike", "island", "poppies", "hike"].map(name => ({ name, url: `/puremac/arras/desk/${name}.webp` }));
const styles = ["grid", "uncropped", "prints"];
const colors = ["#f5f1e8", "#ffffff", "#191a1c", "#913e28", "#8b9b7c", "#a9c4d8", "#e9c7c5"];
const maxPhotos = 40;
const maxSide = 2600; // Enough detail for a 5K wallpaper without holding every original in memory.
let nextId = 1;
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

async function readPhoto(url, name, sample = false) {
  const image = new Image();
  image.src = url;
  await image.decode();
  const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  const small = document.createElement("canvas");
  const thumb = 132 / Math.min(canvas.width, canvas.height);
  small.width = small.height = 132;
  const context = small.getContext("2d");
  context.fillStyle = "#f5f1e8"; // JPEG has no transparency, so stickers get paper behind them.
  context.fillRect(0, 0, 132, 132);
  context.drawImage(canvas, (132 - canvas.width * thumb) / 2, (132 - canvas.height * thumb) / 2, canvas.width * thumb, canvas.height * thumb);
  return { id: nextId++, name, sample, canvas, ratio: canvas.width / canvas.height, thumb: small.toDataURL("image/jpeg", .8) };
}

function paint(canvas, width, photos, screen, options, selected) {
  const scale = width / screen.width;
  canvas.width = Math.round(width);
  canvas.height = Math.round(screen.height * scale);
  const context = canvas.getContext("2d");
  context.imageSmoothingQuality = "high";
  context.fillStyle = options.color;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const cells = collageLayout(photos.map(photo => photo.ratio), screen, options);
  for (const cell of cells) {
    const { canvas: photo, id } = photos[cell.index];
    const [w, h] = [cell.width * scale, cell.height * scale];
    context.save();
    context.translate((cell.x + cell.width / 2) * scale, (cell.y + cell.height / 2) * scale);
    context.rotate(cell.angle);
    if (options.style === "prints") {
      context.shadowColor = "#0000004d";
      context.shadowBlur = w * .06;
      context.shadowOffsetY = w * .02;
      context.fillStyle = "#fffefa";
      context.fillRect(-w / 2, -h / 2, w, h);
      context.shadowColor = "transparent";
      const side = w * printBorder.side;
      const photoWidth = w - side * 2;
      const photoHeight = h * (1 - printBorder.bottom) - side;
      const { sx, sy, sw, sh } = coverCrop(photo.width, photo.height, photoWidth / photoHeight);
      context.drawImage(photo, sx, sy, sw, sh, -w / 2 + side, -h / 2 + side, photoWidth, photoHeight);
    } else {
      context.beginPath();
      context.roundRect(-w / 2, -h / 2, w, h, options.rounded ? screen.height * scale * .014 : 0);
      context.clip();
      const { sx, sy, sw, sh } = coverCrop(photo.width, photo.height, w / h);
      context.drawImage(photo, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
    }
    context.restore();
    if (id === selected) {
      context.save();
      context.translate((cell.x + cell.width / 2) * scale, (cell.y + cell.height / 2) * scale);
      context.rotate(cell.angle);
      context.lineWidth = 6;
      context.strokeStyle = "#125791";
      context.strokeRect(-w / 2, -h / 2, w, h);
      context.restore();
    }
  }
  return cells;
}

export default function CollageMaker({ storeUrl, text }) {
  const preview = useRef(null);
  const cells = useRef([]);
  const picker = useRef(null);
  const [photos, setPhotos] = useState([]);
  const [screenId, setScreenId] = useState("air-13");
  const [style, setStyle] = useState("grid");
  const [color, setColor] = useState(colors[0]);
  const [gap, setGap] = useState(2);
  const [rounded, setRounded] = useState(true);
  const [icons, setIcons] = useState(false);
  const [seed, setSeed] = useState(3);
  const [selected, setSelected] = useState(null);
  const [dropping, setDropping] = useState(false);
  const [status, setStatus] = useState("");
  const [saved, setSaved] = useState(false);
  const screen = macScreens.find(item => item.id === screenId);

  useEffect(() => {
    let cancelled = false;
    Promise.allSettled(samples.map(({ url, name }) => readPhoto(url, name, true))).then(results => {
      const loaded = results.filter(result => result.status === "fulfilled").map(result => result.value);
      if (!cancelled) setPhotos(current => current.length ? current : loaded);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (preview.current) cells.current = paint(preview.current, 1600, photos, screen, { style, color, gap: gap / 100, rounded, icons, seed }, selected);
  }, [photos, screen, style, color, gap, rounded, icons, seed, selected]);

  const addFiles = useCallback(async files => {
    const list = [...files].filter(file => file.type.startsWith("image/") || /\.(heic|heif|jpe?g|png|webp|avif|gif|tiff?)$/i.test(file.name));
    if (!list.length) return;
    setSaved(false);
    setStatus(text.adding);
    const added = [];
    const failed = [];
    for (const file of list.slice(0, maxPhotos)) {
      const url = URL.createObjectURL(file);
      try { added.push(await readPhoto(url, file.name)); } catch { failed.push(file.name); }
      URL.revokeObjectURL(url);
    }
    if (added.length) {
      setSelected(null);
      setPhotos(current => [...current.filter(photo => !photo.sample), ...added].slice(0, maxPhotos));
    }
    const heic = failed.some(name => /\.hei[cf]$/i.test(name));
    setStatus(failed.length
      ? `${fill(text.failed, { names: failed.slice(0, 3).join(", ") + (failed.length > 3 ? " +" + (failed.length - 3) : "") })}${heic ? ` ${text.heic}` : ""}`
      : list.length > maxPhotos ? fill(text.limit, { n: maxPhotos }) : "");
  }, [text]);

  useEffect(() => {
    const paste = event => { if (event.clipboardData?.files.length) addFiles(event.clipboardData.files); };
    window.addEventListener("paste", paste);
    return () => window.removeEventListener("paste", paste);
  }, [addFiles]);

  function choose(id) {
    if (selected === null || selected === id) return setSelected(selected === id ? null : id);
    setPhotos(current => {
      const next = [...current];
      const [from, to] = [selected, id].map(key => next.findIndex(photo => photo.id === key));
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
    setSelected(null);
  }

  function chooseOnPreview(event) {
    const box = preview.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * screen.width;
    const y = (event.clientY - box.top) / box.height * screen.height;
    const hit = cells.current.findLast(cell => {
      const [dx, dy] = [x - cell.x - cell.width / 2, y - cell.y - cell.height / 2];
      const [cos, sin] = [Math.cos(-cell.angle), Math.sin(-cell.angle)];
      return Math.abs(dx * cos - dy * sin) <= cell.width / 2 && Math.abs(dx * sin + dy * cos) <= cell.height / 2;
    });
    if (hit) choose(photos[hit.index].id); else setSelected(null);
  }

  function shuffle() {
    setSelected(null);
    setSeed(value => value + 1);
    setPhotos(current => {
      const next = [...current];
      for (let i = next.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
  }

  function save() {
    const canvas = document.createElement("canvas");
    paint(canvas, screen.width, photos, screen, { style, color, gap: gap / 100, rounded, icons, seed }, null);
    canvas.toBlob(blob => {
      if (!blob) return setStatus(text.tooBig);
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `collage-wallpaper-${screen.width}x${screen.height}.jpg`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 10000);
      setStatus("");
      setSaved(true);
    }, "image/jpeg", .94);
  }

  const drop = {
    onDragOver: event => { if (event.dataTransfer.types.includes("Files")) { event.preventDefault(); setDropping(true); } },
    onDragLeave: event => { if (!event.currentTarget.contains(event.relatedTarget)) setDropping(false); },
    onDrop: event => { event.preventDefault(); setDropping(false); addFiles(event.dataTransfer.files); },
  };
  const usingSamples = photos.length > 0 && photos.every(photo => photo.sample);

  return (
    <section className="ar-wrap collage-maker" aria-label={text.tool} {...drop}>
      <div className="cm-stage">
        <div className="cm-preview" data-dropping={dropping} style={{ aspectRatio: `${screen.width} / ${screen.height}` }}>
          <canvas ref={preview} width="1600" height="1040" role="img" onClick={chooseOnPreview}
            aria-label={fill(text.preview, { screen: screen.name, style: text[style], n: photos.length })} />
          {!photos.length && <p className="cm-empty">{text.drop}</p>}
        </div>
        <ul className="cm-photos" aria-label={text.photos}>
          {photos.map(photo => (
            <li key={photo.id}>
              <button type="button" className="cm-thumb" aria-pressed={photo.id === selected} onClick={() => choose(photo.id)}
                aria-label={fill(selected !== null && selected !== photo.id ? text.swap : text.select, { photo: photo.name })}>
                <img src={photo.thumb} width="66" height="66" alt="" />
              </button>
              <button type="button" className="cm-remove" aria-label={fill(text.remove, { photo: photo.name })}
                onClick={() => { setSelected(null); setPhotos(current => current.filter(item => item.id !== photo.id)); }}><X size={13} /></button>
            </li>
          ))}
        </ul>
        <p className="cm-hint" role="status">{status || (selected !== null ? text.chooseHint : usingSamples ? text.samples : text.swapHint)}</p>
      </div>
      <div className="cm-controls">
        <button type="button" className="cm-add" onClick={() => picker.current.click()}><ImagePlus size={18} /> {text.add}</button>
        <input ref={picker} type="file" accept="image/*,.heic,.heif" multiple hidden onChange={event => { addFiles(event.target.files); event.target.value = ""; }} />
        <label className="cm-field">{text.yourMac}
          <select value={screenId} onChange={event => setScreenId(event.target.value)}>
            {macScreens.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
          <small>{screen.width} × {screen.height} {text.pixels}</small>
        </label>
        <fieldset className="cm-field"><legend>{text.layout}</legend>
          <div className="cm-styles">{styles.map(id => (
            <label key={id}><input type="radio" name="collage-style" value={id} checked={style === id} onChange={() => setStyle(id)} /><span>{text[id]}</span></label>
          ))}</div>
        </fieldset>
        <fieldset className="cm-field"><legend>{text.background}</legend>
          <div className="cm-colors">
            {colors.map((value, index) => <label key={value} title={text.colors[index]}><input type="radio" name="collage-color" value={value} checked={color === value} onChange={() => setColor(value)} aria-label={text.colors[index]} /><span style={{ background: value }} /></label>)}
            <label className="cm-custom" title={text.anyColor}><input type="color" value={color} onChange={event => setColor(event.target.value)} aria-label={text.anyColor} /></label>
          </div>
        </fieldset>
        <label className="cm-field">{text.gap}
          <input type="range" min="0" max="6" step=".5" value={gap} onChange={event => setGap(Number(event.target.value))} />
        </label>
        {style !== "prints" && <label className="cm-check"><input type="checkbox" checked={rounded} onChange={event => setRounded(event.target.checked)} /> {text.rounded}</label>}
        <label className="cm-check"><input type="checkbox" checked={icons} onChange={event => setIcons(event.target.checked)} /> {text.icons}</label>
        <div className="cm-actions">
          <button type="button" className="cm-shuffle" onClick={shuffle} disabled={photos.length < 2}><Shuffle size={16} /> {text.shuffle}</button>
          <button type="button" className="cm-save" onClick={save} disabled={!photos.length}><Download size={17} /> {text.download}</button>
        </div>
        <p className="cm-saved" role="status">{saved && <>{text.saved} <a href={storeUrl}>{text.get}</a>.</>}</p>
      </div>
    </section>
  );
}
