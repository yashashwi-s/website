import { arrasFaqs } from "../lib/arras-faqs.mjs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { readAndValidateArrasProduct } from "./lib/arras-product.mjs";
import { getArrasInstallation } from "../lib/arras-installation.mjs";
import { hasRetiredArrasTrustCopy } from "./lib/arras-trust-copy.mjs";

const root = resolve(".");
const metadata = await readAndValidateArrasProduct(resolve(root, "data/arras-product.json"));
const paths = {
  page: "app/puremac/arras/page.jsx",
  client: "app/puremac/arras/arras-client.jsx",
  products: "data/mac-products.js",
  projects: "data/projects.js",
  faqs: "app/puremac/arras/faqs/page.jsx",
  security: "app/puremac/arras/security/page.jsx",
  faqData: "app/puremac/arras-faqs.json",
  sharedFaqs: "app/puremac/faq-data.js",
  llms: "app/puremac/arras/llms.txt/route.js",
  sharedLlms: "app/puremac/llms.txt/route.js",
  press: "public/puremac/press.md",
};
const sources = Object.fromEntries(
  await Promise.all(
    Object.entries(paths).map(async ([key, path]) => [key, await readFile(resolve(root, path), "utf8")])
  )
);

const failures = [];
function check(condition, message) {
  if (!condition) failures.push(message);
}

// Since 2.6.0 the primary CTA is the website custom product page on the Mac App Store.
const websiteStoreUrl = metadata.appStore?.customProductPages?.website;
check(metadata.appStore?.status === "live" && metadata.appStore.price.free === true && Number(metadata.appStore.price.amount) === 0, "Arras 2.6.0 is free on the Mac App Store");
check(metadata.appStore?.listingName === "Arras: Photo Widgets" && metadata.appStore?.subtitle === "Picture frames for your screen", "The Store listing name and subtitle must match App Store Connect");
check(metadata.appStore?.inAppPurchases?.pro?.priceUSD === "9.99" && !metadata.appStore.inAppPurchases.pro.priceAfterLaunchUSD && metadata.appStore.inAppPurchases.pro.type === "one-time", "Arras Pro must be US$9.99 once, with no later increase");
check(Boolean(websiteStoreUrl) && new URL(websiteStoreUrl).searchParams.get("ppid") && new URL(websiteStoreUrl).searchParams.get("ct") === "website", "The website custom product page must carry its ppid and website campaign");
check(sources.client.includes("getArrasWebsiteStoreUrl(product)") && sources.client.includes("Get Arras, free on the Mac App Store") && sources.client.includes("Source code on GitHub"), "Homepage CTAs must lead with the free Mac App Store listing and the GitHub source");
check(!sources.client.includes("ArrasNextPreview"), "Homepage must describe the app people can get today, not widgets from a future version");
check(sources.client.includes("ArrasMoveOffer") && !/20% off/.test(`${sources.page}${sources.client}${sources.faqs}${sources.llms}`), "The time-limited move offer must only render through its client-side date gate");
check(!/\/blob\/v\d+\.\d+\.\d+\/FEATURES\.md/.test(`${sources.faqs} ${sources.faqData}`), "Current feature documentation must not pin a historical release tag");

const faqData = arrasFaqs;
check(faqData.length === 10, "The evidence importer and rendered page must keep exactly ten FAQs");
check(JSON.stringify(faqData.find(faq => faq.id === "gatekeeper")?.answer) === JSON.stringify(getArrasInstallation(metadata).faqAnswer), "Committed Gatekeeper FAQ must match the shared explanation for fallback metadata");
check(new Set(faqData.map(faq => faq.id)).size === faqData.length, "FAQ identifiers must be unique");
check(new Set(faqData.map(faq => faq.question)).size === faqData.length, "FAQ questions must be unique");
for (const faq of faqData) {
  check(["getting-started", "personalize", "controls-and-limits", "first-launch", "photo-workflows"].includes(faq.group), `FAQ ${faq.id} has no rendered group`);
  for (const source of faq.sources ?? []) {
    const url = new URL(source.href);
    check(url.protocol === "https:" && !url.username && !url.password, `FAQ ${faq.id} has an unsafe source`);
    if (url.pathname.endsWith("/FEATURES.md")) check(source.href === metadata.documentation.featureContractUrl, `FAQ ${faq.id} must cite the current feature contract`);
  }
}
check(sources.sharedLlms.includes("summarizeArrasProduct"), "Shared AI summary must derive Arras compatibility from the product contract");
check(sources.press.includes("Apple Silicon and Intel") && sources.press.includes(metadata.publicRelease.version), "Arras press compatibility must describe the reviewed universal release artifacts");
check(sources.press.includes("/faq#how-to-use") && sources.sharedLlms.includes("https://tryarras.tech/faq"), "Shared Arras links must point to the canonical FAQ page");
for (const [name, text] of [["FAQ", sources.faqData], ["Security", sources.security],
  ["Privacy policy", await readFile(resolve(root, "app/puremac/arras/telemetry-details.jsx"), "utf8")]]) {
  // Pages may render the version from the validated product metadata.
  check((text.includes(metadata.publicRelease.version) || text.includes("product.publicRelease.version")) && /anonymous migration count/i.test(text), `${name} must disclose the anonymous migration count`);
}
const currentDocumentation = ["page", "client", "faqs", "security", "faqData", "llms", "sharedFaqs", "sharedLlms", "press"].map(key => sources[key]).join("\n");
const arrasConsumerCopy = ["page", "client", "faqs", "security", "faqData", "llms"].map(key => sources[key]).join("\n");
check(!hasRetiredArrasTrustCopy(arrasConsumerCopy), "Current public Arras copy contains retired trust disclaimers");
for (const key of ["page", "client", "faqs", "security", "llms"]) {
  check(sources[key].includes("getArrasInstallation(product)"), `${paths[key]} must use the shared first-launch explanation`);
}
check(!/homebrew|brew tap|brew install|brew trust/i.test(currentDocumentation), "Current Arras documentation must not present retired Homebrew distribution");
check(metadata.publicRelease.version === "2.6.0" && metadata.telemetry === false && metadata.appStore?.directEditionStatus === "final-release-no-further-updates", "The prepared website must describe Arras 2.6.0, its final direct release and that release's statistics contract");
for (const [phrase, pattern] of [
  ["Googly Eyes", /Googly Eyes/], ["Arras Pro", /Arras Pro/], ["Desktop Decorations", /Desktop Decorations/], ["Film Lab", /Film Lab/],
  ["Hanging Frames", /Hanging Frames/], ["Frame Materials", /Frame Materials/], ["final direct release", /final direct/i],
]) check(pattern.test(currentDocumentation + (await readFile(resolve(root, "lib/arras-support.mjs"), "utf8"))), `The reviewed 2.6.0 copy must cover ${phrase}`);
// Planned features must never be described as available, and retired paid-edition copy must be gone.
check(!/US\$4\.99|\$4\.99|paid Store edition|paid Arras Widgets|Buying Arras Widgets/.test(currentDocumentation), "Current Arras copy must not describe the retired paid App Store edition");
check(!/(Credits|Living Portrait|Shared Frames)[^.]*\b(is|are) (now )?(available|live)\b/i.test(currentDocumentation), "Planned Credits / Living Portrait and Shared Frames must not be described as available");
check(JSON.stringify(metadata.publicRelease.architectures) === JSON.stringify(["arm64", "x86_64"]), "The reviewed official download supports Apple Silicon and Intel");
for (const phrase of ["Try an Example", "Create Collage", "Copy Appearance", "Reference Tools", "Photos album", "Finder folder", "desktop setups", "muted local video"]) {
  check(currentDocumentation.includes(phrase), `The reviewed release copy must cover ${phrase}`);
}

for (const [value, label] of [
  [metadata.repositoryUrl, "repository URL"],
  [metadata.canonicalUrl, "canonical URL"],
  [metadata.canonicalUrl.replace(/\/$/, ""), "canonical URL"],
  [metadata.license.url, "license URL"],
  [metadata.bundleIdentifier, "bundle identifier"],
]) {
  for (const [key, source] of Object.entries(sources).filter(([key]) => !["faqData", "sharedFaqs", "llms", "sharedLlms", "press"].includes(key))) {
    check(!source.includes(JSON.stringify(value)), `${paths[key]} must derive the Arras ${label} from data/arras-product.json`);
  }
}

if (failures.length) {
  console.error("Arras product checks failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("Arras product metadata and shared-consumer checks passed.");
