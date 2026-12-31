export const revalidate = 3600;
import { arrasProduct } from "@/data/arras-product";
import { getArrasLinks } from "../arras-links";
import SupportPage from "../support-page";
import { CollageAppData, LanguageLinks, ScreenSizes, collageMetadata, collageStoreUrl } from "./collage-page";
import CollageMaker from "./collage-maker";
import { collageText } from "./collage-text";

const TITLE = "Free MacBook Collage Maker for Wallpapers | Arras";
const DESCRIPTION = "Make a photo collage wallpaper at the exact size of your MacBook screen. Free, no account and no watermark, and your photos never leave your Mac.";

export const metadata = collageMetadata("en", TITLE, DESCRIPTION);

export default async function CollageMakerPage() {
  const links = await getArrasLinks();
  const storeUrl = collageStoreUrl(links);
  return <>
    <CollageAppData language="en" name="MacBook Collage Maker" description={DESCRIPTION} />
    <SupportPage links={links} active="macbook-collage-maker" label="Free tool" title="MacBook collage maker"
      intro="Add your photos, pick your Mac and download a wallpaper that fits its screen exactly. There’s no account, no watermark and nothing is uploaded."
      tool={<CollageMaker storeUrl={storeUrl} text={collageText.en} />}
      sections={[["make", "Make a collage"], ["set", "Set it as your wallpaper"], ["sizes", "MacBook wallpaper sizes"], ["layouts", "Which layout to choose"], ["private", "Where your photos go"], ["editable", "A collage you can keep changing"]]}>
      <section id="make">
        <h2>Make a collage for your MacBook</h2>
        <ol className="ar-steps">
          <li><strong>Add your photos.</strong> Click Add photos, drop them on the preview or paste them. You can use up to 40.</li>
          <li><strong>Choose your Mac.</strong> The picture is made at that screen’s real pixel size, so it stays sharp.</li>
          <li><strong>Pick a layout and a background.</strong> Shuffle until you like the order, or click two photos to swap them.</li>
          <li><strong>Download it.</strong> You get one JPEG, ready to use as a wallpaper.</li>
        </ol>
        <p>If you keep files on your desktop, turn on Leave room for desktop icons. The photos move left and the column where macOS stacks your icons stays clear.</p>
      </section>
      <section id="set">
        <h2>Set it as your wallpaper</h2>
        <p>In Finder, open Downloads, Control-click the collage and choose Set Desktop Picture. If it isn’t in the menu, look under Services.</p>
        <p>You can also open System Settings → Wallpaper, scroll down to Your Photos and click Add Photo.</p>
      </section>
      <section id="sizes">
        <h2>MacBook wallpaper sizes</h2>
        <p>These are the native screen sizes in pixels. They’re the sizes this collage maker uses.</p>
        <ScreenSizes head={["Mac or display", "Wallpaper size"]} label="Wallpaper sizes for Mac screens" />
        <p>To check yours, choose Apple menu → About This Mac → More Info and look under Displays.</p>
      </section>
      <section id="layouts">
        <h2>Which layout to choose</h2>
        <p>Fill the screen covers the desktop edge to edge. The rows stay close to each photo’s shape, with a little trimmed where it has to fit. It works best with six or more pictures.</p>
        <p>Whole photos keeps every picture in its own shape, with nothing cut off. Pick it when you have tall portraits and wide views together.</p>
        <p>Instant prints scatters your photos as white-bordered prints with a small tilt. Six to twelve pictures look right on a 13-inch screen.</p>
      </section>
      <section id="private">
        <h2>Where your photos go</h2>
        <p>Nowhere. The collage is drawn by your own browser, so your pictures aren’t sent to us or anyone else, and they’re gone when you close the tab. Safari opens HEIC photos from an iPhone. Chrome and Firefox need a JPEG or PNG.</p>
      </section>
      <section id="editable">
        <h2>A collage you can keep changing</h2>
        <p>A wallpaper is finished once you’ve saved it. If you’d like to move a picture next week, or swap one for a newer photo, make the collage on the desktop itself. <a href={storeUrl}>Arras</a> is a free Mac app that puts each photo on your desktop as its own piece. Drag them, resize them, add frames and captions, and group them so they move together.</p>
        <p><a href={`${links.guides}/mac-desktop-collage`}>Make a collage that lives on your desktop →</a> · <a href={`${links.guides}/how-to-make-a-collage-on-mac`}>Five ways to make a collage on a Mac →</a></p>
        <p className="ar-fine">This tool is made by <a href={arrasProduct.publisher.url}>{arrasProduct.publisher.name}</a>, the maker of Arras. The photos in the sample collage are stock pictures.</p>
        <LanguageLinks current="en" />
      </section>
    </SupportPage>
  </>;
}
