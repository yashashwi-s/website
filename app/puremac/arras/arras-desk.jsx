"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ImagePlus, RotateCcw, Shuffle, Snowflake } from "lucide-react";
import { GooglyEyes } from "./arras-eyes";

const photos = [
  { id: "italy", width: 710, height: 726, title: "Italian coastal village" },
  { id: "bike", width: 900, height: 506, title: "Red bicycle" },
  { id: "poppies", width: 816, height: 586, title: "California poppies" },
  { id: "milo", width: 570, height: 680, title: "Milo the golden retriever" },
];

const wallpapers = ["balloons", "tide", "night"];
const media = "/puremac/arras/desk/";

function DragPhoto({ photo, slot, onMove, customPhoto, children }) {
  const pointer = useRef(null);
  const [position, setPosition] = useState(null);
  const [dragging, setDragging] = useState(false);

  function move(target, x, y) {
    const desk = target.parentElement;
    const edgeX = target.offsetWidth / 2;
    const edgeY = target.offsetHeight / 2;
    setPosition({
      left: `${100 * Math.max(edgeX, Math.min(x, desk.clientWidth - edgeX)) / desk.clientWidth}%`,
      top: `${100 * Math.max(edgeY, Math.min(y, desk.clientHeight - edgeY)) / desk.clientHeight}%`,
    });
  }

  function start(event) {
    if (!event.isPrimary || event.button !== 0 || pointer.current) return;
    const target = event.currentTarget;
    pointer.current = { id: event.pointerId, x: target.offsetLeft - event.clientX, y: target.offsetTop - event.clientY };
    target.setPointerCapture(event.pointerId);
    setDragging(true);
    onMove();
  }

  function drag(event) {
    const origin = pointer.current;
    if (origin?.id !== event.pointerId) return;
    move(event.currentTarget, origin.x + event.clientX, origin.y + event.clientY);
  }

  function nudge(event) {
    const step = event.shiftKey ? 40 : 10;
    const direction = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
    if (!direction) return;
    event.preventDefault();
    onMove();
    const target = event.currentTarget;
    move(target, target.offsetLeft + direction[0], target.offsetTop + direction[1]);
  }

  return (
    <div className={`desk-photo desk-${photo.id} slot-${slot}`} style={position} data-moving={dragging}
      tabIndex={0} role="group" aria-label={`${customPhoto ? 'Your picture' : photo.title}. Drag or use the arrow keys to move.`}
      onPointerDown={start} onPointerMove={drag} onKeyDown={nudge}
      onLostPointerCapture={event => {
        if (pointer.current?.id !== event.pointerId) return;
        pointer.current = null;
        setDragging(false);
      }}>
      <div className="desk-print">
        <img loading="lazy" width={photo.width} height={photo.height}
          sizes="(max-width: 680px) 36vw, 22vw"
          srcSet={customPhoto ? undefined : `/puremac/arras/2.6/${photo.id}-320.webp 320w, /puremac/arras/2.6/${photo.id}-480.webp 480w, ${media}${photo.id}.webp ${photo.width}w`}
          src={customPhoto || `${media}${photo.id}.webp`} alt={customPhoto ? "Your picture" : photo.title} draggable={false} />
        {children}
        {photo.id === "italy" && <span className="desk-writing">{customPhoto ? "" : "Cinque Terre "}<span>♡</span></span>}
      </div>
    </div>
  );
}

export function Snowfall() {
  return <div className="desk-snow" aria-hidden="true">
    {Array.from({ length: 84 }, (_, index) => (
      <i key={index} style={{ left: `${index * 37 % 101}%`, width: 2 + index * 13 % 5,
        animationDuration: `${6 + index * 19 % 10}s`, animationDelay: `${-index * 2.37}s` }} />
    ))}
  </div>;
}

export default function ArrasDesk() {
  const [scene, setScene] = useState("balloons");
  const [eyes, setEyes] = useState(true);
  const [snow, setSnow] = useState(false);
  const [layout, setLayout] = useState(0);
  const [front, setFront] = useState(null);
  const [customPhoto, setCustomPhoto] = useState(null);
  const [photoError, setPhotoError] = useState(false);
  const photoInput = useRef(null);
  const currentRequest = useRef(0);

  useEffect(() => () => {
    if (customPhoto) URL.revokeObjectURL(customPhoto);
  }, [customPhoto]);

  async function choosePhoto(file) {
    if (!file) return;
    const request = ++currentRequest.current;
    const image = new Image();
    const url = URL.createObjectURL(file);
    image.src = url;
    try {
      await image.decode();
      if (request !== currentRequest.current) {
        URL.revokeObjectURL(url);
        return;
      }
      setPhotoError(false);
      setCustomPhoto(url);
      setFront('italy');
    } catch {
      URL.revokeObjectURL(url);
      if (request === currentRequest.current) setPhotoError(true);
    }
  }

  function reset() {
    currentRequest.current++;
    setPhotoError(false);
    setCustomPhoto(null);
    setScene("balloons");
    setEyes(true);
    setSnow(false);
    setLayout(previous => previous - previous % photos.length + photos.length);
    setFront(null);
  }

  return (
    <div className="desk" data-scene={scene}
      onDragOver={event => { if (event.dataTransfer.types.includes("Files")) event.preventDefault(); }}
      onDrop={event => {
        if (!event.dataTransfer.files.length) return;
        event.preventDefault();
        choosePhoto(event.dataTransfer.files[0]);
      }}>
      <picture key={scene} className="desk-sky">
        {scene === "balloons" && <source media="(max-width: 680px)" srcSet={`${media}balloons-small.webp`} />}
        <img alt="" loading="lazy" width="2400" height="1600" src={`${media}${scene}.webp`} />
      </picture>
      <header className="desk-copy">
        <h2>Try it <em>on your desk.</em></h2>
        <p>Drag a print or add your own photo. Try Pro effects like washi tape and snow.</p>
      </header>
      <div className="desk-stage" data-front={front} key={layout}>
        {photos.map((photo, index) => (
          <DragPhoto key={photo.id} photo={photo} customPhoto={photo.id === "italy" && customPhoto}
            slot={(index + layout) % photos.length} onMove={() => setFront(photo.id)}>
            {photo.id === "milo" && eyes && <GooglyEyes scale={1.3} />}
          </DragPhoto>
        ))}
        {!front && layout % photos.length === 0 && <div className="desk-hint" aria-hidden="true">
          Drag me!
          <svg width="72" height="47" viewBox="0 0 72 47" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M69 4C57 25 30 39 5 30m0 0 15-7M5 30l11 12" /></svg>
        </div>}
      </div>
      {snow && <Snowfall />}
      <div className="desk-dock" role="group" aria-label="Customize the sample desktop">
        {photoError && <p role="alert" className="desk-error">Try a JPEG, PNG or WebP image.</p>}
        {wallpapers.map(name => <button type="button" key={name} className="desk-swatch" aria-pressed={scene === name}
          aria-label={`${name} wallpaper`} onClick={() => setScene(name)}>
          <img loading="lazy" width="144" height="96" src={`${media}${name}-swatch.webp`} alt="" />
        </button>)}
        <span className="desk-divider" />
        <input type="file" hidden ref={photoInput} accept="image/*" onChange={event => {
          choosePhoto(event.target.files[0]);
          event.target.value = "";
        }} />
        <button type="button" aria-label="Try your photo" onClick={() => photoInput.current.click()}><ImagePlus /></button>
        <button type="button" aria-label="Googly Eyes" aria-pressed={eyes} onClick={() => {
          setEyes(!eyes);
          setFront("milo");
        }}>
          <span className="googly-icon" aria-hidden="true">
            <span className="googly-eye"><i /></span>
            <span className="googly-eye"><i /></span>
          </span>
        </button>
        <button type="button" onClick={() => setSnow(!snow)} aria-pressed={snow} aria-label={snow ? "Stop snow" : "Let it snow"}><Snowflake /></button>
        <button type="button" onClick={() => { setLayout(layout + 1); setFront(null); }} aria-label="Shuffle photos"><Shuffle /></button>
        <button type="button" onClick={reset} aria-label="Reset desktop"><RotateCcw /></button>
      </div>
      <a className="desk-explore" href="#pricing"><ArrowDown size={16} /> See pricing</a>
    </div>
  );
}
