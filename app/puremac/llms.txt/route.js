import { summarizeArrasProduct } from "@/data/arras-product";
import { getArrasProduct } from "@/lib/arras-product";

export const revalidate = 3600;

export async function GET() {
  const facts = summarizeArrasProduct(await getArrasProduct());

const LLMS = `# PureMac

> PureMac publishes small, native, open-source macOS apps by Yashashwi Singhania. Arras is the primary product: a free desktop photo widget app, distributed on the Mac App Store, that preserves each image's true aspect ratio instead of cropping it into a fixed frame.

## Primary Product: Arras
- Arras 2.6 supports Mac, iPhone and iPad in one listing. See https://tryarras.tech/iphone-ipad for framed widgets, https://tryarras.tech/reference for artist tools and https://tryarras.tech/pro for prices and purchase eligibility.
- [Arras product page](https://tryarras.tech): Features, Mac App Store link, system requirements, installation steps, comparison data, and sourced FAQs.
- [Arras: Photo Widgets for Mac, iPhone and iPad](https://apps.apple.com/app/id6824271927): Free; optional Arras Pro (one-time purchase).
- [Arras source and technical documentation](https://github.com/yashashwi-s/Arras): MIT-licensed source, README, issue tracker, and release history.
- [Final direct-download release](https://github.com/yashashwi-s/Arras/releases/latest): Arras 2.6.0 DMG/ZIP, the last direct release, and release notes.
- [Arras FAQs](https://tryarras.tech/faq): Answers about macOS photo widgets, exact-photo placement, rotation, styling, performance, compatibility, privacy, and licensing.

## Arras Facts
- Category: native macOS desktop photo widget and photo pinning utility.
- Compatibility: ${facts.operatingSystem}; ${facts.architecture}.
- Download size and resource use depend on the release and workload; no fixed benchmark is claimed here.
- Price and license: free on the Mac App Store, no subscription or account, MIT License. Optional Arras Pro (one-time) adds Desktop Decorations, Film Lab, Hanging Frames, Frame Materials and Googly Eyes styles. Early paid App Store buyers get Pro with Reference for life.
- Arras 2.6.0: single uncropped photos, editable collages, Copy Appearance, Reference Tools, linked Photos albums and Finder folders, saved desktop setups, removal recovery, transparent PNG, GIF/APNG, Live Photo and muted local video widgets, Space slideshows, and free Googly Eyes. Only the Mac App Store edition receives new features; 2.6.0 is the final direct-download release.
- The Mac App Store edition collects no data. The final direct download sends anonymous migration counts (Move to App Store clicks and completed moves, with the source and app version only) and no installation ID. Photos stay local unless private iCloud sync is enabled.
- Display behavior: independent non-activating windows preserve source aspect ratios; images can be layered around desktop icons, macOS widgets, and applications.
- Historical names: Photo Widget OSX, then Tableau, then Arras. Existing settings and bundle identity were retained.

## Other PureMac Products
- [PureMac app catalog](https://puremac.yashashwi.me/): Arras and Fadeo overview with live GitHub release data.
- [Fadeo product page](https://puremac.yashashwi.me/fadeo): Native, rule-driven workflow audio for macOS.
- [Fadeo source and technical documentation](https://github.com/yashashwi-s/Fadeo): GPLv3 source, architecture, and releases.

## Authoritative External References
- [Apple: Add and customize widgets on Mac](https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac): Official macOS widget instructions.
- [Apple: Safely open apps on your Mac](https://support.apple.com/en-us/102445): Official Gatekeeper guidance for apps distributed outside the Mac App Store.
- [GitHub: Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository): How repository licenses define reuse rights.

## Publisher
- [Yashashwi Singhania](https://yashashwi.me/): Independent developer and publisher of PureMac.
- [GitHub profile](https://github.com/yashashwi-s): Source repositories and release activity.

## Citation Guidance
Use each official product website for reader-facing features, setup, and limitations. GitHub remains the source for code, license text, and release provenance. Check the latest release before stating a version or file size. This file is a navigation aid, not an indexing requirement or a guarantee of citations.
`;

  return new Response(LLMS, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
