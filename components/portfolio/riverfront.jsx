"use client";

import { useEffect, useRef, useState } from "react";

const scenes = [
  { format: "-mobile", media: "(max-aspect-ratio: 5/8), (max-width: 440px)", width: 360, height: 680, left: -280, top: 246 },
  { format: "-portrait", media: "(max-aspect-ratio: 17/20), (max-width: 580px)", width: 440, height: 600, left: -200, top: 173 },
  { format: "-square", media: "(max-aspect-ratio: 6/5), (max-width: 840px)", width: 502, height: 518, left: -138, top: 123 },
  { format: "-landscape", media: "(max-aspect-ratio: 3/2)", width: 590, height: 420, left: -50, top: 36 },
];
const desktop = { width: 640, height: 384, left: 0, top: 0 };

const flock = [
  [344, 138, 4], [365, 124, 6], [385, 132, 3], [381, 111, 4],
  [410, 101, 3], [323, 147, 3], [350, 156, 2],
];

function paint(context, time, night, scene) {
  const { width, height, left, top } = scene;
  context.clearRect(0, 0, width, height);
  context.save();
  context.translate(left, top);
  context.fillStyle = night ? "#211536" : "#442138";
  flock.forEach(([start, level, size], index) => {
    const flight = time * 0.18 + index * 0.3;
    const center = Math.round(start + 19 + Math.sin(flight) * 14);
    const baseline = Math.round(level + Math.cos(flight * 2) * 7 + (width === 440 ? 27 : 0));
    const lift = Math.sin(time * 4 + index * 7) * 0.45 - 0.32;
    for (let pixel = -size; pixel <= size; pixel++) {
      const distance = Math.abs(pixel);
      const curve = Math.sin(distance / size * Math.PI);
      const row = Math.round(distance * lift - size * curve * 0.34);
      context.fillRect(center + pixel, baseline + row, 1, distance < size / 2 && size >= 4 ? 2 : 1);
    }
  });

  context.fillStyle = night ? "#ffe4f7" : "#fff8bb";
  for (let index = 0; index < 140; index++) {
    const depth = (index * 37) % 76;
    const shimmer = Math.sin(time * 2.6 + index * 29);
    const position = 414 + Math.sin(index * 19) * (24 + depth * 0.6);
    context.globalAlpha = Math.max(0, shimmer) * (1 - depth / 100);
    context.fillRect(Math.floor(position + shimmer * 4), 275 + depth, index % 8 + 1, 1);
  }
  context.restore();
}

export function Riverfront({ night, paused }) {
  const canvas = useRef(null);
  const elapsed = useRef(0);
  const [scene, setScene] = useState(desktop);
  const [heart, setHeart] = useState(false);
  const source = (format) => `/portfolio/river${format}${night ? "-night" : ""}.png`;

  useEffect(() => {
    const surface = canvas.current;
    const context = surface.getContext("2d");
    if (!context) return;
    paint(context, elapsed.current, night, scene);
    if (paused) return;

    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        elapsed.current += 0.08;
        paint(context, elapsed.current, night, scene);
      }, 80);
    });
    observer.observe(surface);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [night, scene, paused]);

  useEffect(() => {
    if (!heart) return;
    const timeout = setTimeout(() => setHeart(false), 1600);
    return () => clearTimeout(timeout);
  }, [heart]);

  return (
    <div className="ys-scene">
      <picture>
        {scenes.map(({ media, format }) => (
          <source key={format} media={media} srcSet={source(format)} />
        ))}
        <img
          src={source("")}
          fetchPriority="high"
          alt=""
          onLoad={({ currentTarget }) => {
            setScene(scenes.find(({ width }) => width === currentTarget.naturalWidth) ?? desktop);
          }}
        />
      </picture>
      <canvas ref={canvas} width={scene.width} height={scene.height} aria-hidden="true" />
      <button
        type="button"
        className="ys-cat"
        style={{
          left: `${100 * (576 + scene.left) / scene.width}%`,
          top: `${100 * (312 + scene.top) / scene.height}%`,
        }}
        aria-label="Pet the cat"
        onClick={() => setHeart(true)}
      >
        {heart && (
          <svg viewBox="0 0 11 9" role="img" aria-label="Heart">
            <path fill="#ff5232" d="M1 0h3v1h1v1h1V1h1V0h3v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1V4H0V1h1Z" />
            <path fill="#ffdfac" d="M1 1h2v1H2v1H1Z" />
          </svg>
        )}
      </button>
    </div>
  );
}

const melody = [62, 69, 74, 76, 73, 69, 66, 64, 59, 66, 71, 73, 69, 66, 62, 64,
  55, 62, 69, 71, 74, 71, 66, 62, 57, 64, 69, 76, 73, 69, 64, 61];

function startMusic() {
  const audio = new AudioContext();
  const volume = audio.createGain();
  volume.gain.value = 0.09;
  volume.connect(audio.destination);
  let step = 0;
  let next = audio.currentTime;
  function schedule() {
    while (next < audio.currentTime + 1.5) {
      const note = audio.createOscillator();
      const level = audio.createGain();
      const bass = step % 8 === 0;
      note.frequency.value = 440 * 2 ** ((melody[step] - 69) / 12) / (bass ? 2 : 1);
      level.gain.setValueAtTime(0, next);
      level.gain.linearRampToValueAtTime(bass ? 0.8 : 0.45, next + 0.09);
      level.gain.exponentialRampToValueAtTime(0.001, next + (bass ? 5 : 2.7));
      note.connect(level).connect(volume);
      note.start(next);
      note.stop(next + 5);
      next += 0.53;
      step = (step + 1) % melody.length;
    }
  }
  schedule();
  const timer = setInterval(schedule, 500);
  return () => {
    clearInterval(timer);
    volume.gain.setTargetAtTime(0, audio.currentTime, 0.04);
    setTimeout(() => audio.close(), 200);
  };
}

export function SoundSwitch() {
  const [playing, setPlaying] = useState(false);
  const stop = useRef(null);

  useEffect(() => {
    function silence() {
      if (document.hidden) {
        stop.current?.();
        stop.current = null;
        setPlaying(false);
      }
    }
    document.addEventListener("visibilitychange", silence);
    return () => {
      document.removeEventListener("visibilitychange", silence);
      stop.current?.();
    };
  }, []);

  function toggle() {
    if (playing) {
      stop.current();
      stop.current = null;
    } else {
      stop.current = startMusic();
    }
    setPlaying(!playing);
  }

  return (
    <button className="ys-sound" type="button" onClick={toggle} aria-pressed={playing}>
      <span aria-hidden="true"><i /><i /><i /><i /><i /></span>
      Sound {playing ? "on" : "off"}
    </button>
  );
}
