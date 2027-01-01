import assert from "node:assert/strict";
import test from "node:test";
import fallback from "../data/arras-product.json" with { type: "json" };
import { ARRAS_PRODUCT_METADATA_URL, getArrasProductResolution } from "../lib/arras-product-resolver.mjs";
import { validateArrasProduct } from "../lib/arras-product-schema.mjs";
import { arrasFaqs as faqData } from "../lib/arras-faqs.mjs";
import { purchasePrice, getArrasInstallation, getArrasAppStoreOffer, getArrasWebsiteStoreUrl, getArrasMoveStoreUrl, isArrasMoveOfferActive } from "../lib/arras-installation.mjs";
import { hasRetiredArrasTrustCopy } from "./lib/arras-trust-copy.mjs";
import { releasedArrasProduct } from "./lib/arras-product.mjs";
import { getArrasStoreFaqs } from "../lib/arras-support.mjs";

function response(body, { ok = true, status = 200 } = {}) {
  return { ok, status, async json() { return structuredClone(body); } };
}

test("accepts valid canonical remote metadata", async () => {
  let requested;
  const result = await getArrasProductResolution({ fetchImpl: async (url, options) => {
    requested = { url, options };
    return response(fallback);
  }});
  assert.equal(result.source, "remote");
  assert.deepEqual(result.product.publicRelease.architectures, ["arm64", "x86_64"]);
  assert.equal(requested.url, ARRAS_PRODUCT_METADATA_URL);
  assert.equal(requested.options.next.revalidate, 3600);
});

test("uses the validated fallback on an HTTP error", async () => {
  const result = await getArrasProductResolution({ fetchImpl: async () => response(null, { ok: false, status: 503 }) });
  assert.equal(result.source, "fallback");
  assert.equal(result.product.publisher.name, "Yashashwi Singhania");
  assert.match(result.reason, /HTTP 503/);
});

test("older build review metadata cannot hide the website's verified Store listing", async () => {
  const reviewedBuild = structuredClone(fallback);
  reviewedBuild.appStore.status = "in-review";
  const result = await getArrasProductResolution({ fetchImpl: async () => response(reviewedBuild) });
  assert.equal(result.source, "remote");
  assert.equal(result.product.appStore.status, "live");
  assert.equal(getArrasAppStoreOffer(result.product).price, "Free");
  assert.deepEqual(result.product.publicRelease, reviewedBuild.publicRelease);
  const synced = releasedArrasProduct(reviewedBuild, fallback, fallback.publicRelease.version);
  assert.equal(synced.appStore.status, "live");
});

test("Store answers describe the free app, Arras Pro, early buyers and the final direct release", () => {
  const faqs = Object.fromEntries(getArrasStoreFaqs(fallback).map(faq => [faq.id, faq.answer.join(" ")]));
  assert.match(faqs["app-store-availability"], /is free on the Mac App Store.*only edition that receives new features/);
  assert.match(faqs["app-store-availability"], /Googly Eyes/);
  assert.ok(faqs["arras-pro"].includes(`US$${purchasePrice(fallback.appStore.inAppPurchases.pro)} one-time purchase`));
  for (const feature of ["Desktop Decorations", "Film Lab", "Hanging Frames", "Frame Materials", "Googly Eyes styles"]) assert.match(faqs["arras-pro"], new RegExp(feature));
  assert.match(faqs["early-buyers"], /Pro for life/);
  assert.match(faqs["direct-edition"], /final direct-download release.*never locked/);
  assert.match(faqs["app-store-library"], /removes nothing/);
  assert.doesNotMatch(Object.values(faqs).join(" "), /20% off|Living Portrait|Shared Frames/);
  const { reference, upgrade } = fallback.appStore.inAppPurchases;
  assert.ok(faqs["reference-boards"].includes(`Pro with Reference is $${purchasePrice(reference)} and the Reference Upgrade is $${purchasePrice(upgrade)}`));
  assert.doesNotMatch(faqs["reference-boards"], /undefined|12\.99/);
  const notLive = structuredClone(fallback);
  notLive.appStore.status = "in-review";
  assert.deepEqual(getArrasStoreFaqs(notLive), []);
});

test("rejects malformed remote facts and uses fallback", async () => {
  const malformed = structuredClone(fallback);
  malformed.publicRelease.architectures = ["armv7"];
  const result = await getArrasProductResolution({ fetchImpl: async () => response(malformed) });
  assert.equal(result.source, "fallback");
  assert.deepEqual(result.product.publicRelease.architectures, ["arm64", "x86_64"]);
  assert.match(result.reason, /unsupported/);
});

test("rejects unsafe or lookalike authoritative URLs", () => {
  for (const unsafe of [
    "http://github.com/yashashwi-s/Arras/releases/latest",
    "https://github.com.evil.example/yashashwi-s/Arras/releases/latest",
    "https://user:pass@github.com/yashashwi-s/Arras/releases/latest",
  ]) {
    const product = structuredClone(fallback);
    product.publicRelease.sourceUrl = unsafe;
    assert.throws(() => validateArrasProduct(product), /publicRelease.sourceUrl/);
  }
});

test("offline mode never calls the network", async () => {
  const result = await getArrasProductResolution({ offline: true, fetchImpl: async () => { throw new Error("network called"); } });
  assert.equal(result.source, "fallback");
});

test("ad-hoc installs retain accurate legacy macOS confirmation", () => {
  const product = structuredClone(fallback);
  product.publicRelease.signing = "ad-hoc";
  product.publicRelease.notarized = false;
  const installation = getArrasInstallation(product);
  assert.match(installation.verification, /not notarized by Apple/);
  assert.match(installation.verification, /rather than reporting that malware was detected/);
  assert.match(installation.approval, /password or Touch ID if requested/);
  assert.match(installation.approval, /password is not shared with the app/);

  assert.equal(hasRetiredArrasTrustCopy(installation.faqAnswer.join(" ")), false);
});

test("reviewed install FAQ and signing facts match the verified distribution", () => {
  const installation = getArrasInstallation(fallback);
  const faq = faqData.find(faq => faq.id === "gatekeeper");
  assert.equal(fallback.publicRelease.signing, "developer-id");
  assert.equal(fallback.publicRelease.notarized, true);
  assert.equal(faq.question, installation.faqQuestion);
  assert.deepEqual(faq.answer, installation.faqAnswer);
});

test("updated distribution facts remove obsolete approval and telemetry claims", () => {
  const product = structuredClone(fallback);
  product.publicRelease.notarized = true;
  product.publicRelease.signing = "developer-id";
  product.telemetry = true;
  const installation = getArrasInstallation(product);
  const publicText = [installation.signingSummary, installation.helpLabel, installation.faqQuestion, installation.approval, ...installation.faqAnswer, ...installation.steps.map(step => step.text)].join(" ");
  assert.match(publicText, /notarized by Apple/);
  assert.match(installation.signingSummary, /Developer ID certificate/);
  assert.doesNotMatch(installation.helpLabel, /message/);
  assert.doesNotMatch(installation.faqQuestion, /cannot verify/);
  assert.doesNotMatch(publicText, /not notarized|Open Anyway|no analytics or telemetry|free from malware/);
});

test("notarized metadata requires Developer ID signing", () => {
  for (const signing of ["ad-hoc", "unsigned"]) {
    const product = structuredClone(fallback);
    product.publicRelease.notarized = true;
    product.publicRelease.signing = signing;
    assert.throws(() => validateArrasProduct(product), /requires Developer ID signing/);
  }
});

test("trust regression guard catches wrapped disclaimers but permits technical facts", () => {
  for (const phrase of [
    "does not establish that a download is safe",
    "does not establish\nwhether an app is safe",
    "A matching checksum verifies bytes, not safety",
    "only proceed if you trust the official download",
    "If you trust that download",
    "Do not bypass a warning about detected malware or a damaged app",
    "material distribution limitation",
  ]) assert.equal(hasRetiredArrasTrustCopy(phrase), true, phrase);
  for (const phrase of [
    "The updater checks SHA-256 and removes quarantine from the validated replacement.",
    "The app does not verify a Developer ID signature.",
    "Apple is not able to verify that it is free from malware",
  ]) assert.equal(hasRetiredArrasTrustCopy(phrase), false, phrase);
});


test("a stale remote contract cannot replace this website release", async () => {
  const previous = structuredClone(fallback);
  delete previous.publicRelease.version;
  previous.telemetry = false;
  const result = await getArrasProductResolution({ fetchImpl: async () => response(previous) });
  assert.equal(result.source, "fallback");
  assert.equal(result.product.publicRelease.version, fallback.publicRelease.version);
  assert.equal(result.product.telemetry, false);
});

test("older 2.4.9 metadata cannot downgrade the reviewed release facts", async () => {
  const previous = structuredClone(fallback);
  previous.publicRelease.version = "2.4.9";
  previous.telemetry = false;
  const result = await getArrasProductResolution({ fetchImpl: async () => response(previous) });
  assert.equal(result.source, "fallback");
  assert.equal(result.product.publicRelease.version, fallback.publicRelease.version);
  assert.equal(result.product.telemetry, false);
});

test("a different release cannot replace the reviewed website metadata", async () => {
  const future = structuredClone(fallback);
  future.publicRelease.version = "2.7.0";
  future.telemetry = true;
  const result = await getArrasProductResolution({ fetchImpl: async () => response(future) });
  assert.equal(result.source, "fallback");
  assert.equal(result.product.publicRelease.version, fallback.publicRelease.version);
  assert.equal(result.product.telemetry, false);
});

test("stable-tag sync preserves canonical website URLs and the reviewed feature scope", () => {
  const legacy = structuredClone(fallback);
  legacy.schemaVersion = 1;
  legacy.publisher = { name: "PureMac", url: "https://puremac.yashashwi.me/" };
  legacy.shortDescription = "Legacy description";
  legacy.documentation.faqUrl = "https://arras.yashashwi.me/faqs";
  legacy.homebrew = { cask: "arras" };
  const synced = releasedArrasProduct(legacy, fallback, fallback.publicRelease.version);
  assert.deepEqual(synced, fallback);
  assert.throws(() => releasedArrasProduct(legacy, fallback, "2.4.9"), /content review/);
});

test("released metadata keeps release facts while website URLs move to the new domain", async () => {
  const previous = JSON.parse(JSON.stringify(fallback).replaceAll("https://tryarras.tech/", "https://arras.yashashwi.me/"));
  const result = await getArrasProductResolution({ fetchImpl: async () => response(previous) });
  assert.equal(result.source, "remote");
  assert.equal(result.product.canonicalUrl, "https://tryarras.tech/");
  assert.equal(result.product.documentation.faqUrl, "https://tryarras.tech/faq");
  assert.deepEqual(result.product.publicRelease, previous.publicRelease);
  assert.equal(result.product.telemetry, previous.telemetry);
  assert.equal(previous.canonicalUrl, "https://arras.yashashwi.me/");
});

test("domain migration rejects lookalike origins and unexpected documentation paths", async () => {
  for (const invalid of ["https://arras.yashashwi.me.evil.example/", "https://arras.yashashwi.me/other", "https://user:pass@arras.yashashwi.me/"]) {
    const product = structuredClone(fallback);
    product.canonicalUrl = invalid;
    const result = await getArrasProductResolution({ fetchImpl: async () => response(product) });
    assert.equal(result.source, "fallback", invalid);
  }
  const product = structuredClone(fallback);
  product.documentation.faqUrl = "https://arras.yashashwi.me/unrelated";
  const result = await getArrasProductResolution({ fetchImpl: async () => response(product) });
  assert.equal(result.source, "fallback");
});


test("Store badge stays absent until the listing is approved and publicly live", () => {
  const product = structuredClone(fallback);
  delete product.appStore;
  assert.equal(getArrasAppStoreOffer(validateArrasProduct(product)), null);
  for (const status of ["in-preparation", "in-review", "approved", "unavailable"]) {
    product.appStore = { ...fallback.appStore, status };
    assert.equal(getArrasAppStoreOffer(validateArrasProduct(product)), null, status);
  }
  product.appStore.status = "live";
  assert.deepEqual(getArrasAppStoreOffer(validateArrasProduct(product)), {
    url: "https://apps.apple.com/app/id6824271927", price: "Free", free: true,
    listingName: "Arras: Photo Widgets", subtitle: "Picture frames for your screen",
    pro: { name: "Arras Pro", price: `US$${purchasePrice(fallback.appStore.inAppPurchases.pro)}` },
  });
  assert.equal(product.publicRelease.sourceUrl, "https://github.com/yashashwi-s/Arras/releases/latest");
});

test("Store metadata rejects an incorrect listing or distribution privacy claim", () => {
  for (const change of [
    { appleId: "123456789" }, { status: "ready" }, { sandboxed: false }, { telemetry: true },
    { price: { currency: "USD", amount: "4.99", free: true } },
    { inAppPurchases: { pro: { name: "Arras Pro", priceUSD: "0.00", type: "one-time" } } },
    { customProductPages: { website: "https://apps.apple.com.evil.example/app/id6824271927?ppid=website" } },
  ]) {
    const product = structuredClone(fallback);
    Object.assign(product.appStore, change);
    assert.throws(() => validateArrasProduct(product), /appStore|App Store/);
  }
});


test("Store campaign links preserve the app identity while canonical citations stay untagged", () => {
  const canonical = getArrasAppStoreOffer(fallback);
  assert.equal(new URL(canonical.url).search, "");
  for (const source of ["site-hero", "site-download", "github-readme", "reddit", "hashnode", "inapp-support"]) {
    const offer = getArrasAppStoreOffer(fallback, source);
    const url = new URL(offer.url);
    assert.equal(url.origin, "https://apps.apple.com");
    assert.equal(url.pathname, new URL(canonical.url).pathname);
    assert.equal(url.searchParams.get("ct"), source);
    assert.equal(url.searchParams.get("pt"), "129614402");
    assert.equal(url.searchParams.get("mt"), "12");
    assert.equal(offer.price, canonical.price);
  }
});

test("website buttons use the recorded custom product pages", () => {
  assert.equal(getArrasWebsiteStoreUrl(fallback), fallback.appStore.customProductPages.website);
  assert.equal(new URL(getArrasWebsiteStoreUrl(fallback)).searchParams.get("ct"), "website");
  assert.equal(getArrasMoveStoreUrl(fallback), fallback.appStore.customProductPages.moveFromDirect);
  const withoutPages = structuredClone(fallback);
  delete withoutPages.appStore.customProductPages;
  assert.equal(new URL(getArrasWebsiteStoreUrl(validateArrasProduct(withoutPages))).searchParams.get("ct"), "website");
  const notLive = structuredClone(fallback);
  notLive.appStore.status = "in-review";
  assert.equal(getArrasWebsiteStoreUrl(notLive), null);
});

test("the direct-user Pro offer ends with January 4, 2027 in the viewer's calendar", () => {
  assert.equal(isArrasMoveOfferActive(new Date(2026, 11, 9, 12)), true);
  assert.equal(isArrasMoveOfferActive(new Date(2026, 11, 31, 23, 59, 59)), true);
  assert.equal(isArrasMoveOfferActive(new Date(2027, 0, 4, 23, 59, 59)), true);
  assert.equal(isArrasMoveOfferActive(new Date(2027, 0, 5, 0, 0, 0)), false);
  assert.equal(isArrasMoveOfferActive(new Date(2027, 1, 1)), false);
  assert.equal(isArrasMoveOfferActive(new Date(2027, 11, 20)), false);
});

test("installation leads with the Mac App Store and keeps the final direct download honest", () => {
  const installation = getArrasInstallation(fallback);
  assert.equal(installation.steps.length, 4);
  assert.match(installation.steps[0].text, /Mac App Store/);
  assert.match(installation.faqAnswer[1], /final direct-download release.*never locked/);
  assert.match(installation.faqAnswer[1], new RegExp(installation.explanation.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
});

test("Pro with Reference and the upgrade rise on January 5, 2027 and Arras Pro does not", () => {
  const { pro, reference, upgrade } = fallback.appStore.inAppPurchases;
  const at = iso => [pro, reference, upgrade].map(item => purchasePrice(item, new Date(iso)));
  assert.deepEqual(at("2027-01-04T23:59:59Z"), ["9.99", "14.99", "4.99"]);
  assert.deepEqual(at("2027-01-05T00:00:00Z"), ["9.99", "19.99", "6.99"]);
});

test("remote product metadata does not overwrite reviewed website telemetryDisclosure", async () => {
  const staleRemote = structuredClone(fallback);
  staleRemote.telemetryDisclosure = "only the final direct-download release sends a single anonymous count";
  staleRemote.telemetryStatus = "stale remote status";
  const result = await getArrasProductResolution({ fetchImpl: async () => response(staleRemote) });
  assert.equal(result.source, "remote");
  assert.equal(result.product.telemetryDisclosure, fallback.telemetryDisclosure);
  assert.equal(result.product.telemetryStatus, fallback.telemetryStatus);
});

test("security headers and .vtt media rules are configured in next.config.mjs", async () => {
  const { default: nextConfig } = await import("../next.config.mjs");
  const { readFile } = await import("node:fs/promises");
  const headers = await nextConfig.headers();
  const globalHeaders = headers.find(rule => rule.source === "/:path*")?.headers || [];
  const byKey = Object.fromEntries(globalHeaders.map(h => [h.key, h.value]));
  assert.match(byKey["Strict-Transport-Security"] || "", /max-age=\d+/);
  assert.match(byKey["Content-Security-Policy"] || "", /default-src 'self'/);
  assert.match(byKey["Content-Security-Policy"] || "", /https:\/\/datafa\.st/);
  assert.match(byKey["Content-Security-Policy"] || "", /https:\/\/www\.googletagmanager\.com/);

  const mediaRule = headers.find(rule => rule.source.includes("mp4"));
  assert.ok(mediaRule && mediaRule.source.includes("vtt"), "media cache header rule must cover .vtt captions");
  const redirects = await nextConfig.redirects();
  for (const rule of redirects.filter(r => r.source.includes("mp4"))) {
    assert.ok(rule.source.includes("vtt"), `redirect exclusion must preserve .vtt: ${rule.source}`);
  }

  const demoSource = await readFile(new URL("../app/puremac/arras/arras-demo.jsx", import.meta.url), "utf8");
  assert.ok(demoSource.includes("arras-launch.vtt") && !demoSource.includes('src="/2.6/arras-launch.vtt"'));
  const launchSource = await readFile(new URL("../app/puremac/arras/launch.jsx", import.meta.url), "utf8");
  assert.ok(launchSource.includes('path === "iphone-ipad" ? <p><strong>Coming soon.'), "the iPhone and iPad page must not offer a download before it is available");
});
