import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ArrasNavigation, ArrasFooter } from "./arras-navigation";
import ArrasDesk from "./arras-desk";
import ProShowcase from "./arras-pro";
import { Pricing, SyncPrivacy, Badge } from "./launch";
import { launchAssets } from "./launch-data";
import ReferenceStory, { MobileStory } from "./arras-upcoming";
import { GooglyTour } from "./arras-eyes";
import ArrasDemo, { FeatureClip } from "./arras-demo";
import ArrasStar from "./arras-star";
import ArrasAnswer from "./arras-answer";
import ArrasCommunity from "./arras-community";
import ArrasNextPreview from "./arras-next-preview";
import ArrasMoveOffer from "./arras-move-offer";
import { ArrasDownloadLink } from "./arras-attribution";
import { comparisons } from "./vs/comparison-data";
import { guides } from "./guides/guide-data";
import { arrasFaqs } from "@/lib/arras-faqs.mjs";
import { getArrasStoreFaqs } from "@/lib/arras-support.mjs";
import {
  getArrasInstallation,
  getArrasAppStoreOffer,
  getArrasWebsiteStoreUrl,
  getArrasMoveStoreUrl,
} from "@/lib/arras-installation.mjs";
import "./arras.css";
import "./arras-home.css";
import "./arras-showcase.css";

function DesktopTour({ links }) {
  const tools = [
    { id: "collages", title: "Editable collages", image: "collage", text: "Combine photos, a transparent PNG, GIF or APNG, Live Photos and muted local video. Move a whole collage by its background. Drag a single picture to rearrange it, add a caption, or pull it out of the group. Choose System Glass, White Polaroid, Gallery, Ink or Transparent. Adjust the spacing or place labels in an installed or imported font.", href: `${links.guides}/mac-desktop-collage` },
    { id: "workflows", title: "Slideshows & layers", image: "slides", text: "Use Arras as a digital photo frame app on Mac. Run a Space slideshow from a Photos album or Finder folder. Keep an offline copy, change the order and interval, or advance with a double-click. Dynamic keeps each picture’s size and position. Fixed fills one frame. Choose Behind Icons, On Desktop, Above Widgets or Floating. Pin a PDF page or screenshot above your work and use Reference Tools for crop, notes and source links.", href: `${links.guides}/reference-images-on-mac-desktop` },
    { id: "appearance", title: "Frames & shapes", image: "style", text: "Keep a single photo uncropped at its true aspect ratio. Start with Print or Warm Paper. Choose a circle, squircle or arch. Adjust the mat, tilt, shadow, gradient border, edge fade and opacity. Copy Appearance reuses the look on another photo.", href: `${links.guides}/photo-on-mac-desktop-without-cropping` },
    { id: "setups", title: "Setups & backups", image: "backup", text: "Name a layout, duplicate it or restore your previous desktop after a switch. Recover the last removal even after relaunch. Export an .arras backup to merge or replace a layout on another Mac.", href: "/faq#controls-and-limits" },
    { id: "your-controls", title: "Privacy & controls", image: "privacy", text: "Hide photos during calls or in full screen. Set a global shortcut or use Shortcuts to add photos, change opacity, show or hide a widget and step through a slideshow. The Mac App Store edition collects no data.", href: links.security },
  ];

  return (
    <section className="ar-wrap photo-tour" id="details" aria-labelledby="tour-title">
      <div className="tour-copy">
        <h2 id="tour-title">Photos on <em>your Mac.</em></h2>
        <p>A photo widget for Mac takes the shape of your picture. Drop a portrait or a panorama onto the desktop without cropping it. The compact Mac window brings your photos together. Open Quick Controls from the menu bar to move, resize or hide a frame.</p>
        <div className="tour-tools">
          {[[launchAssets.window, "Compact window"], [launchAssets.controls, "Quick Controls"]].map(([shot, title]) => (
            <details key={title} className="tour-feature" name="arras-tour">
              <summary>{title}<ChevronDown size={19} /></summary>
              {shot === launchAssets.controls ? <>
                <p>Drag a print in the map, pinch to resize and hold Command to bypass snapping. Switch setups or step through a slideshow. Right-click the menu bar icon for the full menu.</p>
                <FeatureClip name="map" label="Move a print in Quick Controls" />
              </> : <p>Find a widget in the list or grid. Search, filter or select several photos to align, distribute and nudge them. Open a print to edit its look, position, photo or double-click action.</p>}
              <a className="tour-shot" href={shot.src} aria-label={`Enlarge ${title} screenshot`}>
                <img {...shot} loading="lazy" />
              </a>
            </details>
          ))}
          <GooglyTour />
          {tools.map(tool => (
            <details className="tour-feature" name="arras-tour" id={tool.id} key={tool.id}>
              <summary>{tool.title}<ChevronDown size={19} /></summary>
              {tool.id === "workflows" && <><span id="slideshows" /><span id="layers" /></>}
              <p>{tool.text}</p>
              <a href={tool.href}>Read the guide <ArrowUpRight size={15} /></a>
              {tool.id === "your-controls" && <a href={launchAssets.setup.src}>View Preferences <ArrowUpRight size={15} /></a>}
              <a className="tour-shot" href={launchAssets[tool.image].src} aria-label={`Enlarge ${tool.title} screenshot`}>
                <img {...launchAssets[tool.image]} loading="lazy" />
              </a>
            </details>
          ))}
        </div>
      </div>
      <figure className="launch-shot">
        <img {...launchAssets.mac} loading="lazy" />
        <figcaption>Photos in their own shape are free · <a href="/pro">Walnut, brass, film and stickers need Pro</a></figcaption>
      </figure>
    </section>
  );
}

function Install({ product, storeUrl, storeOffer, stars, downloads, links }) {
  const installation = getArrasInstallation(product);
  const moveUrl = getArrasMoveStoreUrl(product);
  const version = product.publicRelease.version;
  const source = product.repositoryUrl;
  return (
    <section id="install" className="ar-wrap photo-install">
      <div>
        <img className="install-icon" loading="lazy" src="/puremac/arras/2.6/install-icon.webp" width="98" height="98" alt="" />
        <h2>Get <em>Arras.</em></h2>
        <p>{product.operatingSystem} · {product.publicArchitectures.join(" and ")}<br />iOS 17+ · iPadOS 17+</p>
        {storeOffer && <a className="install-badge" href={storeUrl} aria-label="Get Arras, free on the Mac App Store">
          <img src="/puremac/arras/mac-app-store-badge.svg" width="172" height="56" alt="Download on the App Store" />
        </a>}
        <p className="install-direct">
          <ArrasDownloadLink href={links.download}>Free Mac download (.dmg) ↓</ArrasDownloadLink>
          <span className="ar-fine">Version {version}, signed and notarized. It is the final direct release: it keeps working, and new features come through the App Store.</span>
        </p>
      </div>
      <div className="install-info">
        <h3>Free on the App Store</h3>
        <p>Get Arras on all three devices with the same Apple Account. On Mac, photos, slideshows, collages, saved setups and backups are free. Double-click a new photo to flip it over, or give a pet a pair of eyes that follow your pointer.</p>
        <p>Look for the Free label in Decorations and the photo inspector to see which Pro effects are free this season.</p>
        <a href="#googly-eyes">Try Googly Eyes ↑</a>
        <details><summary>Installation <ChevronDown size={18} /></summary>
          <ol>{installation.steps.map(step => <li key={step.name}>{step.text}</li>)}</ol>
          <a href={links.security}>Security &amp; Privacy →</a>
        </details>
        <details><summary>Moving from the direct download <ChevronDown size={18} /></summary>
          <p>Choose Move to App Store… in the Arras menu to bring your widgets, collages and slideshows with you. Version {version} is the final direct release. It keeps working, with future updates available through the Mac App Store.</p>
          <ArrasMoveOffer className="ar-fine" />
          {moveUrl && <a href={moveUrl}>Move to the Mac App Store edition ↗</a>}
          <p>{installation.verification}</p>
          <a href={`${links.security}#first-launch`}>{installation.helpLabel}</a>
        </details>
        <details><summary>Source code on GitHub <ChevronDown size={18} /></summary>
          <p>Arras is open source under the {product.license.spdx} License.</p>
          <ArrasStar repository={source} stars={stars} />
          <p><a href={`${source}/releases`} referrerPolicy="origin">Release notes and earlier downloads ↗</a></p>
          {downloads?.total > 0 && <p className="ar-fine">{new Intl.NumberFormat("en-US").format(downloads.total)}{downloads.isLowerBound ? "+" : ""} GitHub asset downloads, including repeat downloads.</p>}
        </details>
      </div>
    </section>
  );
}

export default function ArrasClient({ downloads, stars, links, product }) {
  const storeOffer = getArrasAppStoreOffer(product);
  const storeUrl = getArrasWebsiteStoreUrl(product);
  const answers = [
    ...arrasFaqs.filter(({ id }) => ["exact-photo", "free-open-source", "collages"].includes(id)),
    ...getArrasStoreFaqs(product).filter(({ id }) => ["mobile-widgets", "reference-boards", "direct-edition"].includes(id)),
  ];
  return (
    <main id="arras-page" className="arras-home">
      <ArrasNavigation links={links} />
      <header id="arras-content" tabIndex={-1} className="film-hero">
        <div className="film-copy">
          <p className="launch-kicker">Arras 2.6 &nbsp; / &nbsp; Photo widgets</p>
          <h1>Your photos.<br /><em>Your Mac.</em></h1>
          <p>Photo widgets that frame each picture uncropped on your desktop. Now on <a href="/iphone-ipad">iPhone and iPad</a>, too.</p>
          <Badge product={product} />
          <small>Free on the App Store · <a href="/pro">Optional Pro features</a> · <ArrasDownloadLink href={links.download}>Free Mac download</ArrasDownloadLink></small>
        </div>
        <ArrasDemo />
      </header>
      <MobileStory />
      <DesktopTour links={links} />
      <ArrasDesk />
      {storeOffer?.pro && <ProShowcase pro={storeOffer.pro} storeUrl={storeUrl} version={product.publicRelease.version} />}
      <ReferenceStory />
      <SyncPrivacy />
      <Pricing product={product} />
      <ArrasCommunity />
      <section className="ar-wrap photo-questions" id="how-to-use">
        <div id="controls-and-limits">
          <h2 id="faq-heading">Good to <em>know.</em></h2>
          <a href={links.faqs}>All questions →</a>
          <a href={links.support}>Get support →</a>
          <a id="security-and-privacy" href={links.security}>Security &amp; Privacy →</a>
        </div>
        <div>
          {answers.map(faq => <ArrasAnswer key={faq.id} {...faq} id={`quick-${faq.id}`} />)}
          <details><summary>Mac photo widget guides <ChevronDown size={18} /></summary>
            <a href={links.guide}>Desktop setup guide →</a>
            {Object.entries(guides).map(([slug, guide]) => <a key={slug} href={`${links.guides}/${slug}`}>{guide.title} →</a>)}
          </details>
          <details><summary>Compare Mac photo widgets <ChevronDown size={18} /></summary>
            {Object.entries(comparisons).map(([slug, comparison]) => <a key={slug} href={`${links.home}vs/${slug}`}>Arras vs {comparison.name} →</a>)}
          </details>
        </div>
      </section>
      <Install {...{ product, storeUrl, storeOffer, stars, downloads, links }} />
      <ArrasNextPreview storeOffer={storeOffer} storeUrl={storeUrl} />
      <ArrasFooter links={links} />
    </main>
  );
}
