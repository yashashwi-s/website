import { LaunchPage, launchMetadata } from "../launch";
import { launchAssets as shots } from "../launch-data";
import { ReferenceStudy } from "../arras-upcoming";

export const metadata = launchMetadata("reference");

function StudyImage({ shot }) {
  return <a href={shot.src} aria-label={`Enlarge image — ${shot.alt}`}>
    <img {...shot} className="launch-visual" loading="lazy" />
  </a>;
}

export default function ReferencePage() {
  return <LaunchPage path="reference" title={<>Reference boards <em>for artists.</em></>}
    intro="Keep a photo beside your canvas. Try the grid, compare light and dark or copy a palette swatch here. These tools are free on Mac. The iPad Reference tab requires Pro with Reference."
    visual={<ReferenceStudy priority />}>
    <section className="ar-wrap launch-steps">
      <div><p className="launch-kicker">Mac · Pro with Reference</p><h2>A whole board, <em>in one click.</em></h2>
        <p>Choose New Board… and select pictures, a folder or a .pur file. Each picture keeps its crop, notes and position. A board holds up to 200 pictures.</p>
        <a href="/guides/reference-images-on-mac-desktop">Start with a single floating image →</a>
      </div>
      <div><h3>Keep the canvas in view</h3>
        <p>Float Board brings the whole set forward and puts the previous board away. Right-click a thumbnail to use the picture on another board. Deleting a board keeps its pictures. Board membership stays on this Mac, outside .arras backups.</p>
        <h3>Bring your pictures across</h3>
        <p>Mac imports embedded PNG and JPEG pictures from PureRef (.pur) files. Layouts, drawings and text notes stay in the original file. On iPad, study individual photos beside a drawing app in Split View or Slide Over.</p>
        <a href="/vs/pureref">Compare the two workflows →</a>
      </div>
    </section>
    <div className="ar-wrap board-shots">
      <StudyImage shot={shots.boards} />
      <StudyImage shot={shots.reference} />
    </div>
    <section className="ar-wrap launch-pair">
      <StudyImage shot={shots.study} />
      <article><p className="launch-kicker">Mac · Pro with Reference</p>
        <h2>Keep your place <em>as you draw.</em></h2>
        <p>Open Study Window for a larger, resizable view that floats across Spaces and beside full-screen apps. Slide opacity from 100% down to 35% to see your drawing beneath the photo.</p>
        <p>Step through the board with ⌘← and ⌘→. Press M to mirror, G for grids, V for views, R to measure or I for the color picker. Use = and − to zoom, then 0 to reset.</p>
      </article>
    </section>
    <section className="ar-wrap launch-pair">
      <article><p className="launch-kicker">Mac &amp; iPad · Pro with Reference</p>
        <h2>Find the <em>shadow shapes.</em></h2>
        <p>Start with two values, called notan. Then separate the reflected light from the midtones with three, four or five values. Move Balance to shift the boundaries together.</p>
        <h3>Sample the original color</h3>
        <p>Drag the eyedropper over the picture to read its hex code and lightness from 0 to 100, even in grayscale. Select the readout to copy the hex.</p>
        <h3>Compare proportions</h3>
        <p>Measure the lantern room and choose Set as Unit. Measure the whole lighthouse to see how many lantern rooms tall it is. Square Cells and Diagonals stay attached to the picture as you mirror it or zoom up to 800%.</p>
      </article>
      <div className="shot-row study-views">
        <figure><StudyImage shot={shots.notan} /><figcaption>Two values</figcaption></figure>
        <figure><StudyImage shot={shots.values} /><figcaption>Four values</figcaption></figure>
      </div>
    </section>
    <div className="ar-wrap study-details" role="group" aria-label="Pro with Reference tools on iPad">
      <figure><StudyImage shot={shots.picker} /><figcaption><strong>Color picker</strong>The yellow feathers read #DDA82E, with a lightness of 72.</figcaption></figure>
      <figure><StudyImage shot={shots.unit} /><figcaption><strong>Set as Unit</strong>The lighthouse is 4.80 times the height of its lantern room.</figcaption></figure>
      <figure><StudyImage shot={shots.grid} /><figcaption><strong>Square Cells &amp; Diagonals</strong>Use the intersections to place the tower and horizon.</figcaption></figure>
    </div>
    <section className="ar-wrap launch-pair">
      <article><p className="launch-kicker">Mac &amp; iPad · Pro with Reference</p>
        <h2>From gestures <em>to long poses.</em></h2>
        <p>Warm-up starts with ten 30-second sketches. Class builds to a ten-minute pose. Long study ends with half an hour for one drawing. Add a chime between poses or practice full screen on iPad.</p>
        <StudyImage shot={shots.classes} />
      </article>
      <article><p className="launch-kicker">Free on Mac</p><h2>Start with <em>one image.</em></h2>
        <p>Use the regular grid, grayscale, two-value notan, squint, mirror, palette, measuring, fixed-time drawing, crop and notes. Set a fixed session to stop after 5, 10 or 20 photos.</p>
        <p>Paid Mac study tools require the App Store edition. Past paid Mac buyers and anyone who bought Pro before December 18, 2026 already have Pro with Reference.</p>
        <a href="/pro">Check your upgrade options →</a></article>
    </section>
  </LaunchPage>;
}
