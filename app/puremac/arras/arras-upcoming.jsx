"use client";

import { useState } from "react";
import { launchAssets } from "./launch-data";
import HeroImage from "./hero-image";
import { Check, Grid3x3 } from "lucide-react";

const palette = ["#1C2716", "#32492F", "#506443", "#738C4F", "#96A959", "#9FAB8B"];

export function ReferenceStudy({ priority = false }) {
  const [filter, setFilter] = useState("Original");
  const [grid, setGrid] = useState(true);
  const [message, setMessage] = useState("");

  async function copyColor(color) {
    try {
      await navigator.clipboard.writeText(color);
      setMessage(`Copied ${color}`);
    } catch {
      setMessage(color);
    }
  }

  return (
    <figure className="reference-study">
      <div className="reference-print">
        <div className="reference-image" data-grid={grid} data-filter={filter}>
          <picture>
            <source type="image/avif" srcSet={launchAssets.hills.srcSet.replaceAll(".webp", ".avif")} sizes={launchAssets.hills.sizes} />
            <img loading={priority ? "eager" : "lazy"} {...launchAssets.hills} fetchPriority={priority ? "high" : "auto"} />
          </picture>
        </div>
        <div className="reference-palette">
          {palette.map(color => (
            <button key={color} type="button" aria-label={`Copy ${color}`} title={`Copy ${color}`}
              style={{ background: color }} onClick={() => copyColor(color)}>
              {message === `Copied ${color}` && <Check size={18} color={color === "#96A959" || color === "#9FAB8B" ? "#191a1c" : "white"} />}
            </button>
          ))}
        </div>
      </div>
      <div className="study-controls" role="group" aria-label="Study the photograph">
        {["Original", "Grayscale", "Notan"].map(name => (
          <button type="button" key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
        ))}
        <button type="button" aria-label="Rule of thirds grid" title="Rule of thirds grid"
          aria-pressed={grid} onClick={() => setGrid(!grid)}><Grid3x3 size={18} /></button>
      </div>
      <figcaption aria-live="polite">{message || "Select a swatch to copy its color."}</figcaption>
    </figure>
  );
}

export function DeviceArt({ priority = false }) {
  return <div className="device-screens">
    <HeroImage shot={launchAssets.tablet} sizes="(max-width: 600px) 56vw, (max-width: 900px) 360px, 330px" fetchPriority={priority ? "high" : "auto"} loading={priority ? "eager" : "lazy"} />
    <HeroImage shot={launchAssets.phone} loading={priority ? "eager" : "lazy"} />
  </div>;
}

export function MobileStory() {
  return <section id="upcoming" className="upcoming" aria-label="Coming soon to iPhone and iPad">
    <div className="ar-wrap"><article className="device-preview">
      <div className="upcoming-copy">
        <p className="upcoming-label">Coming soon</p>
        <h2>Next up: <em>iPhone &amp; iPad.</em></h2>
        <p>Frame a favorite for your Home Screen, Lock Screen or StandBy. Pinch and drag to crop it once for square widgets and once for wide ones.</p>
        <p>Tap a Home Screen widget to adjust the picture. Write a note on the back and use the corner button to turn it over. The widgets will be free.</p>
        <a href="/iphone-ipad">See what’s coming →</a>
      </div>
      <figure className="launch-shot">
        <img {...launchAssets.devices} loading="lazy" />
        <figcaption>Arras on iPhone and iPad, coming soon</figcaption>
      </figure>
    </article></div>
  </section>;
}

export default function ReferenceStory() {
  return <section className="upcoming" aria-label="Reference for artists and designers">
    <div className="ar-wrap"><article id="reference" className="reference-preview">
      <div className="upcoming-copy">
        <p className="upcoming-label">For artists and designers · Mac</p>
        <h2>Arras <em>Reference.</em></h2>
        <p>Build a board from pictures, a folder or images inside a PureRef (.pur) file. Float the whole board above Photoshop, Figma or your drawing app. Put it away in a click.</p>
        <p>Floating a picture is free, and so are the grid, the palette and two-value notan. Pro with Reference adds the Study Window, boards, color picking and drawing classes.</p>
        <a href="/reference">See Reference →</a>
      </div>
      <img className="launch-visual" {...launchAssets.boards} loading="lazy" />
    </article></div>
  </section>;
}
