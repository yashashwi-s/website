export const revalidate = 3600;
import ArrasTelemetryDetails from "../telemetry-details";
import { ArrasGoogleAnalyticsPreferences } from "../google-analytics";
import { personal } from "@/data/personal";
import { getArrasProduct } from "@/lib/arras-product";
import { getArrasInstallation } from "@/lib/arras-installation.mjs";
import { getArrasLinks } from "../arras-links";
import SupportPage, { supportMetadata } from "../support-page";
import { ARRAS_SUPPORT_EMAIL } from "@/lib/arras-support.mjs";

const supportEmail = ARRAS_SUPPORT_EMAIL;

export const metadata = supportMetadata("security", "Arras Security, Privacy & macOS Notarization | Open Source", "Learn what Arras stores on your Mac, how optional iCloud sync works and what the final direct download sends during migration.");

export default async function SecurityPage() {
  const [links, product] = await Promise.all([getArrasLinks(), getArrasProduct()]);
  const source = product.repositoryUrl;
  const securityPolicy = product.documentation.securityPolicyUrl;
  const repoPath = new URL(source).pathname.slice(1);
  const releaseApi = `https://api.github.com/repos/${repoPath}/releases/latest`;
  const freeItemsUrl = `https://raw.githubusercontent.com/${repoPath}/main/free-items.json`;
  const installation = getArrasInstallation(product);
  return (
    <SupportPage links={links} active="security" label="Security & privacy" title={<>Your photos. <br /><em>Your choice.</em></>} intro="Open source. Photos stored locally. No account or advertising. The Mac App Store edition is sandboxed and collects no data."
      sections={[["at-a-glance", "At a glance"], ["first-launch", "First launch on macOS"], ["permissions", "Permissions"], ["local-data", "Your photos"], ["connections", "Connections & updates"], ["telemetry", "App statistics"], ["capture-privacy", "Screen sharing"], ["download-trust", "For technical users"], ["website", "This website"], ["contact", "Contact & privacy requests"]]}>
      <section id="at-a-glance">
        <h2>Local by default.</h2>
        <p>Arras is free, <a referrerPolicy="origin" href={product.license.url}>MIT-licensed open-source software</a>, and its <a referrerPolicy="origin" href={source}>source is public</a>. New builds come from the Mac App Store as {product.appStore?.listingName ?? "Arras"}. Apple signs, sandboxes and updates that edition; it keeps its own library and its App Store privacy label is Data Not Collected.</p>
        <p>The final direct download ({product.publicRelease.version}) and earlier releases stay on the <a referrerPolicy="origin" href={`${source}/releases`}>official yashashwi-s/Arras GitHub Releases</a> page, marked as replaced by the Mac App Store edition. The direct download receives no further updates and keeps working.</p>
        <p>Arras does not upload photos to its own servers. Googly Eyes face and pet detection, Film Lab, Frame Materials, Hanging Frames and Desktop Decorations run on your Mac. The app has no account and embeds no advertising or third-party crash-reporting SDK. Normal photo widgets need neither Full Disk Access nor Accessibility permission.</p>
      </section>
      <section id="first-launch">
        <h2>The first launch on macOS</h2>
        <p><strong>Arras from the Mac App Store:</strong> click Get on the listing, then open Arras from Applications. Its controls appear in your menu bar, and Apple manages updates. The DMG steps below apply only to the final direct download.</p>
        <p>{installation.verification}</p>
        <ol className="ar-steps">
          <li>Download the DMG from the <a referrerPolicy="origin" href={product.publicRelease.sourceUrl}>official GitHub Release</a>.</li>
          <li>Open the DMG, drag Arras into Applications, and try opening Arras.</li>
          <li>{installation.approval}</li>
        </ol>
        <p className="ar-fine">Its controls appear in your menu bar. <a href="https://support.apple.com/en-us/102445">Apple’s first-launch instructions ↗</a></p>
      </section>
      <section id="permissions">
        <h2>You choose what to share</h2>
        <p>Import pictures from Finder, drag and drop, the clipboard or the Photos picker. Individual selection passes Arras the pictures you choose. Linking a Photos collection requests Photos library access so the album can refresh. A linked Finder folder uses access to the folder you choose. Full Disk Access is not required.</p>
        <p>The optional Capture Screen Region command uses macOS’s interactive screenshot tool in the direct download and ScreenCaptureKit in the sandboxed edition. Only your selected region is captured after the selection controls close; Screen Recording approval relates to that feature. Ordinary photo widgets do not need Screen Recording or Accessibility permission. Arras does not continuously capture your screen.</p>
        <p>Googly Eyes uses Apple Vision on your Mac to find faces of people and pets in the photos you turn it on for. Face detection runs entirely on your Mac.</p>
        <p>Launch at Login is optional in both editions. The direct download also offers optional update notifications. These controls are in Preferences.</p>
      </section>
      <section id="local-data">
        <h2>Your device and private iCloud storage</h2>
        <p>Arras stores the library on each device. Optional iCloud Sync is off by default. If you turn it on, Apple stores your synced photos, looks, names, notes and crops in your own private CloudKit database (<code>iCloud.com.yashashwi.arras</code>), which counts against your iCloud storage and cannot be read by the developer. Use the same Apple Account on all your devices. On Mac, choose Add → From iPhone &amp; iPad… to manage incoming photos. Arras for iPhone and iPad is coming soon and will follow the same rules.</p>
        <p>Separately, to carry an earlier paid Mac purchase over to iPhone and iPad, the Mac App Store edition can save a single <code>Entitlement</code> record (a timestamp and the word “Mac”, with no library data) in your private CloudKit database (<code>iCloud.com.yashashwi.arras</code>) once Apple’s signed <code>AppTransaction</code> verifies the purchase, and the iPhone and iPad app, coming soon, will check for that record at most once a day until found or on Restore Purchases — even while iCloud Sync is off. App Store purchase checks go directly to Apple.</p>
        <p>The direct download stores photo copies and layouts in <code>~/Library/Application Support/PhotoWidget/</code>. TestFlight and App Store copies store them inside their own app container. Arras does not upload photos to its own servers. macOS may download a selected iCloud photo so you can import it.</p>
        <p>Moving from the direct download starts with Move to App Store…, which hands the library folder to the App Store edition. Review the counts and choose Bring them over. Arras lists missing or damaged items and leaves the previous library intact. Removing the old app or its library always asks first.</p>
        <p>Saved Setups and removal recovery keep arrangements on this Mac. Exported <code>.arras</code> backups include your stored pictures and layout. Keep your original photos separately: imported copies may be downsampled or re-encoded. You choose where to save or share a backup.</p>
      </section>
      <section id="connections">
        <h2>Updates follow your edition</h2>
        <p>Your photos and layouts work offline. In the App Store edition, updates, in-app purchases and restores, and the check for an earlier paid purchase go directly to Apple. The direct download connects to GitHub to check for new releases and download updates; your pictures and layout are not part of those requests. Preferences on Mac can also read the public GitHub star count, cached for an hour without cookies, credentials or an installation ID. Opening a project or announcement link visits that destination in your browser.</p>
        <p>To show which Pro items are free for a limited season on Mac, the App Store edition reads the public list at <code>{freeItemsUrl}</code> at launch, every six hours and after wake using an ephemeral session (no cookies, credentials, disk cache, redirects or installation ID, capped at 32 KiB). Failures fall back to the last cached copy or the list bundled with the app.</p>
        <p>In signed App Store builds, turning on opt-in iCloud Sync connects directly to Apple’s CloudKit service for your private <code>iCloud.com.yashashwi.arras</code> database. As noted above, recognizing a prior paid Mac purchase across devices uses one private CloudKit <code>Entitlement</code> record in that same container even when iCloud Sync is off. Arras runs no server of its own for sync or entitlements.</p>
        <p>TestFlight manages beta updates, and the App Store manages updates for Store installs. The sandboxed app does not download or install its own executable updates.</p>
        <p>In the direct download, automatic installation is on by default, with daily checks. Turn it off to review updates before installation, or choose Never to stop scheduled checks while keeping Check Now available. Both installation modes follow the frequency selected in Settings.</p>
      </section>
      <section id="telemetry">
        <h2>App statistics depend on your edition</h2>
        <p>The sandboxed TestFlight and App Store edition does not collect or send Arras usage statistics; its App Store privacy label is Data Not Collected. Apple separately manages TestFlight feedback and distribution diagnostics.</p>
        <p>Arras {product.publicRelease.version} removed weekly configuration and usage reports. The final direct download sends anonymous migration counts to tryarras.tech: one the first time you choose Move to App Store (from the farewell sheet, the banner or the menu), and one when the App Store edition finishes importing your widgets. Each contains only the event, where it came from and the app version. There is no installation identifier, photo, file name or personal data, so events can’t be linked to a person or to each other.</p>
        <p>The website adds each event to daily counts, kept for 400 days, and to running totals with no expiry. Counts are stored with our hosting providers (Vercel and a managed Redis database). Request addresses are not stored with them; an ephemeral two-minute keyed hash bounds per-source rate limits.</p>
        <p>Older 2.5 direct downloads used a different reporting system. <a href={links.privacyDetails}>Read the identifiers, exact data and retention details →</a></p>
        <ArrasTelemetryDetails installation={installation} links={links} />
      </section>
      <section id="capture-privacy">
        <h2>When you share your screen</h2>
        <p>Capture exclusion makes a compatibility request. Modern recording and sharing apps may still capture visible widgets. <a href="https://developer.apple.com/documentation/appkit/nswindow/sharingtype-swift.enum/none">Apple describes the underlying setting as legacy.</a> Hide widgets before starting a share if they must stay private, and check your sharing preview.</p>
        <p>AirPlay and HDMI mirroring are not covered. Optional hiding checks for known conferencing or recording apps; browser meetings are not detected.</p>
      </section>
      <section id="download-trust">
        <h2>For technical users</h2>
        <details>
          <summary>Direct-download signing, storage, and update validation</summary>
          <p>{installation.signingSummary}{product.publicRelease.signing === "ad-hoc" && " It has no Developer ID certificate."} The direct download uses the hardened runtime and is not sandboxed; it runs with your account’s normal access, subject to macOS privacy controls. This allows the in-place updater to replace the app bundle.</p>
          <p>The updater validates HTTPS, the release version, minimum macOS version, SHA-256, the extracted app’s Developer ID signature and team, its bundle identifier, and its advertised version before installing. The update feed and checksums are published through the same GitHub infrastructure as the release files. {product.publicRelease.version} is the final direct release, so no newer direct build will be offered.</p>
          <p>It removes quarantine from the validated replacement and keeps the previous app until the new version reports a successful startup, allowing rollback if replacement or startup fails. <a referrerPolicy="origin" href={securityPolicy}>Read the security policy ↗</a></p>
        </details>
        <details>
          <summary>Check a download’s checksum</summary>
          <p>Open <a href={releaseApi}>GitHub’s release metadata ↗</a>, find your filename under <code>assets</code>, and compare its <code>digest</code> value with your file’s SHA-256. Check that <code>tag_name</code> matches your downloaded version. The DMG and ZIP have different digests.</p>
          <p>On your Mac, <code>shasum -a 256 ~/Downloads/Arras.dmg</code> prints the DMG’s hash. Compare it with the characters after <code>sha256:</code> in that asset’s digest. A match confirms your download has the same bytes as the published GitHub asset.</p>
        </details>
        <details>
          <summary>Direct-download network endpoints and update timing</summary>
          <p>The feed comes from <code>raw.githubusercontent.com</code>. ZIPs start at <code>github.com</code> and may redirect to GitHub’s release-asset CDN. Requests include normal connection information such as your IP address. The ZIP URL includes <code>source=arras-updater</code>, the target release version, and a fresh request UUID for each attempt. This is a request identifier, not a persistent device identifier; no photos, layouts, filenames, accounts, or hardware identifiers are sent.</p>
          <p>After wake or activation, Arras checks whether an update is due. Failed automatic checks have a 15-minute retry floor. Last checked records a successful check. Settings keeps the displayed elapsed time up to date while open. <a href={product.documentation.featureContractUrl} referrerPolicy="origin">Current shipped behavior ↗</a></p>
        </details>
      </section>
      <section id="website">
        <h2>This website</h2>
        <p>The website uses Vercel Analytics and Speed Insights for visits and performance. Those website measurements are separate from the app; no analytics SDK is embedded in Arras.</p>
        <p>On tryarras.tech, DataFast measures page views and traffic sources without visitor cookies. It uses browser and connection information to generate a visitor identifier that changes daily. It may use storage for the current browser session. <a href="https://datafa.st/docs/gdpr-cookieless-tracking">How DataFast measures visits</a>.</p>
        <div id="google-analytics">
          <h3>Google Analytics preferences</h3>
          <p>If you allow Google Analytics, this site uses analytics cookies and sends browsing activity to Google to measure traffic. Advertising features are disabled. Use these controls to change your choice. <a href="https://policies.google.com/technologies/partner-sites">How Google uses this data</a>.</p>
          <ArrasGoogleAnalyticsPreferences />
        </div>
        <p>Legacy direct download links pass through this site before redirecting to GitHub. They record a short source label or referring hostname and a coarse browser category in Vercel Runtime Logs. The first source is kept in this browser tab’s session storage; no cookie or visitor identifier is added. The custom event excludes full referring URLs, IP addresses and raw user-agent strings. Hosting providers still receive normal connection information. Logs follow the hosting provider’s retention limits.</p>
        <p>Daily Arras page and download-request totals also retain short referring-host and UTM campaign labels for up to 90 days. No IP address, full referring URL, cookie, visitor identifier or raw user-agent string is added to these counters. An event allowance bounds stored requests; a service failure can leave gaps. Historical Vercel reports cover the shared portfolio project, and its paid UTM export is not enabled.</p>
        <p>These are download requests, not unique people, completed transfers or installations. Known automated crawler requests, HEAD requests and prefetch requests are excluded. The GitHub star count is fetched by the server and cached for up to an hour; opening GitHub sends only this site’s origin as the referrer. No app installation identifier is joined to these website measurements.</p>
      </section>
      <section id="contact">
        <h2>Contact &amp; privacy requests</h2>
        <p>Arras is made and maintained by <a href="https://yashashwi.me">{personal.name}</a>. For support, privacy questions or a request to access or delete retained app statistics, email <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.</p>
        <p>Do not send photos or library backups. To locate installation-linked reports, we may need the random installation identifier described above. Our first-party website counters have no visitor identifier and cannot be looked up by a visitor’s name.</p>
      </section>
      <p className="ar-document-end">Report a vulnerability using <a referrerPolicy="origin" href={securityPolicy}>the private reporting instructions</a>. Need help getting started? <a href={links.faqs}>Read the FAQs →</a></p>
    </SupportPage>
  );
}
