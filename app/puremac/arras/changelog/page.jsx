export const revalidate = 3600;
import { arrasProduct } from "@/data/arras-product";
import { getArrasLinks } from "../arras-links";
import SupportPage, { supportMetadata } from "../support-page";

export const metadata = supportMetadata("changelog", "Arras 2.6 Changelog | Mac, iPhone & iPad", "Explore Arras 2.6 with iPhone and iPad widgets, iCloud sync, Mac Quick Controls, seasonal decorations and Reference boards.");

export default async function ChangelogPage() {
  const links = await getArrasLinks();
  return <SupportPage links={links} active="changelog" label="Published updates" title="What’s new in Arras." intro="One App Store listing now covers Mac, iPhone and iPad. From 2.6.0, new features ship through the App Store."
    sections={[["v260", "2.6.0"], ["v253", "2.5.3"], ["v252", "2.5.2"], ["v251", "2.5.1"], ["v250", "2.5.0"]]}>
    <section id="v260">
      <h2>2.6.0</h2>
      <p><strong>Mac App Store edition.</strong> Arras is now free on the Mac App Store as Arras: Photo Widgets. Photo, GIF, Live Photo and video widgets, editable collages, slideshows, linked folders and Photos albums, frames, layers, snapping and backups cost nothing. New free Googly Eyes finds the faces of people and pets on your Mac, follows the pointer and wobbles when you drag and drop a photo.</p>
      <p><strong>Flip Over.</strong> Double-click a new still photo to see its paper back. For an existing frame, right-click and choose Flip Over.</p>
      <p><strong>Arras Pro.</strong> Preview an effect on your own photo before buying. A one-time purchase unlocks twelve Desktop Decorations, six Film Lab stocks, five ways to hang a photo, six frame materials and extra Googly Eyes styles. You can also lift a subject into a sticker, add 3D depth, write a memory on the back of a print and switch saved setups with Focus, appearance or time of day.</p>
      <p>Everyone who paid for Arras on the Mac App Store before it became free gets Pro with Reference for life. Seasonal picks are free for everyone. Look for the Free label in Decorations and the photo inspector.</p>
      <p><strong><a href="/iphone-ipad">iPhone and iPad.</a></strong> Add framed widgets to the Home Screen, Lock Screen or StandBy. Set separate square and wide crops. Tap to adjust a picture or use the corner button to read its back note. Photo Frame plays a full-screen slideshow with Pro on iPhone or Pro with Reference on iPad.</p>
      <p><strong>Mac Quick Controls.</strong> Click the menu bar icon for a live map of your desktop. Drag and resize widgets or switch setups. Right-click for the full menu. The compact Arras window puts each widget’s settings beside its preview.</p>
      <p><strong>Optional iCloud sync.</strong> Sync photos, looks, names, crops and notes privately with Pro on Mac and iPhone or Pro with Reference on iPad. Find incoming pictures in Add → From iPhone &amp; iPad… on Mac.</p>
      <p><strong><a href="/reference">Reference.</a></strong> Pro with Reference lets you float boards on Mac, import pictures from .pur files and open Study Window. On Mac and iPad it adds three to five values, color picking, proportions, square grids, diagonals and drawing classes. <a href="/pro">Check prices and upgrade eligibility →</a></p>
      <p><strong>Final direct download.</strong> 2.6.0 is the last direct-download release. It updates the menu bar icon, shows a one-time farewell sheet and adds a Move to App Store… command that brings widgets, collages and slideshows across after confirmation, leaving the previous library intact. It receives no further updates and keeps working without locks.</p>
      <p><a href={`${arrasProduct.repositoryUrl}/releases`} referrerPolicy="origin">Release notes on GitHub ↗</a></p>
    </section>
    <section id="v253">
      <h2>2.5.3 · November 26, 2026</h2>
      <p>Update announcement links now open only when they point to an HTTPS website without embedded credentials. If Arras is moved during an update, rollback preserves the previous backup copy without disturbing the moved app or any replacement at the original path.</p>
      <p>Added Support Arras to the direct-download menu bar and Rate Arras to the Mac App Store menu bar, along with an optional native rating prompt after three active days in the Store edition.</p>
      <p><a href={`${arrasProduct.repositoryUrl}/releases/tag/v2.5.3`} referrerPolicy="origin">Full 2.5.3 release notes ↗</a></p>
    </section>
    <section id="v252">
      <h2>2.5.2</h2>
      <p>Large backups use less memory. Arras reads and writes media in small chunks, verifies imported files, and cleans up partial files if an import is cancelled or fails.</p>
      <p>Desktop setups and recovery snapshots stay in sync when a save is interrupted. Linked folders can rebuild missing local copies, and the updater keeps the previous app until the new version finishes starting.</p>
      <p><a href={`${arrasProduct.repositoryUrl}/releases/tag/v2.5.2`} referrerPolicy="origin">Full 2.5.2 release notes ↗</a></p>
    </section>
    <section id="v251"><h2>2.5.1 · November 1, 2026</h2><p>Keep visible videos, animated images and slideshows playing when macOS reports its full-display Dock helper above them. Real covering windows and energy-saving policies still pause playback.</p><p>Recover unreadable libraries from a backup while preserving damaged data. Prepare backups in the background with bounded resource use, and report failed widget changes to Shortcuts.</p><p>The direct-download footer puts Update, Star and Support together. Privacy explains the separate Store edition without Arras usage statistics, which was a paid app at the time. The Store 2.5.1 footer shows Supported with a red heart.</p><p><a href="https://github.com/yashashwi-s/Arras/releases/tag/v2.5.1" referrerPolicy="origin">Full 2.5.1 release notes ↗</a></p></section>
    <section id="v250"><h2>2.5.0 · October 18, 2026</h2><p>Editable desktop collages with independent photos, live boundary fitting and text labels. Visual appearance presets, Copy Appearance, Reference Tools, linked Photos albums and folders, saved Setups and arrangement Undo.</p><p>The universal direct download is Developer ID signed and notarized by Apple. Limited configuration and milestone statistics are disclosed in Privacy; photos, filenames, paths and layouts are excluded.</p><p><a href="https://github.com/yashashwi-s/Arras/releases/tag/v2.5.0" referrerPolicy="origin">Full 2.5.0 release notes ↗</a></p></section>
    <p><a href={`${links.home}#install`}>Get Arras, free on the Mac App Store →</a> · <a href={links.faqs}>Setup and feature questions</a></p>
  </SupportPage>;
}
