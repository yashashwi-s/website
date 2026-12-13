export const revalidate = 3600;
import { getArrasProduct } from "@/lib/arras-product";
import { getArrasStoreFaqs, ARRAS_SUPPORT_EMAIL } from "@/lib/arras-support.mjs";
import { FaqJsonLd } from "../../faq-section";
import { getArrasLinks } from "../arras-links";
import SupportPage, { supportMetadata } from "../support-page";
import ArrasContact from "../arras-contact";
import ArrasAnswer from "../arras-answer";

export const metadata = supportMetadata(
  "support",
  "Arras Support — Setup, Arras Pro & Moving Your Library",
  "Get help with Arras on Mac, iPhone and iPad. Contact the developer, adjust widgets, move your library or restore a Pro purchase.",
);

export default async function ArrasSupportPage() {
  const [links, product] = await Promise.all([getArrasLinks(), getArrasProduct()]);
  const storeFaqs = getArrasStoreFaqs(product);
  return (
    <>
      <FaqJsonLd faqs={storeFaqs} />
      <SupportPage
        links={links}
        active="support"
        pageType="ContactPage"
        label="Arras support"
        title={<>Your widgets. <br /><em>Back on track.</em></>}
        intro="Help for Mac, iPhone and iPad, Arras Pro and the final direct download. A few useful fixes, and a direct line to the developer."
        headerAside={<ArrasContact links={links} />}
        sections={[["contact", "Contact the developer"], ["first-launch", "Find Arras & add a photo"], ["photos", "Photos & permissions"], ["app-store", "App Store, Pro & your library"], ["updates", "Updates & purchases"]]}
      >
        <section id="first-launch">
          <h2>Opened Arras, but don’t see a window?</h2>
          <p>Arras lives in your Mac’s menu bar. Click its icon for Quick Controls or right-click for the full menu. Closing Settings leaves your desktop widgets running. You can reopen Settings from the menu or with Command-comma.</p>
          <p>For a first widget, choose Add → Add Photos or Videos. To explore without choosing personal photos, choose Add → Try an Example and edit the bundled scene.</p>
          <p><a href={`${links.faqs}#how-to-use`}>Your first photo, step by step →</a></p>
        </section>
        <section id="photos">
          <h2>A photo or album isn’t showing?</h2>
          <p>Start with a local picture through Add → Add Photos or Videos. Photos albums require Photos access; review it in System Settings → Privacy &amp; Security → Photos. Downloading an iCloud-only photo also needs a connection.</p>
          <p>Ordinary photo widgets do not need Screen Recording, Full Disk Access or Accessibility permission. Screen Recording is only needed for the optional screen-region capture command.</p>
          <p>Linked albums and folders keep managed local snapshots. Check that the source collection still contains your images. <a href={`${links.faqs}#photo-workflows`}>Collections, slideshows &amp; collage help →</a></p>
        </section>
        <section id="app-store">
          <h2>App Store, Arras Pro &amp; your library</h2>
          {storeFaqs.map(faq => <ArrasAnswer key={faq.id} {...faq} />)}
        </section>
        <section id="updates">
          <h2>Updates, downloads &amp; purchases</h2>
          <p><strong>Mac App Store edition.</strong> Arras is free. Apple manages downloads and app updates; open the App Store on your Mac to check for updates. Arras Pro is an optional one-time in-app purchase handled by Apple. Preview Pro effects on your own photos before you buy. To restore Arras Pro on another Mac, sign in with the Apple Account that bought it. Local prices may vary. Family Sharing is supported for up to six family members when enabled.</p>
          <p>If you bought Arras on the Mac App Store before it was free, Arras recognizes your original purchase and unlocks Pro with Reference for life automatically.</p>
          <p><strong>Paid before, but iPhone or iPad still shows a paywall?</strong> Open Arras on the Mac where you bought it first, signed in with the same Apple Account. Once it has recognized your purchase, it leaves a small marker in your private iCloud that the iPhone and iPad app reads. Make sure both devices use the same iCloud account, then choose Restore Purchases in Settings (the gear in Library) on iPhone or iPad. If it still doesn’t unlock, email us with the approximate purchase date.</p>
          <p><a href="https://support.apple.com/guide/mac-help/share-purchases-family-sharing-group-mchlc2b37692/mac">Set up Family Sharing ↗</a> · <a href="https://support.apple.com/en-us/118223">Request an eligible purchase refund from Apple ↗</a></p>
          <p><a href="https://support.apple.com/en-us/102417">Apple’s redownload instructions ↗</a> · <a href="https://support.apple.com/billing">Apple purchase and billing support ↗</a></p>
          <p><strong>Final direct download.</strong> Version {product.publicRelease.version} is the last direct-download release. It receives no further updates and keeps working; choose Move to App Store… in its menu bar to switch. <a href={`${links.home}#install`}>Installation and moving your library →</a></p>
          <p>For an app problem, email <a href={`mailto:${ARRAS_SUPPORT_EMAIL}`}>{ARRAS_SUPPORT_EMAIL}</a>. For a privacy request, see <a href={`${links.security}#contact`}>Security &amp; Privacy</a>. Report a security issue through the <a href={product.documentation.securityPolicyUrl} referrerPolicy="origin">private reporting instructions ↗</a>.</p>
        </section>
      </SupportPage>
    </>
  );
}
