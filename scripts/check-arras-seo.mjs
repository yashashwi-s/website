import { purchasePrice } from "../lib/arras-installation.mjs";
import assert from "node:assert/strict";
import product from "../data/arras-product.json" with { type: "json" };
import { requestPage } from "./lib/request-page.mjs";

const canonical = "https://tryarras.tech";
const preview = process.env.ARRAS_REQUEST_BASE_URL;
const arrasOrigin = preview ? new URL(preview).origin : canonical;
const portfolioOrigin = process.env.PORTFOLIO_REQUEST_BASE_URL || (preview ? new URL(preview).origin : "https://yashashwi.me");
const publicPaths = [
  "/", "/iphone-ipad", "/reference", "/pro", "/faq", "/security", "/support", "/mac-desktop-customization", "/guides", "/changelog",
  "/photo-widget-mac", "/macbook-collage-maker", "/de/macbook-collage", "/fr/collage-macbook", "/es/collage-macbook", "/it/collage-macbook", "/nl/macbook-collage",
  ...[
    "photo-on-mac-desktop-without-cropping",
    "mac-desktop-collage",
    "reference-images-on-mac-desktop",
    "fix-mac-desktop-photo-widget-black-and-white",
    "animated-gif-and-video-on-mac-desktop",
    "mac-desktop-slideshow-from-finder-folder",
    "single-photo-on-mac-desktop-without-album",
    "pin-transparent-png-screenshot-or-pdf-on-mac-desktop",
    "best-mac-desktop-photo-widget-apps",
    "how-to-add-photo-widgets-on-macbook",
    "polaroid-photo-widget-mac-desktop",
    "open-pur-file-on-mac",
    "googly-eyes-on-mac",
    "snow-on-mac-desktop",
    "stickers-on-mac-desktop",
    "aesthetic-macbook-widgets",
    "mood-board-on-mac",
    "how-to-make-a-collage-on-mac",
    "change-photo-widget-on-mac",
    "make-mac-widgets-transparent",
    "macbook-neo-widget-ideas",
    "desktop-pets-for-mac",
    "mac-as-digital-photo-frame",
    "photo-frames-for-mac-desktop",
    "decorate-mac-desktop",
    "widget-apps-for-mac",
    "keep-references-on-top-of-figma",
    "reference-image-apps-for-mac",
    "grid-over-photo-for-drawing-mac",
    "value-study-from-photo-mac",
    "gesture-drawing-with-your-own-photos",
    "hex-color-from-image-on-mac",
  ].map(slug => `/guides/${slug}`),
  ...[
    "apple-photos-widget",
    "smart-photo-widget",
    "widgetwall",
    "pureref",
    "photo-widget-sindre-sorhus",
    "photowidget-vatsal",
    "photostickies",
    "color-widgets",
    "screenfloat",
    "apple-freeform",
    "cozy",
  ].map(slug => `/vs/${slug}`),
];
const googlebot = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
const failures = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const decode = text => text.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const visible = html => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g)].map(([, key, value]) => [key.toLowerCase(), decode(value)]));
}
const metaValues = (html, key) => [...html.matchAll(/<meta\b[^>]*>/gi)].map(match => attributes(match[0])).filter(meta => (meta.name || meta.property) === key).map(meta => meta.content);
const anchors = html => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(([, attrs, body]) => {
  const parsed = attributes(attrs);
  const text = visible(body);
  const imageAlt = [...body.matchAll(/<img\b([^>]*)>/gi)].map(([, img]) => attributes(img).alt || "").join(" ");
  return { ...parsed, text, name: decode(parsed["aria-label"] || text || imageAlt) };
});

const pages = Object.fromEntries(await Promise.all(publicPaths.map(async path => {
  const response = await requestPage(`${arrasOrigin}${path}`, { headers: { Host: "tryarras.tech", "User-Agent": googlebot } });
  const html = await response.text();
  for (const tag of html.match(/<a\b[^>]*>/gi) || []) {
    const link = attributes(tag);
    if (link.href?.startsWith(product.repositoryUrl)) {
      check(link.referrerpolicy === "origin" && !/noreferrer/.test(link.rel || ""), `${path}: GitHub links must send only the origin`);
    }
  }
  const expected = path === "/" ? canonical : `${canonical}${path}`;
  check(response.status === 200, `${path}: must return 200 without a redirect`);
  check((html.match(/<h1\b/gi) || []).length === 1, `${path}: expected one visible H1`);
  check(!/\b(noindex|nofollow|none)\b/i.test(response.headers.get("x-robots-tag") || ""), `${path}: blocking X-Robots-Tag`);
  const metadataHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  for (const name of ["robots", "googlebot"]) {
    const directives = metaValues(metadataHtml, name);
    check(directives.length === 1 && !directives.some(value => /\b(noindex|nofollow|none)\b/i.test(value)), `${path}: ${name} must allow indexing and following`);
  }
  const title = decode(metadataHtml.match(/<title>([^<]+)<\/title>/i)?.[1] || "");
  const description = metaValues(metadataHtml, "description")[0] || "";
  check(title.length > 0 && title.length <= 60, `${path}: expected a title of at most 60 characters`);
  check(description.length > 0 && description.length <= 155, `${path}: expected a description of at most 155 characters`);
  const ids = [...metadataHtml.matchAll(/<[a-z][^>]*>/gi)].map(match => attributes(match[0]).id).filter(Boolean);
  check(new Set(ids).size === ids.length, `${path}: document IDs must be unique so feature and FAQ links reach the right section`);
  for (const link of anchors(metadataHtml).filter(link => link.href?.startsWith("#"))) {
    check(ids.includes(decodeURIComponent(link.href.slice(1))), `${path}: broken in-page link ${link.href}`);
  }
  const canonicals = [...metadataHtml.matchAll(/<link\b[^>]*>/gi)].map(match => attributes(match[0])).filter(link => link.rel === "canonical").map(link => link.href);
  check(canonicals.length === 1 && canonicals[0] === expected, `${path}: expected one canonical ${expected}`);
  check(JSON.stringify(metaValues(metadataHtml, "og:url")) === JSON.stringify([expected]), `${path}: incorrect OpenGraph URL`);
  for (const field of ["og:image", "twitter:image"]) {
    const urls = metaValues(metadataHtml, field);
    check(urls.length > 0 && urls.every(url => new URL(url).origin === canonical), `${path}: ${field} must use the Arras HTTPS host`);
  }
  const blocks = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(([, json]) => JSON.parse(json));
  const nodes = blocks.flatMap(block => block["@graph"] || [block]);
  for (const node of nodes.filter(node => ["WebPage", "ContactPage", "WebSite", "SoftwareApplication"].includes(node["@type"]))) {
    check(node.url && new URL(node.url).origin === canonical, `${path}: ${node["@type"]} uses the wrong website host`);
  }
  for (const node of nodes.filter(node => ["WebPage", "ContactPage"].includes(node["@type"]))) check(node.url === expected, `${path}: page URL differs from canonical`);
  if (path === "/") {
    const software = nodes.filter(node => node["@type"] === "SoftwareApplication");
    check(software.length === 1, "Landing page must have one SoftwareApplication");
    const app = software[0];
    check(app?.url === canonical && app?.["@id"] === `${canonical}#software`, "SoftwareApplication identity must use the canonical Arras URL");
    check(app?.softwareVersion === product.publicRelease.version, "SoftwareApplication must describe the reviewed website release");
    check(/Apple Silicon/.test(app?.processorRequirements) && /Intel/.test(app?.processorRequirements), "SoftwareApplication must describe both packaged architectures");
    const offers = [].concat(app?.offers || []);
    const storeListing = `https://apps.apple.com/app/id${product.appStore.appleId}`;
    check(offers.some(offer => offer.price === "0" && offer.priceCurrency === "USD" && offer.url === storeListing), "SoftwareApplication must identify the free Mac App Store offer");
    check(offers.some(offer => offer.price === purchasePrice(product.appStore.inAppPurchases.pro) && offer.priceCurrency === "USD" && /Arras Pro/.test(offer.name) && offer.url === storeListing), "SoftwareApplication must identify the optional Arras Pro purchase");
    check(offers.filter(offer => offer.price === "4.99").every(offer => offer.name === "Reference Upgrade"), "Only the Reference Upgrade may use the old paid Store price");
    check(offers.some(offer => offer.name === "Arras Pro with Reference") && offers.some(offer => offer.name === "Reference Upgrade"), "Both Reference purchase paths must be listed");
    check(app?.operatingSystem?.some(value => value.startsWith("macOS")), "Missing macOS");
    check(!app?.operatingSystem?.some(value => /^(iOS|iPadOS)/.test(value)), "iPhone and iPad are not available yet");
    check(app?.alternateName?.includes(product.appStore.listingName) && app?.sameAs?.includes(storeListing), "SoftwareApplication must connect Arras to its real Store listing");
    check(!app?.aggregateRating && !app?.review, "Do not invent app ratings or reviews");
    for (const url of [...[].concat(app?.screenshot || []), app?.image]) check(url && new URL(url).origin === canonical, "SoftwareApplication media URLs must use the Arras host");
  }
  if (path === "/mac-desktop-customization") {
    const article = nodes.find(node => node["@type"] === "Article");
    check(article?.url === expected && article?.mainEntityOfPage?.["@id"] === `${expected}#page`, "Desktop guide article must identify its canonical page");
    check(article?.author?.["@id"] === "https://yashashwi.me/#person" && /maker of Arras/.test(visible(html)), "Desktop guide must disclose its real author and maker relationship");
    check(article?.image?.length === 3, "Desktop guide needs the three real desktop examples");
    check(anchors(metadataHtml).some(link => link.href === "https://support.apple.com/guide/mac-help/add-and-customize-widgets-mchl52be5da5/mac"), "Desktop guide must source native macOS widget instructions");
    check((metadataHtml.match(/<h1\b/gi) || []).length === 1, "Desktop guide must have one H1");
    check(!nodes.some(node => node["@type"] === "FAQPage"), "Desktop guide must preserve the reviewed FAQ contract on the FAQ page");
  }
  if (path.startsWith("/guides/")) {
    const article = nodes.find(node => node["@type"] === "Article");
    check(article?.url === expected && article?.mainEntityOfPage?.["@id"] === `${expected}#page`, `${path}: guide article must identify its canonical page`);
    check(article?.author?.["@id"] === "https://yashashwi.me/#person" && /maker of Arras/.test(visible(html)), `${path}: guide must disclose the maker relationship`);
    check(/^\/puremac\/arras\/(?:features|2\.6)\/[\w-]+\.webp$/.test(article?.image?.replace(canonical, "")), `${path}: guide must use an existing Arras image`);
  }
  if (["/faq", "/support"].includes(path)) {
    check(anchors(metadataHtml).some(link => link.href?.startsWith("mailto:yashashwisinghania@gmail.com")), `${path}: support visitors need a direct developer contact`);
    check(/App Store/.test(visible(html)) && /direct download/.test(visible(html)) && /Arras Pro/.test(visible(html)), `${path}: explain the App Store edition, Arras Pro and the final direct download`);
    const faq = nodes.find(node => node["@type"] === "FAQPage");
    for (const entry of faq?.mainEntity || []) {
      check(visible(html).includes(entry.name), `${path}: schema question must be visible`);
      for (const paragraph of entry.acceptedAnswer.text.split("\n\n")) check(visible(html).includes(paragraph.replace(/\s+/g, " ")), `${path}: schema answer must match the visible answer`);
    }
    check(nodes.some(node => node["@type"] === "BreadcrumbList"), `${path}: breadcrumb schema missing`);
  }
  for (const link of anchors(metadataHtml).filter(link => !/\.(?:png|jpe?g|webp|avif|svg|gif|mp4|webm)(?:[?#]|$)/i.test(link.href || ""))) check(!/puremac\.yashashwi\.me\/(?:puremac\/)?arras(?:\/|$)|^\/puremac\/arras(?:\/|$)/i.test(link.href || ""), `${path}: legacy Arras navigation URL ${link.href}`);
  return [path, { html, title, description, text: visible(html) }];
})));

for (const guide of publicPaths.filter(path => path.startsWith("/guides/"))) {
  check(anchors(pages["/guides"].html).some(link => link.href === guide), `/guides: missing a link to ${guide}`);
}
for (const path of ["/unknown-arras-page", "/guides/unknown-guide", "/guides/toString", "/vs/unknown-comparison"]) {
  const response = await requestPage(`${arrasOrigin}${path}`, { headers: { Host: "tryarras.tech" } });
  const html = await response.text();
  check(response.status === 404, `${path}: unknown Arras URLs must return 404`);
  check(visible(html).includes("Page not found") && anchors(html).some(link => link.href === "/guides"), `${path}: show the Arras 404 with a way back to the guides`);
}
const translations = ["/macbook-collage-maker", "/de/macbook-collage", "/fr/collage-macbook", "/es/collage-macbook", "/it/collage-macbook", "/nl/macbook-collage"];
for (const path of translations) {
  const alternates = [...pages[path].html.matchAll(/<link\b[^>]*>/gi)].map(match => attributes(match[0])).filter(link => link.hreflang).map(link => link.href);
  check(alternates.length === translations.length + 1 && translations.every(other => alternates.includes(`${canonical}${other}`)), `${path}: every translation must list all the others`);
}
for (const field of ["title", "description"]) {
  check(new Set(Object.values(pages).map(page => page[field])).size === publicPaths.length, `Each Arras page needs a unique ${field}`);
}
const homeAnchors = anchors(pages["/"].html);
const websiteStoreUrl = product.appStore.customProductPages.website;
check(homeAnchors.some(link => link.href === websiteStoreUrl && link.name.includes("Get Arras, free on the Mac App Store")), "Homepage main button must open the website custom product page");
check(homeAnchors.some(link => link.href === product.repositoryUrl && /Source code on GitHub/.test(link.text)), "Homepage needs the secondary Source code on GitHub link");
check(homeAnchors.some(link => link.href === product.appStore.customProductPages.moveFromDirect), "Homepage needs the move-from-direct App Store link for direct-download users");
for (const path of Object.keys(pages)) check(!/20% off|US\$7\.99/.test(pages[path].text), `${path}: the time-limited move offer must not be server-rendered`);
const thanksResponse = await requestPage(`${arrasOrigin}/thanks`, { headers: { Host: "tryarras.tech", "User-Agent": googlebot } });
const thanksHtml = await thanksResponse.text();
check(thanksResponse.status === 200 && anchors(thanksHtml).some(link => link.href === `https://apps.apple.com/app/id${product.appStore.appleId}?action=write-review`), "Thanks page needs the explicit App Store review link");
check(metaValues(thanksHtml, "robots").some(v => /\bnoindex\b/i.test(v)), "Thanks page should be noindex");

for (const path of ["/", "/faq"]) {
  for (const term of [/true aspect ratio/i, /uncropped/i, /single photo/i, /Polaroid/, /Gallery/, /transparent PNG/i, /GIF/, /APNG/, /screenshot/i, /PDF/, /Space slideshow/i]) check(term.test(pages[path].text), `${path}: missing useful shipped-feature copy ${term}`);
  for (const term of [/collage/i, /Photos album/i, /Copy Appearance/, /Reference Tools/, /setups/i, /muted.*video/i]) check(term.test(pages[path].text), `${path}: missing reviewed 2.5.0 feature ${term}`);
}

const [robotsResponse, sitemapResponse, portfolioResponse] = await Promise.all([
  requestPage(`${arrasOrigin}/robots.txt`, { headers: { Host: "tryarras.tech", "User-Agent": googlebot } }),
  requestPage(`${arrasOrigin}/sitemap.xml`, { headers: { Host: "tryarras.tech", "User-Agent": googlebot } }),
  requestPage(`${portfolioOrigin}/`, { headers: { Host: "yashashwi.me", "User-Agent": googlebot } }),
]);
check(robotsResponse.status === 200 && robotsResponse.headers.get("content-type")?.startsWith("text/plain"), "robots.txt must return text with HTTP 200");
const robots = await robotsResponse.text();
check(robots.includes(`Sitemap: ${canonical}/sitemap.xml`), "robots.txt has the wrong sitemap host");
const crawlerGroups = robots.split(/\n\s*\n/).filter(group => /^User-agent:/mi.test(group));
check(crawlerGroups.some(group => /^User-agent: \*$/mi.test(group)), "robots.txt needs a wildcard crawler rule");
for (const group of crawlerGroups) {
  check(/^Allow: \/$/mi.test(group), "All crawler groups must allow public pages");
  check([...group.matchAll(/^Disallow:\s*(.*)$/gmi)].every(([, path]) => path.trim() === "/api/"), "robots.txt must not disallow public pages");
}
check(sitemapResponse.status === 200 && /xml/.test(sitemapResponse.headers.get("content-type") || ""), "sitemap.xml must return XML with HTTP 200");
const sitemap = await sitemapResponse.text();
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
const expectedLocations = publicPaths.map(path => path === "/" ? canonical : `${canonical}${path}`);
check(JSON.stringify([...locations].sort()) === JSON.stringify(expectedLocations.sort()), "sitemap.xml must contain every canonical public route exactly once");
check(!locations.some(url => /\/faqs$|\/puremac\//.test(url)), "sitemap.xml must not include redirected page paths");
check(portfolioResponse.status === 200, "Portfolio must return HTTP 200 for Googlebot");
const portfolio = await portfolioResponse.text();
const portfolioLinks = anchors(portfolio.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""));
const arrasLinks = portfolioLinks.filter(link => link.href && new URL(link.href, "https://yashashwi.me").origin === canonical);
check(arrasLinks.length >= 4 && arrasLinks.every(link => /Arras/.test(link.name)), "Portfolio must expose Arras navigation, project, feature and footer as named <a href> links");
check(arrasLinks.some(link => /desktop photo widgets/i.test(link.name)), "Arras portfolio links should describe desktop photo widgets");
check(portfolioLinks.some(link => link.href === product.repositoryUrl && /Star.*Arras|Star on GitHub/i.test(link.name)), "Portfolio must expose a named GitHub star link for Arras");
check(portfolioLinks.some(link => link.href === "https://puremac.yashashwi.me/fadeo" && /Fadeo/.test(link.text)), "Fadeo's crawlable product link must stay intact");
check(!portfolioLinks.some(link => /^https:\/\/puremac\.yashashwi\.me\/?$|puremac\.yashashwi\.me\/(?:puremac\/)?arras(?:\/|$)/.test(link.href || "")), "Portfolio Arras links must go directly to the product host");
check(!/<(?:button|div|span)\b[^>]*(?:href|data-href)="https?:/i.test(portfolio), "External portfolio navigation must use standard anchors");
for (const link of portfolioLinks) check(Boolean(link.href), "Every rendered portfolio anchor must have an href");
const portfolioText = visible(portfolio);
const storeUrl = `https://apps.apple.com/app/id${product.appStore.appleId}`;
check(portfolioLinks.filter(link => link.href === storeUrl).length >= 2, "Portfolio needs working Store links in its hero and Arras project");
check(/free on the Mac App Store/i.test(portfolioText) && /Arras Pro/.test(portfolioText), "Portfolio must describe Arras as free on the Mac App Store with optional Arras Pro");
check(/one-time purchase/i.test(pages["/"].text) && !/free trial/i.test(pages["/"].text) && /Pro (?:free )?for life/i.test(pages["/"].text), "Arras homepage must explain Arras Pro, the one-time price and early-buyer access");
check(/final direct-download release|one final release/i.test(pages["/"].text) && /never locked/.test(pages["/"].text), "Arras homepage must explain the final direct-download release honestly");
check(/Family Sharing/.test(pages["/support"].text), "Family Sharing support should be explained on the support page");
for (const [path, page] of Object.entries(pages)) check(!/Arras Widgets ·|Arras (?:costs|is) (?:US)?\$4\.99/.test(page.text), `${path}: retired paid Store copy is still visible`);
const profileNodes = [...portfolio.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].flatMap(([, json]) => { const block = JSON.parse(json); return block["@graph"] || [block]; });
check(profileNodes.some(node => node["@type"] === "Person" && node["@id"] === "https://yashashwi.me/#person"), "Portfolio must identify the same maker as the Arras site");
const portfolioRequests = await Promise.all(["/robots.txt", "/sitemap.xml", "/llms.txt", "/7515130a027efb4813a91ff4482c0886.txt"].map(async path => {
  const response = await requestPage(`${portfolioOrigin}${path}`, { headers: { Host: "yashashwi.me", "User-Agent": googlebot } });
  return { path, status: response.status, body: await response.text() };
}));
for (const response of portfolioRequests) check(response.status === 200, `Portfolio ${response.path} must be crawlable`);
check(portfolioRequests[0].body.includes("Sitemap: https://yashashwi.me/sitemap.xml"), "Portfolio robots must identify its own sitemap");
check(JSON.stringify([...portfolioRequests[1].body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url)) === JSON.stringify(["https://yashashwi.me/"]), "Portfolio sitemap must contain only its canonical page");
check(portfolioRequests[2].body.includes(storeUrl) && portfolioRequests[2].body.includes("https://tryarras.tech/support"), "Portfolio AI navigation must include the official Store listing and support");
check(portfolioRequests[3].body.trim() === "7515130a027efb4813a91ff4482c0886", "Portfolio IndexNow ownership token must be served on its host");

assert.equal(failures.length, 0, failures.join("\n"));
console.log("SEO checks passed: crawlable public pages, free Store and Arras Pro offers, support contact, matching FAQ answers, canonical metadata, robots, sitemap, and portfolio links (Fadeo intact).");
