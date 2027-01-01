import { LaunchPage, launchMetadata, SyncPrivacy } from "../launch";
import { launchAssets as shots } from "../launch-data";
import { FeatureClip } from "../arras-demo";
import { DeviceArt } from "../arras-upcoming";

export const metadata = launchMetadata("iphone-ipad");
export default function MobilePage() {
  return <LaunchPage path="iphone-ipad" title={<>A framed photo for <em>your Home Screen.</em></>}
    intro="The frame is the widget. Choose a gallery mat, an instant print or a photo that runs to the rounded edges. Free widgets, coming soon for iOS and iPadOS 17 or later."
    visual={<DeviceArt priority />}>
    <section className="ar-wrap launch-steps">
      <div><p className="launch-kicker">Your first widget</p><h2>One photo. <em>Two crops.</em></h2>
        <p>Keep a portrait centered in a small square and show the whole group in a wide frame. Arras remembers both views.</p>
        <a href="/faq#mobile-widgets">Widget setup and help →</a>
      </div>
      <div><h3>1. Pick a size</h3>
        <p>Save a photo in Arras or choose Add Example Photos for four ready-made prints. Add Arras Photo from the widget gallery, then touch and hold it and choose Edit Widget. Pick your print or shuffle the library hourly.</p>
        <h3>2. Adjust the frame</h3>
        <p>Tap the Home Screen widget to open its crop. Drag to move, pinch or slide to zoom up to 4×, or choose Show whole photo. Reset centers the photo. Copy one crop to the other shape, or adjust each with VoiceOver. Small and Large use Square. Medium and Extra Large use Wide.</p>
        <h3>3. Leave a note</h3>
        <p>Write down the place or the story behind the shot. Press the small turn-over button in the corner of your widget to read it.</p>
      </div>
    </section>
    <div className="ar-wrap shot-row phone-row">
      {[shots.crop, shots.looks, shots.note].map(shot => <img key={shot.src} {...shot} loading="lazy" />)}
    </div>
    <section className="ar-wrap launch-pair" aria-label="iPhone widget demonstrations">
      <FeatureClip name="crop-motion" label="Pinch and drag to reframe" />
      <FeatureClip name="flip" label="Turn a widget over" />
    </section>
    <section className="ar-wrap launch-pair">
      <article>
        <h2>On the <em>nightstand.</em></h2>
        <p>Use a StandBy photo widget while your iPhone charges on its side. For a Lock Screen photo widget, choose the circle or the note. Both use your square crop.</p>
        <div className="shot-row">
          <img {...shots.standby} loading="lazy" />
          <img {...shots.slideshow} loading="lazy" />
        </div>
        <p>Pro will add Photo Frame on iPhone and iPad. Set the pace of a full-screen slideshow, shuffle the pictures or show a clock.</p>
        <p className="shot-note">The Lock Screen and StandBy picture is an illustration made with real Arras widgets.</p>
      </article>
      <article>
        <h2>More room <em>on iPad.</em></h2>
        <p>Give a landscape the width of an Extra Large widget. Pinch to zoom in on a detail or fit the entire picture in the wide crop.</p>
        <img {...shots.wide} className="launch-visual" loading="lazy" />
        <p>Every widget size will be free, including Extra Large. So will Plain, Gallery and Instant. Dark, Brass and Walnut will need Pro. One Arras Pro purchase will cover your Mac, iPhone and iPad.</p>
        <a href="/reference">Explore Reference on Mac →</a>
      </article>
    </section>
    <SyncPrivacy />
  </LaunchPage>;
}
