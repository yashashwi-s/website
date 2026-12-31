import { summarizeArrasProduct } from "@/data/arras-product";
import { getArrasProduct } from "@/lib/arras-product";
import { getArrasInstallation, getArrasAppStoreOffer, getArrasWebsiteStoreUrl } from "@/lib/arras-installation.mjs";
import { launchSummary, ARRAS_SUPPORT_EMAIL, ARRAS_FREE_FEATURES, ARRAS_PRO_FEATURES } from "@/lib/arras-support.mjs";
import { guides } from "../guides/guide-data";
import { comparisons } from "../vs/comparison-data";

export const revalidate = 3600;

export async function GET() {
  const product = await getArrasProduct();
  const facts = summarizeArrasProduct(product);
  const installation = getArrasInstallation(product);
  const storeOffer = getArrasAppStoreOffer(product);
  const base = product.canonicalUrl.replace(/\/$/, "");
  const guideLines = Object.entries(guides)
    .map(([slug, g]) => `- [${g.title}](${base}/guides/${slug}): ${g.description}`)
    .join("\n");
  const vsLines = Object.entries(comparisons)
    .map(([slug, c]) => `- [${c.title}](${base}/vs/${slug}): ${c.description}`)
    .join("\n");

  const text = `# ${product.name}

> ${product.shortDescription}

${launchSummary(product)}

[Watch the 47-second launch film](${base}/puremac/arras/2.6/launch.mp4) · Music — [“Big Rock”](https://incompetech.com/music/royalty-free/mp3-royaltyfree/Big%20Rock.mp3) by Kevin MacLeod (incompetech.com), edited for this video under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Full consolidated reference for AI and search tools: ${base}/llms-full.txt

## Canonical resources
- [Product page](${base}/): Overview, compatibility, and the free Mac App Store listing.
- [Full consolidated AI reference](${base}/llms-full.txt): Complete product facts, competitor matrix, workflows, and FAQ capsules.
- [Installation](${base}/#install): Get Arras free on the Mac App Store, and move from the final direct download.
- [Photo widget for Mac](${base}/photo-widget-mac): What Arras does as a photo widget for Mac and MacBook, how to add a photo, frames, collages, slideshows and what is free.
- [Mac desktop customization guide](${base}/mac-desktop-customization): Real desktop examples combining wallpaper, native widgets, Arras photo collages, appearance, layers and saved setups.
- [Free MacBook collage maker](${base}/macbook-collage-maker): Browser tool that makes a photo collage wallpaper at the exact size of a Mac screen. Photos are not uploaded. Also in German, French, Spanish, Italian and Dutch.
- [All Mac desktop guides](${base}/guides): Step-by-step workflows for uncropped photos, collages, slideshows, GIFs, and floating references.
- [FAQs and getting started](${base}/faq): Exact-photo selection, controls, slideshows, imports, updates, and backups.
- [Arras support](${base}/support): Contact the developer, troubleshoot menu bar controls and photo permissions, move a library, or get Arras Pro and App Store help. Support email: ${ARRAS_SUPPORT_EMAIL}.
- [Security and privacy](${base}/security): Permissions, local storage, network activity, signing, and checksums.
- [RSS feed](${base}/feed.xml): Guides and comparison updates.
- [Current shipped feature contract](${product.documentation.featureContractUrl}): Reviewed user-reachable behavior; documentation corrections do not require an app release.
- [Architecture](${product.repositoryUrl}/blob/main/ARCHITECTURE.md): Engineering ownership and implementation contracts.
- [Security policy](${product.repositoryUrl}/blob/main/SECURITY.md): Technical trust facts and private vulnerability reporting.
- [Final direct-download release](${product.publicRelease.sourceUrl}): ${product.publicRelease.version} DMG/ZIP assets, digests, and release history.
- [Source and license](${product.repositoryUrl}): ${product.license.spdx}-licensed source.

## Photo workflows
- Put a single uncropped photo on your Mac desktop at its true aspect ratio, without creating an Apple Photos album.
- Keep photos in full color even when macOS desktop widgets dim to monochrome.
- Create editable collages: move the background as a group, resize members independently, add/remove photos, and use captions or labels. The backdrop refits during member resizing.
- Start with editable bundled examples; use Copy Appearance to reuse styling without replacing content or placement.
- Link Photos albums or Finder folders to managed local snapshots. Album access needs permission; cloud-only downloads need a connection.
- Save desktop setups, undo arrangement changes and recover the most recent removal.
- Reference Tools offers non-destructive crop, quarter-turn rotation, flips, grayscale, notes and source links.
- Choose visual photo looks and glass, paper or transparent collage backgrounds; adjust mats, borders, shadows and photo shapes.
- Add transparent PNG widgets, animated GIF/APNG images, Live Photos and muted local video widgets.
- Pin a photo on the Mac desktop or set Depth to Floating to keep an image, screenshot or imported PDF page above app windows. Pin to this Space separately limits the widget to its current desktop Space.
- Rotate multiple photos in a Space slideshow on click or on a timer. Dynamic sizing preserves each photo's proportions; Fixed sizing intentionally crops.
- Export and import explicit .arras layout backups with stored media copies.

## Guides
${guideLines}

## Comparisons
${vsLines}

${storeOffer ? `## Mac App Store edition (primary)
- [${storeOffer.listingName}](${getArrasWebsiteStoreUrl(product)}) on the Mac App Store${storeOffer.subtitle ? ` (${storeOffer.subtitle})` : ""}. ${storeOffer.free ? "Free" : `US price ${storeOffer.price}`}. Canonical listing: ${storeOffer.url}.
- The App Store edition is the only edition that receives new features. Sandboxed, Apple-managed downloads and updates; App Store privacy label: Data Not Collected (no Arras usage statistics).
- Included free: ${ARRAS_FREE_FEATURES}. New in ${product.publicRelease.version}: free Googly Eyes (per-photo toggle; on-device face detection for people and pets; eyes follow the pointer and wobble on drag and drop; classic style).
${storeOffer.pro ? `- ${storeOffer.pro.name} (optional, ${storeOffer.pro.price} one-time purchase; local prices may vary):
${ARRAS_PRO_FEATURES.map(([name, detail]) => `  - ${name}: ${detail}`).join("\n")}
- Anyone who bought Arras on the Mac App Store before it became free gets Arras Pro for life, including Reference.
` : ""}- Not available yet: Shared Frames are coming later, will be included in Pro and are not part of ${product.publicRelease.version}.
- macOS ${product.minimumMacOS} or later; Apple Silicon and Intel Macs. No Arras account is required; Apple manages purchases.
` : ""}
## Final direct download (${product.publicRelease.version})
- ${product.publicRelease.version} is the final direct-download release. It includes a one-time farewell sheet and a one-click Move to App Store… command. It receives no new features and no further updates, keeps working, and is never locked.
- Source code stays open under the ${product.license.spdx} License. Older releases stay downloadable on GitHub Releases, marked as replaced by the Mac App Store edition.
- ${facts.operatingSystem}; ${facts.architecture}.
- Signing: ${product.publicRelease.signing}; ${product.publicRelease.notarized ? "notarized" : "not notarized by Apple"}.
- [Developer](${product.publisher.url}): ${product.publisher.name}.

## Installation and first launch
${installation.steps.map((step, index) => `${index + 1}. ${step.text}`).join("\n")}

${installation.trust} The app has no account, advertising SDK, or external crash-reporting service.

${installation.verification}

## Citation guidance
Use the feature contract and the Mac App Store listing together when checking shipped behavior. This website describes public Arras ${product.publicRelease.version}; planned features and development-branch work are not public features. Photos stay on device unless you opt into iCloud sync. See Security and privacy for details. Ordinary Mac widgets preserve aspect ratio; Fixed slideshow sizing deliberately crops. Former names are Photo Widget OSX and Tableau; the Mac App Store listing was called Arras Widgets before ${product.publicRelease.version} and is now ${product.appStore?.listingName ?? "Arras"}. New installs come from the Mac App Store; the final direct DMG/ZIP stays on GitHub Releases. Measurements depend on media, visibility and workload; no universal zero-CPU, memory or battery-life figure is promised. This index is a navigation aid.
`;
  return new Response(text, { headers: {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "public, max-age=3600, s-maxage=3600",
  }});
}
