"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import "./arras-eyes.css";

// Match GooglyEyesEngine's normalized travel, gaze falloff and drop impulse.
function pupilPosition(eye, pointer, tilt, mode, side, elapsed) {
  const { x, y, width, height } = eye.getBoundingClientRect();
  const dx = pointer ? pointer.x - x - width / 2 : 0;
  const dy = pointer ? pointer.y - y - height / 2 : 0;
  const distance = Math.hypot(dx, dy);
  const diameter = eye.offsetWidth;
  const pull = Math.tanh(distance / Math.max(90, diameter * 5.5));
  const angle = Math.atan2(dy, dx) - tilt;
  let horizontal = Math.cos(angle) * pull;
  let vertical = Math.sin(angle) * pull;

  if (mode === "Cross-eyed") {
    horizontal = side * 0.84 + horizontal * 0.36;
    vertical = 0.16 + vertical * 0.36;
  } else if (mode === "Sleepy blink") {
    horizontal *= 0.76;
    vertical = 0.16 + vertical * 0.68;
  }

  if (elapsed < 0.72) {
    const decay = Math.exp(-5.4 * elapsed);
    const sway = side * 0.42 * decay * Math.sin(2 * Math.PI * 3.1 * elapsed);
    const bounce = 0.78 * decay * Math.sin(2 * Math.PI * 3.6 * elapsed);
    horizontal += sway * Math.cos(tilt) + bounce * Math.sin(tilt);
    vertical += bounce * Math.cos(tilt) - sway * Math.sin(tilt);
  }

  const scale = diameter * 0.2 / Math.max(1, Math.hypot(horizontal, vertical));
  return `translate(${horizontal * scale}px, ${vertical * scale}px)`;
}

export function GooglyEyes({ mode = "Classic", scale = 1 }) {
  const pair = useRef(null);

  useEffect(() => {
    const eyes = Array.from(pair.current.children);
    const photo = pair.current.parentElement;
    const draggable = photo.closest(".desk-photo");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pointer = null;
    let frame = null;
    let dropped = -Infinity;
    let visible = false;

    function draw(now) {
      frame = null;
      if (!visible) return;
      const transform = getComputedStyle(photo).transform;
      const matrix = transform === "none" ? null : new DOMMatrixReadOnly(transform);
      const tilt = matrix ? Math.atan2(matrix.b, matrix.a) : 0;
      const elapsed = Math.max(0, now - dropped) / 1000;
      const offsets = eyes.map((eye, index) =>
        pupilPosition(eye, pointer, tilt, mode, index === 0 ? 1 : -1, elapsed)
      );
      eyes.forEach((eye, index) => { eye.firstElementChild.style.transform = offsets[index]; });
      if (elapsed < 0.72) schedule();
    }

    function schedule() {
      if (visible && frame === null) frame = requestAnimationFrame(draw);
    }

    function follow(event) {
      if (!visible || reducedMotion.matches || !event.isPrimary) return;
      pointer = { x: event.clientX, y: event.clientY };
      schedule();
    }

    function rest() {
      pointer = null;
      dropped = -Infinity;
      schedule();
    }

    function wobble() {
      if (reducedMotion.matches) return;
      dropped = performance.now();
      schedule();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      rest();
    });
    observer.observe(photo);
    const resize = new ResizeObserver(schedule);
    resize.observe(eyes[0]);
    const listeners = new AbortController();
    const options = { signal: listeners.signal, passive: true };
    window.addEventListener("pointermove", follow, options);
    window.addEventListener("pointerdown", follow, options);
    window.addEventListener("blur", rest, options);
    // A tap emits pointerleave immediately. Keep looking at the last touch.
    document.documentElement.addEventListener("pointerleave", event => {
      if (event.pointerType !== "touch") rest();
    }, options);
    window.addEventListener("scroll", schedule, options);
    reducedMotion.addEventListener("change", rest, options);
    photo.addEventListener("transitionend", schedule, options);
    draggable?.addEventListener("lostpointercapture", wobble, options);
    draggable?.addEventListener("keydown", schedule, options);
    return () => {
      listeners.abort();
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [mode]);

  return (
    <span className="googly-pair" data-mode={mode} style={{ "--eye-scale": scale }} aria-hidden="true" ref={pair}>
      <span className="googly-eye"><i /></span>
      <span className="googly-eye"><i /></span>
    </span>
  );
}

export function GooglyDemo() {
  return (
    <div className="luna-preview">
      <img src="/puremac/arras/desk/luna.webp" width="1350" height="900" alt="Luna, a gray and white cat, wearing googly eyes" />
      <GooglyEyes />
    </div>
  );
}

const modes = ["Original", "Classic", "Cross-eyed", "Sleepy blink"];

export function GooglyTour() {
  const [mode, setMode] = useState("Classic");
  const [scale, setScale] = useState(1);
  return (
    <details className="tour-feature" name="arras-tour">
      <summary>Googly Eyes <ChevronDown size={19} /></summary>
      <p id="googly-eyes">Move your pointer or tap the photo. On Mac, Arras finds faces in pictures of people and pets. Classic is free. Pro adds adjustable eye size, Cross-eyed and Sleepy blink. <a href="/guides/googly-eyes-on-mac">Put them on your photos →</a></p>
      <div className="eye-size">
        <label htmlFor="eye-scale">Eye size</label>
        <input id="eye-scale" type="range" min="0.6" max="1.8" step="0.1" value={scale}
          disabled={mode === "Original"} onChange={event => setScale(event.target.valueAsNumber)} />
        <output htmlFor="eye-scale">{scale.toFixed(1)}×</output>
      </div>
      <div className="tour-shot">
        <div className="luna-preview">
          <img src="/puremac/arras/desk/luna.webp" width="1350" height="900" loading="lazy" alt="Luna, a gray and white cat" />
          {mode !== "Original" && <GooglyEyes mode={mode} scale={scale} />}
        </div>
        <div className="eye-styles" role="group" aria-label="Preview Googly Eyes">
          {modes.map(name => (
            <button key={name} type="button" aria-pressed={mode === name} onClick={() => setMode(name)}>{name}</button>
          ))}
        </div>
      </div>
    </details>
  );
}
