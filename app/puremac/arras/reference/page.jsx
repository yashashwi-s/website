import Image from "next/image";
import { LaunchPage, launchMetadata } from "../launch";
import { launchAssets as shots } from "../launch-data";
import { ReferenceStudy } from "../arras-upcoming";
import { guides } from "../guides/guide-data";

export const metadata = launchMetadata("reference");

function StudyImage({ shot }) {
  return <a href={shot.src} aria-label={`Enlarge image — ${shot.alt}`}>
    <img {...shot} className="launch-visual" loading="lazy" />
  </a>;
}

// The composed 1920 × 1200 scenes also used by the guides.
function Scene({ name, alt, sizes = "(max-width: 900px) 90vw, 46vw" }) {
  const src = `/puremac/arras/2.6/${name}.webp`;
  return <a href={src} aria-label={`Enlarge image — ${alt}`}>
    <Image src={src} width={1920} height={1200} sizes={sizes} alt={alt} className="launch-visual" />
  </a>;
}

const DETAIL = "(max-width: 700px) 38vw, 30vw";
const studyGuides = [
  "keep-references-on-top-of-figma", "grid-over-photo-for-drawing-mac", "value-study-from-photo-mac",
  "hex-color-from-image-on-mac", "gesture-drawing-with-your-own-photos", "mood-board-on-mac",
  "open-pur-file-on-mac", "reference-image-apps-for-mac",
];

export default function ReferencePage() {
  return <LaunchPage path="reference" title={<>Reference boards <em>for artists and designers.</em></>}
    intro="Keep the picture beside your canvas and look closer without switching apps. Try the grid, compare light and dark or copy a color here. These tools are free on Mac."
    visual={<ReferenceStudy priority />}>
    <section className="ar-wrap launch-steps">
      <div><p className="launch-kicker">Mac · Pro with Reference</p><h2>A whole board, <em>in one click.</em></h2>
        <p>Choose New Board… and select pictures, a folder or a .pur file. Each picture keeps its crop, notes and position. A board holds up to 200 pictures.</p>
        <a href="/guides/reference-images-on-mac-desktop">Start with a single floating image →</a>
      </div>
      <div><h3>Keep the canvas in view</h3>
        <p>Float Board brings the whole set forward and puts the previous board away. Right-click a thumbnail to use the picture on another board. Deleting a board keeps its pictures. Board membership stays on this Mac, outside .arras backups.</p>
        <h3>Bring your pictures across</h3>
        <p>Mac imports embedded PNG and JPEG pictures from PureRef (.pur) files. Layouts, drawings and text notes stay in the original file.</p>
        <a href="/vs/pureref">Compare the two workflows →</a>
      </div>
    </section>
    <div className="ar-wrap board-shots board-pair">
      <StudyImage shot={shots.boards} />
      <Scene name="reference-beside-canvas-mac" alt="A half-painted macaw on a MacBook with its reference photo floating beside it" />
    </div>
    <section className="ar-wrap launch-pair">
      <article><p className="launch-kicker">For designers · Mac</p>
        <h2>The brief stays <em>on top.</em></h2>
        <p>Float photos, screenshots and a page of the brand PDF above Figma or Illustrator. They keep their size while you zoom around the file, and there’s nothing to clear out before handover. This part is free.</p>
        <p>Click a color under any picture to copy its hex code. With Pro with Reference, keep a board for each client and sample any spot with the color picker.</p>
        <a href="/guides/keep-references-on-top-of-figma">Keep references on top of Figma →</a>
      </article>
      <Scene name="design-references-beside-work-mac" alt="A café identity in a design window with three reference photos floating beside it" />
    </section>
    <section className="ar-wrap launch-pair">
      <StudyImage shot={shots.study} />
      <article><p className="launch-kicker">Mac · Pro with Reference</p>
        <h2>Keep your place <em>as you draw.</em></h2>
        <p>Open Study Window for a larger, resizable view that floats across Spaces and beside full-screen apps. Slide opacity from 100% down to 35% to see your drawing beneath the photo.</p>
        <p>Step through the board with ⌘← and ⌘→. Press M to mirror, G for grids, V for views, R to measure or I for the color picker. Use = and − to zoom, then 0 to reset.</p>
      </article>
    </section>
    <section className="ar-wrap launch-pair">
      <article><p className="launch-kicker">Mac · Pro with Reference</p>
        <h2>Find the <em>shadow shapes.</em></h2>
        <p>Start with two values, called notan. Then separate the reflected light from the midtones with three, four or five values. Move Balance to shift the boundaries together.</p>
        <p>The color picker reads lightness from 0 to 100 as well as hex, even while you’re looking at the picture in gray.</p>
        <a href="/guides/value-study-from-photo-mac">Make a value study →</a>
      </article>
      <Scene name="value-study-from-photo-mac" alt="A macaw photo beside the same photo in five, four, three and two values" />
    </section>
    <div className="ar-wrap study-details" role="group" aria-label="Pro with Reference tools">
      <figure><Scene sizes={DETAIL} name="hex-color-from-photo-mac" alt="The color picker on a red tulip beside a poster in the same red" /><figcaption><strong>Color picker</strong>The tulip reads #D3554E, and so does the poster.</figcaption></figure>
      <figure><Scene sizes={DETAIL} name="measure-proportions-photo-mac" alt="A fox measured in Arras, reading 2.54 times the unit" /><figcaption><strong>Set as Unit</strong>Measure the head once. From ears to paws, this fox is 2.54 heads tall.</figcaption></figure>
      <figure><Scene sizes={DETAIL} name="grid-over-photo-for-drawing-mac" alt="A square grid over a macaw photo beside a drawing on a matching grid" /><figcaption><strong>Square Cells &amp; Diagonals</strong>The grid stays fixed to the picture as you mirror it or zoom up to 800%.</figcaption></figure>
    </div>
    <section className="ar-wrap launch-pair">
      <article><p className="launch-kicker">Mac · Pro with Reference</p>
        <h2>From gestures <em>to long poses.</em></h2>
        <p>Warm-up starts with ten 30-second sketches. Class builds to a ten-minute pose. Long study ends with half an hour for one drawing. Add a chime between poses.</p>
        <Scene name="gesture-drawing-your-own-photos-mac" alt="Timed drawing settings beside a running pose" />
      </article>
      <article><p className="launch-kicker">Free on Mac</p><h2>Start with <em>one image.</em></h2>
        <p>Use the regular grid, grayscale, two-value notan, squint, mirror, palette, measuring, fixed-time drawing, crop and notes. Set a fixed session to stop after 5, 10 or 20 photos.</p>
        <p>Paid Mac study tools require the App Store edition. If you paid for the Mac app before it became free, you already have Pro with Reference.</p>
        <a href="/pro#compare">Compare free and paid →</a></article>
    </section>
    <section className="ar-wrap launch-steps study-guides">
      <div><h2>Try it on <em>your own picture.</em></h2>
        <p>Short guides with pictures. Most of them need nothing but the free app.</p></div>
      <ul>{studyGuides.map(slug => <li key={slug}><a href={`/guides/${slug}`}>{guides[slug].title} →</a></li>)}</ul>
    </section>
  </LaunchPage>;
}
