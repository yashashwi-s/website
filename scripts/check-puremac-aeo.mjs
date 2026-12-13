import metadata from "../data/arras-product.json" with { type: "json" };
import { getArrasInstallation } from "../lib/arras-installation.mjs";
import { requestPage } from "./lib/request-page.mjs";
import { hasRetiredArrasTrustCopy } from "./lib/arras-trust-copy.mjs";

const baseUrl = (process.env.PUREMAC_BASE_URL || "https://puremac.yashashwi.me").replace(/\/$/, "");
const requestBaseUrl = (process.env.PUREMAC_REQUEST_BASE_URL || baseUrl).replace(/\/$/, "");
const arrasBaseUrl = (process.env.ARRAS_BASE_URL || "https://tryarras.tech").replace(/\/$/, "");
const arrasRequestBaseUrl = (process.env.ARRAS_REQUEST_BASE_URL || arrasBaseUrl).replace(/\/$/, "");
const requestHeaders = {
  "User-Agent": "PureMac-AEO-Check-bot/1.0",
  ...(process.env.PUREMAC_REQUEST_HOST ? { Host: process.env.PUREMAC_REQUEST_HOST } : {}),
};
const arrasRequestHeaders = {
  "User-Agent": "PureMac-AEO-Check-bot/1.0",
  ...(process.env.ARRAS_REQUEST_HOST ? { Host: process.env.ARRAS_REQUEST_HOST } : {}),
};

function arrasRequestUrl(path) {
  const configured = new URL(arrasRequestBaseUrl);
  const directRoute = configured.pathname !== "/" && configured.pathname !== "";
  if (directRoute && path === "/") return arrasRequestBaseUrl;
  if (directRoute && path === "/favicon.ico") {
    return `${configured.origin}/puremac/arras/favicon.ico`;
  }
  if (directRoute && path.startsWith("/puremac/")) {
    return `${configured.origin}${path}`;
  }
  return `${arrasRequestBaseUrl}${path}`;
}

const arrasOnly = process.argv.includes("--arras-only");
const paths = arrasOnly ? [] : ["/", "/fadeo", "/robots.txt", "/sitemap.xml", "/llms.txt"];
const responses = await Promise.all(
  paths.map(async (path) => {
    const response = await requestPage(path === "/" && new URL(requestBaseUrl).pathname !== "/" ? requestBaseUrl : `${requestBaseUrl}${path}`, {
      headers: requestHeaders,
    });
    const body = await response.text();
    return [path, { response, body }];
  })
);
const pages = Object.fromEntries(responses);
const arrasPaths = [
  "/",
  "/faq",
  "/security",
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/favicon.ico",
  "/puremac/arras/2.6/social.jpg",
];
const arrasResponses = await Promise.all(
  arrasPaths.map(async (path) => {
    const response = await requestPage(arrasRequestUrl(path), {
      headers: arrasRequestHeaders,
    });
    const body = await response.text();
    return [path, { response, body }];
  })
);
const arrasPages = Object.fromEntries(arrasResponses);
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function decodeHtml(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#([0-9]+);/g, (_, decimal) => String.fromCodePoint(Number.parseInt(decimal, 10)))
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

for (const [path, { response }] of Object.entries(pages)) {
  check(response.ok, `${path} returned ${response.status}`);
}
for (const [path, { response }] of Object.entries(arrasPages)) {
  check(response.ok, `Arras ${path} returned ${response.status}`);
}

const arrasHtml = arrasPages["/"].body;
if (/^(?:arras\.|(?:www\.)?tryarras\.tech$)/.test(process.env.ARRAS_REQUEST_HOST || "")) {
  const navigation = arrasHtml.match(/<nav\b[^>]*aria-label="Main navigation"[^>]*>([\s\S]*?)<\/nav>/i)?.[1];
  check(Boolean(navigation), "Arras homepage must render its main navigation");
  check(!/<a\b[^>]*\bhref="\/puremac\/arras(?:\/|#|")/.test(navigation || ""), "Arras homepage navigation must use clean subdomain paths");
}
const title = arrasHtml.match(/<title>([^<]+)<\/title>/i)?.[1] ?? "";
const description = decodeHtml(
  arrasHtml.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)?.[1] ??
  arrasHtml.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i)?.[1] ??
  ""
);
const robotsMeta = decodeHtml(
  arrasHtml.match(/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i)?.[1] ??
  arrasHtml.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']robots["']/i)?.[1] ??
  ""
);
const googleBotMeta = decodeHtml(
  arrasHtml.match(/<meta[^>]+name=["']googlebot["'][^>]+content=["']([^"']+)["']/i)?.[1] ??
  arrasHtml.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']googlebot["']/i)?.[1] ??
  ""
);
const canonicals = [...arrasHtml.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/gi)].map(
  (match) => match[1]
);
const jsonLdBlocks = [...arrasHtml.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  .map((match) => {
    try {
      return JSON.parse(match[1]);
    } catch {
      failures.push("/arras contains invalid JSON-LD");
      return null;
    }
  })
  .filter(Boolean);
const graphTypes = new Set(
  jsonLdBlocks.flatMap((block) => {
    const nodes = block["@graph"] ?? [block];
    return nodes.flatMap((node) => (Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]]));
  })
);
const faqHtml = arrasPages["/faq"].body;
const securityHtml = arrasPages["/security"].body;
function visibleText(html) {
  return decodeHtml(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "").replace(/<[^>]*>/g, "")).replace(/\s+/g, " ");
}
for (const [path, body] of [["/", arrasHtml], ["/faq", faqHtml], ["/security", securityHtml], ["/llms.txt", arrasPages["/llms.txt"].body]]) {
  const text = visibleText(body);
  check(!hasRetiredArrasTrustCopy(decodeHtml(body)), `${path} contains retired Arras trust disclaimers`);
  if (metadata.publicRelease.notarized) {
    check(text.includes(getArrasInstallation(metadata).explanation), `${path} must explain normal notarized first launch`);
    check(!/Open Anyway|not notarized by Apple|ad-hoc signed/.test(text), `${path} contains obsolete approval instructions`);
  } else {
    for (const fact of ["Open Anyway", "password", "Touch ID"]) check(text.includes(fact), `${path} must explain first-launch confirmation: ${fact}`);
  }
}
const howTo = jsonLdBlocks.flatMap(block => block["@graph"] ?? [block]).find(node => node["@type"] === "HowTo");
check(howTo?.step?.length === 4, "Install HowTo must include the Store listing, Get, open, and moving an existing library");
for (const step of howTo?.step ?? []) check(visibleText(arrasHtml).includes(step.text), `Install schema step must match visible instructions: ${step.name}`);
const faqBlocks = [...faqHtml.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(match => JSON.parse(match[1]));
const faq = faqBlocks.find(block => block["@type"] === "FAQPage");
check(!jsonLdBlocks.some(block => block["@type"] === "FAQPage"), "FAQ schema belongs only on the page with its visible answers");
for (const [path, html] of [["/faq", faqHtml], ["/security", securityHtml]]) {
  check(html.includes(`rel="canonical" href="${arrasBaseUrl}${path}"`), `Arras ${path}: incorrect canonical`);
  check((html.match(/<h1(?:\s|>)/gi) ?? []).length === 1, `Arras ${path}: expected one H1`);
  check(!html.includes('name="robots" content="noindex'), `Arras ${path}: must allow indexing`);
}
for (const entry of faq?.mainEntity ?? []) {
  check(decodeHtml(faqHtml.replace(/<[^>]*>/g, "")).includes(entry.name), `FAQ schema question is not visible: ${entry.name}`);
}
for (const entry of faq?.mainEntity ?? []) {
  for (const paragraph of entry.acceptedAnswer.text.split("\n\n")) check(visibleText(faqHtml).includes(paragraph.replace(/\s+/g, " ")), `FAQ schema answer must match visible copy: ${entry.name}`);
}
check((faqHtml.match(/<details(?:\s|>)/g) ?? []).length === faq?.mainEntity?.length, "Visible FAQ count must match its structured data");
for (const fact of [metadata.publicRelease.notarized ? "notarized by Apple" : "not notarized by Apple", "not sandboxed", "does not upload", "GitHub", "Vercel Analytics", "Developer ID signature", "Data Not Collected"]) {
  check(securityHtml.replace(/<[^>]*>/g, "").includes(fact), `Security page is missing: ${fact}`);
}
check(!securityHtml.includes("xattr -dr"), "Security page must not lead users to a quarantine bypass");

check(title.length >= 45 && title.length <= 60, `Arras title is ${title.length} characters, expected 45-60`);
check(description.length >= 130 && description.length <= 160, `/arras description is ${description.length} characters`);
check(robotsMeta.includes("index") && robotsMeta.includes("follow"), "Arras robots metadata must allow indexing");
check(googleBotMeta.includes("max-image-preview:large"), "Arras Googlebot metadata must allow large image previews");
for (const marker of ['id="telemetry-details"', 'id="identifier"', 'id="network-retention"', '30 days', '400 days', 'random installation']) {
  check(securityHtml.includes(marker), `Canonical Security page must expose policy detail: ${marker}`);
}
check(canonicals.includes(arrasBaseUrl), "Arras canonical URL is missing or incorrect");
check((arrasHtml.match(/<h1(?:\s|>)/gi) ?? []).length === 1, "/arras must render exactly one H1");
check((faq?.mainEntity?.length ?? 0) > 0, "/faq must expose its visible questions as structured data");
for (const type of ["SoftwareApplication", "HowTo", "WebSite", "Person", "WebPage"]) {
  check(graphTypes.has(type), `/arras JSON-LD is missing ${type}`);
}
check(faqHtml.replace(/<[^>]*>/g, "").includes("How is Arras different from the macOS Photos widget?"), "/arras comparison answer is missing");
check(arrasHtml.includes("github.com/yashashwi-s/Arras"), "/arras project source link is missing");

if (!arrasOnly) {
  const robots = pages["/robots.txt"].body;
  for (const crawler of [
    "OAI-SearchBot",
    "GPTBot",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended",
  ]) {
    check(robots.includes(`User-agent: ${crawler}`), `/robots.txt is missing ${crawler}`);
}
check(robots.includes("Disallow: /api/"), "/robots.txt must exclude API endpoints");
check(robots.includes(`Sitemap: ${baseUrl}/sitemap.xml`), "/robots.txt sitemap URL is incorrect");

const sitemap = pages["/sitemap.xml"].body;
for (const path of ["", "/fadeo"]) {
  check(sitemap.includes(`<loc>${baseUrl}${path}</loc>`), `/sitemap.xml is missing ${path || "/"}`);
}
check(sitemap.includes("<lastmod>"), "/sitemap.xml is missing freshness timestamps");
}

const arrasRobots = arrasPages["/robots.txt"].body;
check(arrasRobots.includes("User-agent: *"), "Arras /robots.txt is missing its crawler rule");
for (const crawler of ["OAI-SearchBot", "GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"]) {
  check(arrasRobots.includes(`User-agent: ${crawler}`), `Arras /robots.txt is missing ${crawler}`);
}
check(arrasRobots.includes(`Sitemap: ${arrasBaseUrl}/sitemap.xml`), "Arras /robots.txt sitemap URL is incorrect");
const arrasSitemap = arrasPages["/sitemap.xml"].body;
check(arrasSitemap.includes(`<loc>${arrasBaseUrl}</loc>`), "Arras /sitemap.xml is missing the canonical root");
for (const path of ["/faq", "/security"]) check(arrasSitemap.includes(`<loc>${arrasBaseUrl}${path}</loc>`), `Arras sitemap is missing ${path}`);
check(arrasSitemap.includes("<lastmod>"), "Arras /sitemap.xml is missing a freshness timestamp");

const arrasLlms = arrasPages["/llms.txt"].body;
check(arrasLlms.startsWith("# Arras"), "Arras /llms.txt must start with the product identity");
check(arrasLlms.includes(`## Final direct download (${metadata.publicRelease.version})`), "Arras /llms.txt must identify the final direct-download release");
check(arrasLlms.includes("## Installation and first launch"), "Arras /llms.txt must explain installation");
check(arrasLlms.includes("## Mac App Store edition (primary)") && arrasLlms.includes("Data Not Collected") && arrasLlms.includes("Arras Pro"), "Arras /llms.txt must describe the free Store edition, its privacy and Arras Pro");
check(/not part of \d+\.\d+\.\d+/.test(arrasLlms), "Arras /llms.txt must say planned features are not shipped");
check(arrasLlms.includes("## Citation guidance"), "Arras /llms.txt must include citation guidance");
check(
  arrasPages["/favicon.ico"].response.headers.get("content-type")?.startsWith("image/"),
  "Arras favicon must return an image"
);
check(
  arrasPages["/puremac/arras/2.6/social.jpg"].response.headers.get("content-type")?.startsWith("image/"),
  "Arras Open Graph image must return an image"
);

if (!arrasOnly) {
  const llms = pages["/llms.txt"].body;
  check(llms.startsWith("# PureMac"), "/llms.txt must start with the site identity");
  check(llms.includes("## Primary Product: Arras"), "/llms.txt must prioritize Arras");
  check(llms.includes("## Authoritative External References"), "/llms.txt must include source guidance");
}

// Validate first-party landing targets without disguising this audit as a real
// OpenAI crawler request. This checks accessibility, not indexing or ranking.
const nodes = jsonLdBlocks.flatMap(block => block["@graph"] ?? [block]);
const software = nodes.find(node => node["@type"] === "SoftwareApplication");
check(software?.url === arrasBaseUrl, "Arras SoftwareApplication must identify its official website");
check([].concat(software?.offers || []).some(offer => offer.url === `https://apps.apple.com/app/id${metadata.appStore.appleId}` && offer.price === "0"), "Arras free offer must lead to the Mac App Store listing");
check(faqHtml.includes('id="how-to-use"'), "Arras FAQ usage guide is missing");
check(arrasHtml.includes('id="install"'), "Arras first-party installation section is missing");
const iconHref = arrasHtml.match(/<link[^>]+rel="icon"[^>]+href="([^"]+)"/)?.[1];
check(Boolean(iconHref), "Arras must advertise a favicon");
if (iconHref) {
  const icon = await requestPage(arrasRequestUrl(decodeHtml(iconHref)), { headers: arrasRequestHeaders });
  check(icon.ok && icon.headers.get("content-type")?.startsWith("image/png"), "Arras advertised favicon must resolve to a PNG for search-engine compatibility");
  const bytes = Buffer.from(await icon.arrayBuffer());
  const isPng = bytes.length >= 24 && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  check(isPng, "Arras advertised favicon must contain a valid PNG header");
  if (isPng) {
    const width = bytes.readUInt32BE(16), height = bytes.readUInt32BE(20);
    check(width === height && width >= 48, "Arras favicon must be square and at least 48 pixels wide");
  }
}

if (failures.length) {
  console.error(`AEO checks failed against ${arrasOnly ? arrasRequestBaseUrl : requestBaseUrl}:`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`AEO checks passed against ${arrasOnly ? arrasRequestBaseUrl : requestBaseUrl}.`);
console.log(`Arras metadata: ${title.length}-character title, ${description.length}-character description.`);
console.log(`Arras structured data: ${faq.mainEntity.length} FAQs plus ${[...graphTypes].filter(Boolean).join(", ")}.`);
