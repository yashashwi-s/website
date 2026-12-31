"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, X } from "lucide-react";
import { launchAssets } from "./launch-data";

const { film } = launchAssets;
const narrow = "(max-width: 600px)";
const base = "/puremac/arras/2.6/";

function MusicCredit() {
  return <>Music — <a href="https://incompetech.com/music/royalty-free/mp3-royaltyfree/Big%20Rock.mp3">“Big Rock”</a> by Kevin MacLeod (incompetech.com), edited for this video under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</>;
}

// Feature excerpts and the full film only load on an explicit request.
export function FeatureClip({ name, label }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  function toggle() {
    const video = ref.current;
    if (!video.paused) return video.pause();
    video.loop = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!video.src) video.src = base + name + ".mp4";
    video.play().catch(() => { video.controls = true; });
  }
  return <figure className="feature-clip">
    <div className="clip-frame">
      {!started && <img width="960" height="540" alt="" src={base + name + ".webp"} loading="lazy" />}
      <video width="960" height="540" muted playsInline preload="none" ref={ref}
        aria-label={label} onPlaying={() => setStarted(true)}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    </div>
    <figcaption><button type="button" onClick={toggle}>
      {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? "Pause" : "Play"} · {label}
    </button></figcaption>
  </figure>;
}

export default function ArrasDemo() {
  const preview = useRef(null);
  const dialog = useRef(null);
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);
  const visible = useRef(false);
  const pausedByVisitor = useRef(false);

  // The silent preview starts by itself, but only once the page has loaded (so it
  // never competes with the poster) and only while at least half of it is on screen.
  function autoplayPreview() {
    const video = preview.current;
    if (!video) return;
    if (!visible.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return video.pause();
    if (!loaded.current || pausedByVisitor.current || dialog.current.open || navigator.connection?.saveData) return;
    video.muted = true; // Server-rendered `muted` isn't reliable, and browsers block autoplay with sound.
    video.loop = true;
    video.play().catch(() => {}); // Low Power Mode can refuse: the poster and play button stay.
  }

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.intersectionRatio >= .5;
      autoplayPreview();
    }, { threshold: .5 });
    const start = () => { loaded.current = true; autoplayPreview(); };
    observer.observe(preview.current);
    motion.addEventListener("change", autoplayPreview);
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", autoplayPreview);
      removeEventListener("load", start);
    };
  }, []);

  function togglePreview() {
    const video = preview.current;
    pausedByVisitor.current = !video.paused;
    if (!video.paused) return video.pause();
    video.loop = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    video.play().catch(() => setReady(false));
  }

  function playFilm() {
    preview.current.pause();
    dialog.current.showModal();
    player.current.currentTime = 0;
    player.current.play().catch(() => {}); // Native controls remain available.
  }

  return (
    <figure className="film-print">
      <div className="film-screen">
        <picture>
          <source type="image/avif" media={narrow} srcSet={film.vertical.srcSet.replaceAll(".webp", ".avif")} sizes={film.vertical.sizes} width="648" height="1152" />
          <source media={narrow} srcSet={film.vertical.srcSet} sizes={film.vertical.sizes} width="648" height="1152" />
          <source type="image/avif" srcSet={film.landscape.srcSet.replaceAll(".webp", ".avif")} sizes={film.landscape.sizes} />
          <img {...film.landscape} fetchPriority="high" />
        </picture>
        <video id="arras-demo" aria-hidden="true" ref={preview} muted playsInline preload="none"
          width="960" height="540" disablePictureInPicture data-ready={ready}
          onPlaying={() => { setPlaying(true); setReady(true); }}
          onPause={() => setPlaying(false)} onError={() => setReady(false)}>
          <source media={narrow} src={film.verticalLoop} type="video/mp4" />
          <source src={film.loop} type="video/mp4" />
        </video>
        <button type="button" className="film-toggle" aria-controls="arras-demo"
          aria-label={playing ? "Pause preview" : "Play silent preview"} onClick={togglePreview}>
          {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </button>
      </div>
      <figcaption>
        <button type="button" onClick={playFilm} aria-haspopup="dialog">
          <Play size={18} fill="currentColor" /> Play film with sound
        </button>
        <span>0:47</span>
      </figcaption>
      <details className="film-notes"><summary>Film transcript &amp; music</summary>
        <p>{film.transcript}</p><p>The iPhone and iPad app shown is coming soon.</p><p><MusicCredit /></p>
      </details>
      <dialog className="desk-film" ref={dialog} aria-label="Arras 2.6 launch film"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onCancel={() => player.current.pause()} onClose={() => { player.current.pause(); autoplayPreview(); }}>
        <button type="button" aria-label="Close film" onClick={() => dialog.current.close()}><X /></button>
        <video ref={player} controls playsInline preload="none" width="1440" height="810"
          aria-label="Arras 2.6 launch film. Music only, with on-screen titles.">
          <source src={film.webm} type='video/webm; codecs="av01.0.08M.08, opus"' />
          <source src={film.src} type="video/mp4" />
          <track kind="captions" srcLang="en" label="English" src={`${base}arras-launch.vtt`} />
        </video>
        <p>Includes Pro effects. The iPhone and iPad app shown is coming soon.</p>
        <p><MusicCredit /></p>
      </dialog>
    </figure>
  );
}
