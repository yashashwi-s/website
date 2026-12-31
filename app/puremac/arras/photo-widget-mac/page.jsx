export const revalidate = 3600;
import Image from "next/image";
import { arrasProduct } from "@/data/arras-product";
import { getArrasAppStoreOffer, getArrasWebsiteStoreUrl } from "@/lib/arras-installation.mjs";
import { getArrasLinks } from "../arras-links";
import SupportPage, { supportMetadata } from "../support-page";

const TITLE = "Photo Widget for Mac: Any Photo, Any Size, Free | Arras";
const DESCRIPTION = "Put a photo widget on your Mac or MacBook desktop that shows the whole picture. Add frames, collages and slideshows. Free on the Mac App Store.";

export const metadata = supportMetadata("photo-widget-mac", TITLE, DESCRIPTION, { ogImage: "/puremac/arras/2.6/macbook-photo-wall-social.jpg" });

function Scene({ name, alt, children }) {
  return <figure className="ar-desktop-shot">
    <Image src={`/puremac/arras/2.6/${name}.webp`} width={1920} height={1200} sizes="(max-width: 800px) calc(100vw - 40px), 840px" alt={alt} />
    <figcaption>{children}</figcaption>
  </figure>;
}

export default async function PhotoWidgetPage() {
  const links = await getArrasLinks();
  const storeOffer = getArrasAppStoreOffer(arrasProduct, "site-photo-widget");
  const storeUrl = getArrasWebsiteStoreUrl(arrasProduct);
  const guide = slug => `${links.guides}/${slug}`;
  const install = <div className="ar-download-actions">
    <a className="ar-button" href={storeOffer ? storeUrl : `${links.home}#install`}>Get Arras, free on the Mac App Store <span aria-hidden="true">↗</span></a>
  </div>;
  return <SupportPage links={links} active="photo-widget-mac" label="Photo widget for Mac" title="A photo widget for your Mac"
    intro="Arras puts your photos on the desktop, whole. Any picture, any size, in a frame if you like one. It’s free, and it works on every Mac and MacBook with macOS 14 or later."
    sections={[["whole", "The whole photo"], ["add", "Add one in a minute"], ["frames", "Frames and prints"], ["collages", "Collages and slideshows"], ["macbook", "On a MacBook"], ["free", "What’s free"], ["questions", "Questions"]]}>
    {install}
    <Scene name="macbook-photo-wall" alt="Framed photos, instant prints and a dog sticker arranged on a MacBook desktop">Every photo here is its own widget. Move one and the others stay put.</Scene>
    <section id="whole">
      <h2>See the whole photo</h2>
      <p>The widgets that come with macOS have fixed sizes, so a photo gets trimmed until it fits. Arras does it the other way round and gives the photo a frame in its own shape. Tall portraits stay tall. Wide views stay wide. Pull a corner to make one as big as you like.</p>
      <Scene name="photo-widget-sizes" alt="A lighthouse photo trimmed to small, medium and large widget sizes, beside the whole photo in a white frame">One photo in three fixed widget sizes, and the same photo in Arras.</Scene>
    </section>
    <section id="add">
      <h2>Add a photo widget in a minute</h2>
      <ol className="ar-steps">
        <li><strong>Install Arras.</strong> Get it free from the Mac App Store and open it. Its icon appears in the menu bar.</li>
        <li><strong>Drop in a photo.</strong> Drag any picture from Finder onto that icon. You can also pick from your Photos library.</li>
        <li><strong>Put it where you want it.</strong> Drag it around the desktop and pull a corner to resize it.</li>
      </ol>
      <p><a href={guide("how-to-add-photo-widgets-on-macbook")}>The full guide, with Apple’s Photos widget too →</a></p>
    </section>
    <section id="frames">
      <h2>Frame it</h2>
      <p>Give a photo a thin frame, a mat, a soft shadow or the white border of an instant print. Walnut and Gallery white are free right now as well. Tilt it, round the corners, or cut your dog out and stick them on top of a window.</p>
      <Scene name="photo-frames-mac" alt="One mountain photo in walnut, gallery white, brass, film negative, postage stamp and torn paper frames">Six frame materials on the same photo.</Scene>
      <p><a href={guide("photo-frames-for-mac-desktop")}>Choose a frame for your photo →</a> · <a href={guide("stickers-on-mac-desktop")}>Make a sticker →</a></p>
    </section>
    <section id="collages">
      <h2>Make a collage or play a folder</h2>
      <p>Drag one photo onto another and they become a collage you can keep editing. Link a Finder folder or a Photos album and a single frame plays through it, picking up new pictures as you add them. GIFs and silent videos play on the desktop too.</p>
      <Scene name="folder-slideshow-mac" alt="A framed mountain photo with four more photos waiting behind it">One frame, a whole folder of photos.</Scene>
      <p><a href={guide("mac-desktop-collage")}>Make a desktop collage →</a> · <a href={guide("mac-desktop-slideshow-from-finder-folder")}>Play a folder as a slideshow →</a></p>
    </section>
    <section id="macbook">
      <h2>A photo widget for your MacBook</h2>
      <p>On a laptop, one photo beside your work goes a long way. It keeps its color when you switch to another app, and it can sit under your icons, on the desktop or above every window. Plug in a monitor and Arras remembers what goes where. Photos can hide for calls and full-screen apps.</p>
      <Scene name="photo-widgets-beside-work-mac" alt="Four framed photos on a MacBook desktop beside an open document">Photos beside a document on a MacBook.</Scene>
      <p><a href={guide("macbook-neo-widget-ideas")}>Layouts for the MacBook Neo →</a> · <a href={guide("aesthetic-macbook-widgets")}>Six desktop ideas to copy →</a></p>
    </section>
    <section id="free">
      <h2>What’s free</h2>
      <p>As many photos, collages and slideshows as you want, for as long as you want, with no account and no ads. <a href="/pro">Arras Pro</a> is one payment for extras like brass frames, instant film and desktop decorations. There’s no subscription.</p>
      <p>Your photos stay on your Mac unless you turn on iCloud sync. <a href={links.security}>Read about privacy →</a></p>
      {install}
    </section>
    <section id="questions">
      <h2>Questions people ask</h2>
      <h3>Can I choose one exact photo?</h3>
      <p>Yes. Pick any file on your Mac and it stays there until you change it. You don’t need to make an album.</p>
      <h3>Does it work with Apple’s widgets?</h3>
      <p>Yes. Keep your calendar and weather, and put photos around them.</p>
      <h3>Will my photo turn black and white?</h3>
      <p>No. macOS can fade its own widgets when you open an app. Arras photos keep their color. <a href={guide("fix-mac-desktop-photo-widget-black-and-white")}>Here’s how to stop the others fading →</a></p>
      <h3>Which Macs does it run on?</h3>
      <p>Any Mac with macOS 14 Sonoma or later, Apple silicon or Intel.</p>
      <h3>How does it compare with other photo widgets?</h3>
      <p>We put it next to five others, with prices. <a href={guide("best-mac-desktop-photo-widget-apps")}>See the best photo widgets for Mac →</a></p>
    </section>
    <p className="ar-fine">Arras is made by <a href={arrasProduct.publisher.url}>{arrasProduct.publisher.name}</a>. The desktops on this page were arranged with stock photos.</p>
  </SupportPage>;
}
