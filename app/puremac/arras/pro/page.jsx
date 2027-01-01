import { arrasProduct } from "@/data/arras-product";
import { getArrasAppStoreOffer, getArrasWebsiteStoreUrl } from "@/lib/arras-installation.mjs";
import { LaunchPage, launchMetadata, Pricing, TierTable } from "../launch";
import { launchAssets } from "../launch-data";
import { FeatureClip } from "../arras-demo";
import HeroImage from "../hero-image";
import ProShowcase from "../arras-pro";

export const revalidate = 3600;
export const metadata = launchMetadata("pro");
export default function ProPage() {
  const offer = getArrasAppStoreOffer(arrasProduct);
  return <LaunchPage path="pro" title={<>Arras Pro. <em>Make it yours.</em></>}
    intro="Pin a print to your desktop with washi tape. Watch snow settle on its frame. Buy once, with no subscription. Draw or design? Pro with Reference adds boards and study tools."
    visual={<HeroImage shot={launchAssets.event} className="launch-visual" fetchPriority="high" />}>
    <Pricing full />
    <TierTable />
    {offer?.pro && <ProShowcase pro={offer.pro} version={arrasProduct.publicRelease.version} storeUrl={getArrasWebsiteStoreUrl(arrasProduct)} />}
    <section className="ar-wrap launch-pair">
      <article>
        <p className="launch-kicker">Arras Pro · Mac</p>
        <h2>Pick a <em>film stock.</em></h2>
        <p>Make a pair of half-frame prints, or add a handwritten caption to a favorite. Choose when to develop it, from right now to tomorrow morning.</p>
        <FeatureClip name="film" label="Compare materials and film stocks" />
        <img className="launch-visual" {...launchAssets.lab} loading="lazy" />
      </article>
      <article>
        <p className="launch-kicker">Arras Pro · Mac</p>
        <h2>Free <em>this season.</em></h2>
        <p>Look for the Free label in Decorations and the photo inspector. Winter picks include Walnut, Gallery white, Classic Instant, washi tape and Snow. Snow is free through January 7, 2027. When an offer ends, the effect comes off until you unlock Pro. Your picture stays.</p>
        <a href="/guides/snow-on-mac-desktop">Make it snow on your desktop →</a>
        <FeatureClip name="snow-motion" label="Shake snow off a frame" />
        <img className="launch-visual" {...launchAssets.snow} loading="lazy" />
      </article>
    </section>
    <section className="ar-wrap launch-pair">
      <article>
        <p className="launch-kicker">Coming soon · iPad</p>
        <h2>A frame <em>of its own.</em></h2>
        <p>Arras Pro will cover your iPad too. Give a print a walnut border, or set up a full-screen slideshow. Pro with Reference will add a tab where you can sample a color, measure in units or run a full-screen drawing class.</p>
        <a href="/reference">See Reference on Mac →</a>
      </article>
      <div className="shot-row">
        <img {...launchAssets.styles} loading="lazy" />
        <img {...launchAssets.frame} loading="lazy" />
      </div>
    </section>
    <section className="ar-wrap launch-pair">
      <div className="sync-shots">
        <img {...launchAssets.lights} loading="lazy" />
        <img {...launchAssets.sync} loading="lazy" />
      </div>
      <article>
        <h2>Already <em>own Arras?</em></h2>
        <p>Check Settings → Arras Pro to see your purchases. On another Mac, sign in with the same Apple Account.</p>
        <p>If you paid for the Mac app, everything is already unlocked. Your purchase will carry over when Arras comes to iPhone and iPad.</p>
        <p>Shared Frames are coming later and will be included in Pro.</p>
        <a href="/support#updates">Get purchase and restore help →</a>
      </article>
    </section>
  </LaunchPage>;
}
