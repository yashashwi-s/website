import { getArrasAppStoreOffer, purchasePrice } from "./arras-installation.mjs";

export const ARRAS_SUPPORT_EMAIL = "yashashwisinghania@gmail.com";
export const ARRAS_SUPPORT_MAILTO = `mailto:${ARRAS_SUPPORT_EMAIL}?subject=Arras%20support`;

// Only features that shipped in the reviewed release belong in these answers.
// Shared Frames are planned, not available.
export const ARRAS_FREE_FEATURES = "photo, GIF, Live Photo and muted video widgets, editable collages, slideshows, linked Finder folders and Photos albums, frames, mats, shapes, tilt and opacity, layers, snapping, Flip Over, Reference Tools, Saved Setups, .arras backups and privacy protections";
export const ARRAS_PRO_FEATURES = [
  ["Desktop Decorations", "snow, string lights, Diwali diyas, Holi color dust, Halloween cobwebs, spring petals, autumn leaves, monsoon rain, fireflies, New Year confetti, Christmas baubles and Ramadan lanterns."],
  ["Film Lab", "six film stocks (Classic Instant, Square Instant, Wide Instant, Half-frame pair, Photo-booth strip and Expired film) with three develop speeds: Instant, about 1 minute, or Tomorrow morning, plus optional handwritten captions on the bottom border. Shaking a developing print as you drag it speeds it up."],
  ["Hanging Frames", "nail and string, washi tape, pushpin, fridge magnet and bulldog clip. Frames swing when you let go after dragging, with an optional slightly crooked angle."],
  ["Frame Materials", "walnut, brass, gallery white, film-negative strip, postage stamp and torn paper."],
  ["Googly Eyes styles", "eye size, iris color, sleepy blink, cross-eyed, and eyes that watch each other."],
  ["Cutout Stickers & 3D Depth", "on-device Apple Vision subject isolation for borderless floating stickers (with optional die-cut outline) and subtle pointer-driven 3D depth parallax."],
  ["Back-of-Photo Notes", "flip any frame over to read or write a date, place and memory note across archival paper, postcard, lined note or dark slate cardstock."],
  ["Smart Setup Switching", "automatically switch saved desktop setups for macOS Light and Dark appearance, daytime and evening schedules, or macOS Focus Filters."],
];

const freeStudy = "On Mac, the regular grid, grayscale, two-value notan, squint, mirror, palette, measuring, fixed-time drawing, crop and notes are free.";
const paidStudy = "Pro with Reference includes Mac boards, .pur image import, and Study Window. It also adds three to five values with balance, a color picker with hex and lightness, Set as Unit, square cells and diagonals, plus Warm-up, Class and Long study.";

function purchaseSummary(product) {
  const items = product.appStore?.inAppPurchases;
  if (!items?.reference || !items?.upgrade || !items?.pro) return "";
  const { pro, reference, upgrade } = items;
  const now = `In the US, Arras Pro is $${purchasePrice(pro)}, Pro with Reference is $${purchasePrice(reference)} and the Reference Upgrade is $${purchasePrice(upgrade)}.`;
  const later = purchasePrice(reference) === reference.priceAfterLaunchUSD ? ""
    : ` From January 5, 2027, Pro with Reference is $${reference.priceAfterLaunchUSD} and the upgrade is $${upgrade.priceAfterLaunchUSD}. Arras Pro stays at $${pro.priceUSD}.`;
  return `${now}${later} These are one-time purchases with Family Sharing.`;
}

export function getArrasStoreFaqs(product) {
  const offer = getArrasAppStoreOffer(product);
  if (!offer) return [];
  const sources = [{ label: `${offer.listingName} on the Mac App Store`, href: offer.url }];
  const pro = offer.pro;
  const version = product.publicRelease.version;
  return [
    {
      id: "app-store-availability",
      question: "Is Arras free on the Mac App Store?",
      answer: [`Yes. ${offer.listingName} is ${offer.free ? "free" : `${offer.price}`} on the Mac App Store. It requires macOS ${product.minimumMacOS} or later and supports Apple Silicon and Intel Macs. The App Store edition is the only edition that receives new features.`, `Everything Arras already did stays free: ${ARRAS_FREE_FEATURES}. Googly Eyes, new in ${version}, is free too: turn it on for a photo and Arras finds the faces of people and pets on your Mac, then the eyes follow your pointer and wobble when you drag and drop the photo.`],
      sources,
    },
    {
      id: "mobile-widgets",
      question: "Is Arras available on iPhone and iPad?",
      answer: ["Not yet. Arras for iPhone and iPad is coming soon for iOS and iPadOS 17 or later, with free framed widgets for the Home Screen, Lock Screen and StandBy.", "It will come through the same App Store listing. Arras Pro will also cover iPhone, and Pro with Reference will cover iPhone and iPad."],
      sources: [{ label: "Arras for iPhone and iPad", href: `${product.canonicalUrl}iphone-ipad` }],
    },
    {
      id: "icloud-sync",
      question: "What syncs through iCloud?",
      answer: ["Sync is off by default. It is made for Arras on iPhone and iPad, which is coming soon. With Pro on Mac and iPhone, or Pro with Reference on iPad, it will sync photos, looks, names, notes and crops through your private iCloud database."],
      sources: [{ label: "Storage and privacy", href: product.documentation.securityUrl }],
    },
    {
      id: "reference-boards",
      question: "Which purchase includes Reference?",
      answer: [freeStudy, paidStudy, "Arras Pro with Reference. If you already own Arras Pro, add it with the Reference Upgrade.", purchaseSummary(product)],
      sources: [{ label: "Compare purchases", href: `${product.canonicalUrl}pro` }],
    },
    ...(pro ? [{
      id: "arras-pro",
      question: "What does Arras Pro add?",
      answer: [`Arras Pro is an optional ${pro.price} one-time purchase. Preview each effect on your own photo before buying. Local prices may vary.`, ...ARRAS_PRO_FEATURES.map(([name, detail]) => `${name}: ${detail}`)],
      sources: [...sources, { label: "Arras free and Pro features", href: product.documentation.featureContractUrl }],
    },
    {
      id: "early-buyers",
      question: "I bought Arras on the Mac App Store before it was free. What do I get?",
      answer: ["You get Arras Pro for life, including Reference, at no extra cost. It will carry over when Arras comes to iPhone and iPad. Arras recognizes your original purchase date automatically; there is nothing to redeem. Thank you for supporting Arras early."],
      sources,
    }] : []),
    {
      id: "direct-edition",
      question: "What happens to the direct download from GitHub?",
      answer: [`Version ${version} is the final direct-download release. Choose Move to App Store… to bring your library across in one click. It receives no new features and no further updates, keeps working, and is never locked.`, "The source code stays open under the MIT License. Older releases stay downloadable on GitHub Releases, marked as replaced by the Mac App Store edition."],
      sources: [{ label: "Arras source and releases on GitHub", href: product.repositoryUrl }],
    },
    {
      id: "app-store-library",
      question: "How do I move my widgets to the App Store edition?",
      answer: ["In the direct download, choose Move to App Store… in the menu bar. Keep the old app running until the App Store edition opens. Review the counts, then choose Bring them over. With a direct version before 2.6, use Bring Over Previous Arras… in the App Store edition and choose the library folder.", "Arras lists any missing or damaged items, moves the rest and removes nothing from the old library. Keep the previous library if anything was left behind. Linked Finder folders and Photos albums may ask for permission again, each with a Reconnect button. To merge into an App Store library that already has content, choose Import Existing Arras Library… and select what to keep."],
      sources: [{ label: "Arras library storage and backups", href: `${product.documentation.securityUrl}#local-data` }],
    },
  ];
}

export function launchSummary(product) {
  const base = product.canonicalUrl;
  return `## Arras 2.6 for Mac
- [Arras for iPhone and iPad](${base}iphone-ipad) is coming soon for iOS and iPadOS 17 or later. It cannot be downloaded yet.
- The compact Mac window includes a sidebar and live widget preview. Click the menu bar icon for Quick Controls or right-click for the full menu. Some Mac Pro items are free seasonally.
- [Reference for artists and designers](${base}reference) includes Mac boards that float above apps and import embedded PNG and JPEG pictures from .pur files, excluding layouts, text notes and drawings. ${freeStudy} ${paidStudy}
- [US prices](${base}pro) are one-time purchases with Family Sharing, no subscription. ${purchaseSummary(product)} People who paid for the Mac app before it became free receive everything.
- No Arras account or tracking. Optional private iCloud sync is off by default and covers photos, looks, names, notes and crops. It is made for the coming iPhone and iPad app. Shared Frames between people are planned for later and will be included in Pro.
- ${product.telemetryDisclosure}`;
}
