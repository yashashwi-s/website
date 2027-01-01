// One explanation for visible installation, FAQ/schema answers, and llms.txt.
// Distribution facts come from the validated canonical product metadata.
export const arrasVerificationMessage = "Apple is not able to verify that it is free from malware";

// The 20% Arras Pro offer for direct-download users who move to the Mac App
// Store ends with January 4, 2027 in the viewer's own calendar, matching the
// app's MigrationOfferPolicy. Only a client component may call this: a cached
// server render could otherwise outlive the offer.
const MOVE_OFFER_LAST_DAY = { year: 2027, month: 1, day: 4 };

export function isArrasMoveOfferActive(now = new Date()) {
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()];
  const last = [MOVE_OFFER_LAST_DAY.year, MOVE_OFFER_LAST_DAY.month, MOVE_OFFER_LAST_DAY.day];
  for (let index = 0; index < today.length; index += 1) {
    if (today[index] !== last[index]) return today[index] < last[index];
  }
  return true;
}

function storeListingUrl(store, campaign) {
  const url = new URL(`https://apps.apple.com/app/id${store.appleId}`);
  if (campaign) {
    url.searchParams.set("pt", "129614402");
    url.searchParams.set("ct", campaign);
    url.searchParams.set("mt", "12");
  }
  return url.href;
}

// Launch prices of Pro with Reference and the upgrade end when App Store Connect
// raises them. Arras Pro keeps its price.
export const LAUNCH_PRICES_END = "2027-01-05T00:00:00Z";

// "live" is recorded only after App Review approval and a verified public listing.
// TestFlight, approval alone, missing metadata and withdrawal never show a badge.
export function purchasePrice(item, now = new Date()) {
  return item.priceAfterLaunchUSD && now >= new Date(LAUNCH_PRICES_END)
    ? item.priceAfterLaunchUSD : item.priceUSD;
}

export function getArrasAppStoreOffer(product, campaign) {
  const store = product.appStore;
  if (store?.status !== "live") return null;
  const free = Number(store.price.amount) === 0;
  const pro = store.inAppPurchases?.pro;
  return {
    url: storeListingUrl(store, campaign),
    price: free ? "Free" : `US$${store.price.amount}`,
    free,
    listingName: store.listingName || "Arras",
    subtitle: store.subtitle || null,
    pro: pro ? { name: pro.name, price: `US$${purchasePrice(pro)}` } : null,
  };
}

// The tryarras.tech buttons use the website custom product page recorded in the
// app's metadata; other surfaces fall back to a tagged listing URL.
export function getArrasWebsiteStoreUrl(product) {
  const offer = getArrasAppStoreOffer(product, "website");
  if (!offer) return null;
  return product.appStore.customProductPages?.website || offer.url;
}

export function getArrasMoveStoreUrl(product) {
  const offer = getArrasAppStoreOffer(product, "direct-move");
  if (!offer) return null;
  return product.appStore.customProductPages?.moveFromDirect || offer.url;
}

export function getArrasInstallation(product) {
  const store = getArrasAppStoreOffer(product);
  const version = product.publicRelease.version;
  const directFinal = product.appStore?.directEditionStatus === "final-release-no-further-updates";
  const directBuild = directFinal ? `The final direct-download build (${version})` : "The current Arras build";
  const explanation = product.publicRelease.notarized
    ? `${directBuild} is notarized by Apple. macOS may ask you to confirm opening an app downloaded from the internet.`
    : `${directBuild} is not notarized by Apple, so macOS may show its standard Gatekeeper verification message on first launch.`;
  const verification = product.publicRelease.notarized
    ? explanation
    : `${explanation} The message “${arrasVerificationMessage}” is expected for this distribution: it means Apple cannot verify the build, rather than reporting that malware was detected.`;
  const approval = product.publicRelease.notarized
    ? "If macOS asks, confirm that you want to open Arras."
    : "After trying to open Arras, open System Settings → Privacy & Security → Open Anyway. Confirm with your Mac password or Touch ID if requested, then choose Open. This is macOS confirming your decision to open Arras; the password is not shared with the app. After approval, Arras opens normally.";
  const steps = store
    ? [
      { name: "Open the Mac App Store listing", text: `Open ${store.listingName} on the Mac App Store using this website’s button.` },
      { name: "Get Arras", text: `Click Get. Arras is ${store.free ? "free" : `${store.price}`} and runs on macOS ${Number.parseFloat(product.minimumMacOS)} or later, on Apple Silicon and Intel Macs. Apple installs and updates it.` },
      { name: "Open Arras", text: "Open Arras from Applications. Its controls live in your menu bar." },
      { name: "Bring your existing widgets", text: "Already using the direct download? Choose Move to App Store… in its menu bar. Review the widget, collage and slideshow counts and choose Bring them over. Your previous library stays intact." },
    ]
    : [
      { name: "Download Arras", text: "Download the Arras DMG using this website’s button or the official yashashwi-s/Arras GitHub Release." },
      { name: "Move Arras to Applications", text: "Open the DMG and drag Arras into Applications." },
      { name: "Open Arras", text: "Open Arras from Applications. Its controls live in your menu bar." },
      { name: "Confirm the first launch", text: product.publicRelease.notarized ? explanation : `${explanation} Choose System Settings → Privacy & Security → Open Anyway, confirm with your password or Touch ID if requested, then choose Open.` },
    ];
  const trust = store
    ? `Arras is free and its source code is open under the ${product.license.spdx} License. Photos stay on your device unless you enable iCloud sync. The Mac App Store edition is sandboxed and collects no data. Security & Privacy explains permissions and the anonymous count when moving from the final direct download.`
    : `Arras is free and open source, its official releases are published on GitHub, and photos stay locally on your Mac. ${product.telemetry ? "See Security & Privacy for permissions, connections and limited statistics." : "Public downloads do not send app usage statistics. See Security & Privacy for permissions, update connections and website analytics."}`;
  const signing = product.publicRelease.signing === "developer-id"
    ? "signed with a Developer ID certificate"
    : product.publicRelease.signing === "ad-hoc" ? "ad-hoc signed" : "unsigned";
  const directNote = directFinal
    ? `${version} is the final direct-download release. It receives no further updates, keeps working and is never locked. Its DMG and older releases stay on the official yashashwi-s/Arras GitHub Releases page, marked as replaced by the Mac App Store edition. ${verification}`
    : `For the download from this website or the official yashashwi-s/Arras GitHub Release, move Arras to Applications and try opening it. ${approval}`;
  return {
    signingSummary: `${directBuild} is ${signing} and ${product.publicRelease.notarized ? "notarized by Apple" : "not notarized by Apple"}.`,
    helpLabel: store ? "Direct download and first launch →" : product.publicRelease.notarized ? "First-launch details →" : "Why does this message appear? →",
    faqQuestion: store ? "How do I install Arras on my Mac?" : product.publicRelease.notarized ? "How do I install the notarized Arras download?" : "Why does macOS say it cannot verify Arras?",
    explanation,
    verification,
    approval,
    steps,
    trust,
    faqAnswer: store
      ? [steps.map(step => step.text).join(" "), directNote, trust]
      : [verification, product.publicRelease.notarized ? steps.slice(0, 3).map(step => step.text).join(" ") : directNote, trust],
  };
}
