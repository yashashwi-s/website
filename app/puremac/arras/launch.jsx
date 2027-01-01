import { Check } from "lucide-react";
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

export function Badge({product = arrasProduct}) {
  const href = getArrasWebsiteStoreUrl(product);
  return href && <a className="launch-badge" href={href} aria-label="Get Arras free on the Mac App Store">
    <img src="/puremac/arras/mac-app-store-badge.svg" alt="Download on the App Store" width="156" height="52" />
  </a>;
}

const coverage = {
  pro: "All 12 Mac decorations, Film Lab, Hanging Frames, Frame Materials and more. Will also cover Pro on iPhone when Arras arrives there.",
  reference: "For artists and designers. Everything in Pro, plus reference boards, .pur import, the floating Study Window, value studies, a color picker and drawing classes. Will also cover iPad when Arras arrives there.",
  upgrade: "For people who already own Arras Pro. Adds everything in Pro with Reference without buying Pro again.",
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
      <p><strong>Already paid for the Mac app?</strong> You have everything, including Reference, for life. There is nothing else to buy.</p>
      {full ? <Badge product={product} /> : <a href="/pro">Compare features →</a>}
    </div>
    <dl>
      <div><dt>Arras <span>Free</span></dt><dd>Mac desktop photos, editable collages, slideshows, Classic Googly Eyes and Flip Over. iPhone and iPad widgets are coming soon.</dd></div>
      {items.map(item => <div key={item.name}>
        <dt>{item.name} <span>${item.price}</span></dt>
        <dd>{item.description}</dd>
        {item.priceAfterLaunchUSD && item.price !== item.priceAfterLaunchUSD && <dd className="launch-rise">${item.priceAfterLaunchUSD} from January 5, 2027</dd>}
      </div>)}
    </dl>
  </section>;
}

// Each row names the first tier that includes it: 0 free, 1 Arras Pro, 2 Pro with Reference.
const tierRows = [
  ["On your desktop", [
    ["Photos, GIFs, Live Photos and videos", 0],
    ["Collages and slideshows", 0],
    ["Pictures that float above other windows", 0],
    ["Linked Finder folders and Photos albums", 0],
    ["Saved Setups and backups", 0],
    ["Classic Googly Eyes and Flip Over", 0],
  ]],
  ["Frames and effects", [
    ["12 Desktop Decorations, with a few free each season", 1],
    ["Film Lab with six film stocks", 1],
    ["Six frame materials and five ways to hang a photo", 1],
    ["Stickers cut from your photos, and 3D Depth", 1],
    ["More Googly Eyes styles", 1],
    ["Notes on the back of a photo", 1],
    ["Setups that switch with Focus, time or appearance", 1],
  ]],
  ["Drawing and design", [
    ["Grid, grayscale, two-value notan, squint and mirror", 0],
    ["Six-color palette and measuring", 0],
    ["Timed drawing, 30 seconds to 10 minutes a photo", 0],
    ["Study Window that floats beside full-screen apps", 2],
    ["Boards of up to 200 pictures, with .pur import", 2],
    ["Studies in three, four or five values", 2],
    ["Color picker with hex code and value", 2],
    ["Square grid, diagonals and measuring in units", 2],
    ["Drawing classes that build to longer poses", 2],
  ]],
];

export function TierTable({product = arrasProduct}) {
  const { pro, reference } = product.appStore.inAppPurchases;
  const tiers = [["Free", "$0"], ["Pro", `$${purchasePrice(pro)}`], ["Pro with Reference", `$${purchasePrice(reference)}`]];
  return <section className="ar-wrap tier-table" id="compare">
    <h2>What you get <em>with each.</em></h2>
    <table>
      <thead><tr><th scope="col"><span className="tier-hidden">Feature</span></th>
        {tiers.map(([name, price]) => <th key={name} scope="col">{name}<span>{price}</span></th>)}</tr></thead>
      {tierRows.map(([group, rows]) => <tbody key={group}>
        <tr><th scope="rowgroup" colSpan={4}>{group}</th></tr>
        {rows.map(([feature, from]) => <tr key={feature}><th scope="row">{feature}</th>
          {tiers.map(([name], tier) => <td key={name}>{tier >= from
            ? <><Check size={20} aria-hidden="true" /><span className="tier-hidden">Included</span></>
            : <><span aria-hidden="true">–</span><span className="tier-hidden">Not included</span></>}</td>)}</tr>)}
      </tbody>)}
    </table>
    <p>Prices are one-time, in US dollars. Already own Arras Pro? The Reference Upgrade adds the last column.</p>
  </section>;
}

export function SyncPrivacy() {
  return <section className="ar-wrap launch-pair" id="sync">
    <img {...launchAssets.inbox} className="launch-visual" loading="lazy" />
    <div>
    <article><p className="launch-kicker">Coming soon · iCloud sync</p><h2>From your pocket <em>to your desk.</em></h2>
      <p>When Arras arrives on iPhone and iPad, turn on Sync with iCloud to bring photos, looks, names, notes and crops along. On Mac, incoming pictures will appear under Add → From iPhone &amp; iPad…</p>
      <a href="/pro">Will need Pro on Mac and iPhone, Pro with Reference on iPad →</a></article>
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
  return <main id="arras-page" className="arras-home launch-page">
    <ArrasNavigation links={links} active={path} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}} />
    <header id="arras-content" tabIndex={-1} className="ar-wrap launch-hero">
      <div><p className="launch-kicker">Arras 2.6 &nbsp; / &nbsp; {label}</p><h1>{title}</h1>
        <p>{intro}</p>{path === "iphone-ipad" ? <p><strong>Coming soon.</strong> <a href="/">Get Arras for Mac →</a></p> : <Badge />}</div>
      {visual}
    </header>
    {children}
    <ArrasFooter links={links} />
  </main>;
}
