import { arrasCanonicalUrl, arrasProduct } from "@/data/arras-product";
import { getArrasWebsiteStoreUrl, purchasePrice } from "@/lib/arras-installation.mjs";
import { ArrasNavigation, ArrasFooter } from "./arras-navigation";
import { getArrasLinks } from "./arras-links";
import { launchPages, launchAssets } from "./launch-data";
import { supportMetadata } from "./support-page";
import "./arras-home.css";
import "./arras-showcase.css";
import "./launch.css";

export function launchMetadata(path) {
  const {title, description} = launchPages[path];
  const image = path === "iphone-ipad" ? "mobile" : path;
  return supportMetadata(path, title, description, { ogImage: `/puremac/arras/2.6/${image}-social.jpg` });
}

function getUniversalStoreUrl(product) {
  if (!getArrasWebsiteStoreUrl(product) || !product?.appStore?.appleId) return null;
  const url = new URL(`https://apps.apple.com/app/id${product.appStore.appleId}`);
  url.searchParams.set("pt", "129614402");
  url.searchParams.set("ct", "website");
  return url.href;
}

export function Badge({product = arrasProduct, universal = false}) {
  const href = universal ? getUniversalStoreUrl(product) : getArrasWebsiteStoreUrl(product);
  const label = universal
    ? "Download Arras free on the App Store for iPhone and iPad"
    : "Get Arras free on the App Store";
  return href && <a className="launch-badge" href={href} aria-label={label}>
    <img src="/puremac/arras/mac-app-store-badge.svg" alt="Download on the App Store" width="156" height="52" />
  </a>;
}

const coverage = {
  pro: "All 12 Mac decorations, Film Lab, Hanging Frames, Frame Materials and more. Adds looks and Photo Frame on iPhone, plus iCloud sync on Mac and iPhone.",
  reference: "Everything in Pro, plus Mac boards, .pur import and Study Window. Study three to five values, sample colors, compare proportions, add square grids and diagonals or run a drawing class. Includes the iPad Reference tab and all Pro features on iPad.",
  upgrade: "For Pro owners who bought on or after December 18, 2026. Adds everything in Pro with Reference without buying Pro again.",
};

export function purchaseOptions(product) {
  return Object.entries(product.appStore.inAppPurchases).map(([key, item]) => ({
    ...item, description: coverage[key], price: purchasePrice(item),
  }));
}

export function Pricing({product = arrasProduct, full = false}) {
  const items = purchaseOptions(product);
  return <section className="ar-wrap launch-pricing" id="pricing">
    <div>
      <p className="launch-kicker">One App Store listing · Family Sharing</p>
      <h2>Start free. <em>Buy once.</em></h2>
      <p>No subscription. Prices are in US dollars and vary by region. Apple shows your local price before you buy.</p>
      <p><strong>Already paid for the Mac app?</strong> You have everything, including Reference, for life. Arras Pro bought before December 18, 2026 also includes Reference at no extra cost.</p>
      {full ? <Badge product={product} /> : <a href="/pro">Compare features by device →</a>}
    </div>
    <dl>
      <div><dt>Arras <span>Free</span></dt><dd>Mac desktop photos, editable collages, slideshows, Classic Googly Eyes and Flip Over. On iPhone and iPad, make widgets with Plain, Gallery or Instant and write on the back.</dd></div>
      {items.map(item => <div key={item.name}>
        <dt>{item.name} <span>${item.price}</span></dt>
        <dd>{item.description}</dd>
        {item.price !== item.priceAfterLaunchUSD && <dd className="launch-rise">${item.priceAfterLaunchUSD} from January 5, 2027</dd>}
      </div>)}
    </dl>
  </section>;
}

export function SyncPrivacy() {
  return <section className="ar-wrap launch-pair" id="sync">
    <img {...launchAssets.inbox} className="launch-visual" loading="lazy" />
    <div>
    <article><p className="launch-kicker">Pro · iCloud sync</p><h2>From your pocket <em>to your desk.</em></h2>
      <p>Turn on Sync with iCloud to bring photos, looks, names, notes and crops along. On Mac, find incoming pictures under Add → From iPhone &amp; iPad… or send a still photo back from its Photo tab.</p>
      <a href="/pro">Requires Pro on Mac and iPhone, Pro with Reference on iPad →</a></article>
    <article><h3>Local by default</h3>
      <p>No Arras account, ads or tracking. Photos stay on your device unless you choose to sync through your private iCloud database. The App Store app collects no data.</p>
      <a href="/security">Read about storage and permissions →</a></article>
    </div>
  </section>;
}

export async function LaunchPage({path, title, intro, visual, children}) {
  const links = await getArrasLinks();
  const {label, description, title: name} = launchPages[path];
  const url = arrasCanonicalUrl + "/" + path;
  const graph = [
    {"@type":"WebPage", url, name, description, about: {"@id":arrasCanonicalUrl+"#software"}, breadcrumb: {"@id":url+"#breadcrumb"}},
    {"@type":"BreadcrumbList","@id":url+"#breadcrumb",itemListElement:[
      {"@type":"ListItem",position:1,name:"Arras",item:arrasCanonicalUrl},
      {"@type":"ListItem",position:2,name:label,item:url},
    ]},
  ];
  if (path === "iphone-ipad") graph.push({
    "@type":"MobileApplication", "@id":url+"#app", name:arrasProduct.appStore.listingName,
    applicationCategory:"MultimediaApplication", operatingSystem:["iOS 17 or later","iPadOS 17 or later"],
    url, downloadUrl:arrasProduct.appStore.url, softwareVersion:arrasProduct.publicRelease.version,
    offers:{"@type":"Offer",price:"0",priceCurrency:"USD",url:arrasProduct.appStore.url,description:"Free photo widgets with optional one-time purchases."},
  });
  return <main id="arras-page" className="arras-home launch-page">
    <ArrasNavigation links={links} active={path} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}} />
    <header id="arras-content" tabIndex={-1} className="ar-wrap launch-hero">
      <div><p className="launch-kicker">Arras 2.6 &nbsp; / &nbsp; {label}</p><h1>{title}</h1>
        <p>{intro}</p><Badge universal={path === "iphone-ipad"} /></div>
      {visual}
    </header>
    {children}
    <ArrasFooter links={links} />
  </main>;
}
