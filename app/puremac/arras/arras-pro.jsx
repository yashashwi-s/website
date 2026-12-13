"use client";

import { useState } from "react";
import {
  ArrowUpRight, Clapperboard, Eye, Frame, LampDesk, NotebookPen, Pin, Snowflake, Sticker,
} from "lucide-react";
import { GooglyEyes } from "./arras-eyes";
import { Snowfall } from "./arras-desk";

const looks = [
  {
    id: "decorations", title: "Decorations", icon: Snowflake,
    description: "Pick from 12 seasonal Desktop Decorations. Brush snow off a frame, hang lights across it or let fireflies drift past. Festival sets include Diwali diyas, Holi colors and Ramadan lanterns.",
    options: ["String lights", "Snow", "Fireflies"],
  },
  {
    id: "film", title: "Film Lab", icon: Clapperboard,
    description: "Choose Classic, Square or Wide Instant, Half-frame pair, Photo-booth strip or Expired film. Develop a print instantly, in a minute or tomorrow at 7 am. Shake a developing photo to speed it up.",
    options: ["Classic Instant", "Expired film", "Half-frame pair"],
  },
  {
    id: "hanging", title: "Hanging Frames", icon: Pin,
    description: "Hang a print from a nail, tape it up or pin it in place. Try a magnet or bulldog clip. Let go to see it swing, or set it slightly crooked.",
    options: ["Nail & string", "Washi tape", "Pushpin"],
  },
  {
    id: "materials", title: "Frame Materials", icon: Frame,
    description: "Mount your photo in walnut, brass or gallery white. Give it the edges of a film negative, a postage stamp or torn paper.",
    options: ["Postage stamp", "Walnut", "Gallery white"],
  },
  {
    id: "notes", title: "Photo Notes", icon: NotebookPen,
    description: "Flip Over is free. With Pro, write the date, place and a memory on the back of the photo. Pick archival paper, postcard, lined note or dark slate.",
    options: ["Back", "Front"],
  },
  {
    id: "cutout", title: "Stickers & Depth", icon: Sticker,
    description: "Lift a subject out of a photo on your Mac. Add a die-cut edge or give the foreground and background a little depth as the pointer moves.",
    options: ["Sticker", "3D depth"],
  },
  {
    id: "eyes", title: "Googly Eyes", icon: Eye,
    description: "Choose an iris color, resize the eyes or have faces watch each other. Try the free Classic look alongside two of the Pro styles.",
    options: ["Sleepy blink", "Cross-eyed", "Classic"],
  },
  {
    id: "setups", title: "Smart Setups", icon: LampDesk,
    description: "Open a reference collection when Work Focus starts, then bring back your weekend photos at sunset. Switch by Focus, time or Mac appearance.",
    options: ["Day", "Night"],
  },
];

function StringLights() {
  return <div className="pro-lights">{[0, 1].map(loop => (
    <span key={loop}>
      {Array.from({ length: 8 }, (_, index) => {
        const x = (index + 0.5) / 8;
        return <i key={index} style={{
          left: `${x * 100}%`,
          top: `${Math.sqrt(1 - (2 * x - 1) ** 2) * 100}%`,
          animationDelay: `-${(index * 3 + loop) % 7 * 0.4}s`,
        }} />;
      })}
    </span>
  ))}</div>;
}

function ProPrint({ look, option }) {
  if (look.id === "cutout" || look.id === "eyes") {
    return (
      <div className="pro-pet">
        <div className="desk-milo">
          <img src={look.id === "cutout" && option === "Sticker" ? "/puremac/arras/2.6/sticker.webp" : "/puremac/arras/desk/milo.webp"} alt="" loading="lazy" />
          {look.id === "eyes" && <GooglyEyes mode={option} scale={1.5} />}
        </div>
      </div>
    );
  }
  const [photo, caption] = {
    Day: ["hills", "Color study"],
    Night: ["bike", "Sunday ride"],
  }[option] ?? ["cove", "Big Sur, California"];
  return (
    <div className="pro-print">
      <div className="pro-paper">
        <div className="pro-exposure">
          <img key={option} width="900" height="600" sizes="(max-width: 600px) 80vw, 450px"
            srcSet={photo === "cove" ? "/puremac/arras/2.6/cove-320.webp 320w, /puremac/arras/2.6/cove-480.webp 480w, /puremac/arras/2.6/cove-720.webp 720w, /puremac/arras/desk/cove.webp 900w" : undefined}
            src={`/puremac/arras/desk/${photo}.webp`} alt="" loading="lazy" />
          {option === "Half-frame pair" && <img src="/puremac/arras/desk/hike.webp" loading="lazy" alt="" />}
        </div>
        <span>{caption}</span>
        {option === "String lights" && <StringLights />}
      </div>
      {look.id === "notes" && (
        <div className="pro-note">
          <small>Big Sur · 14 June</small>
          <p>We missed the turn twice. Found this little cove instead. I’d take the long way again.</p>
          <span>♡</span>
        </div>
      )}
    </div>
  );
}

export default function ProShowcase({ pro, version, storeUrl }) {
  const [look, setLook] = useState(looks[0]);
  const [option, setOption] = useState(look.options[0]);

  function tilt(event) {
    if (option !== "3D depth" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--shift", `${(event.clientX - rect.left) / rect.width - 0.5}`);
  }

  return (
    <section id="whats-new" className="pro-scene" data-option={option} aria-labelledby="pro-title">
      <div className="ar-wrap pro-layout" id="arras-pro">
        <header className="pro-heading">
          <a href="/changelog">New in Arras {version} <ArrowUpRight size={16} /></a>
          <h2 id="pro-title">Arras <em>Pro.</em></h2>
          <p>{pro.price} one-time purchase · <a href="#pricing">Compare plans</a></p>
        </header>
        <div className="pro-choices" role="group" aria-label="Explore Arras Pro">
          {looks.map(item => (
            <button key={item.id} type="button" aria-pressed={item === look}
              onClick={() => { setLook(item); setOption(item.options[0]); }}>
              <item.icon size={19} strokeWidth={1.6} />{item.title}
            </button>
          ))}
        </div>
        <div className="pro-sample">
          <div className="pro-stage" onPointerMove={tilt}
            onPointerLeave={event => event.currentTarget.style.removeProperty("--shift")}>
            <ProPrint look={look} option={option} />
            {look.id === "notes" && (
              <button type="button" className="flip-print" aria-label="Flip photo over"
                onClick={() => setOption(option === "Front" ? "Back" : "Front")} />
            )}
            {option === "Fireflies" && <div className="pro-flies">
              {Array.from({ length: 28 }, (_, index) => <i key={index} style={{
                left: `${index * 47 % 100}%`, top: `${index * 13 % 100}%`, animationDelay: `-${index * 0.59}s`,
              }} />)}
            </div>}
          </div>
          <div className="pro-options" role="group" aria-label={`Preview ${look.title}`}>
            {look.options.map(name => <button type="button" key={name} aria-pressed={option === name}
              onClick={() => setOption(name)}>{name}</button>)}
          </div>
        </div>
        <div className="pro-copy">
          <p aria-live="polite">{look.description}</p>
          <a href={storeUrl}>Get Arras free <ArrowUpRight size={18} /></a>
          <p>Preview Pro on your photos before buying. If you paid for Arras on the Mac App Store before it became free, you get Pro for life, including Reference.</p>
        </div>
      </div>
      {option === "Snow" && <Snowfall />}
    </section>
  );
}
