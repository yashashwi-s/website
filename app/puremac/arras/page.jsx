import { purchaseOptions } from "./launch";
import { launchAssets } from "./launch-data";
import ArrasClient from "./arras-client";
import {
  arrasCanonicalUrl,
  arrasProduct,
  summarizeArrasProduct,
} from "@/data/arras-product";
import { getArrasProduct } from "@/lib/arras-product";
import { getArrasLinks } from "./arras-links";
import { latestRelease, totalDownloads, repositoryStars } from "@/lib/github-release";
import { getArrasInstallation, getArrasAppStoreOffer } from "@/lib/arras-installation.mjs";
import { ARRAS_SUPPORT_EMAIL } from "@/lib/arras-support.mjs";

const SITE_URL = arrasCanonicalUrl;
const ARRAS_URL = SITE_URL;
const OFFICIAL_DMG_URL = `${arrasProduct.repositoryUrl}/releases/latest/download/Arras.dmg`;
const CONTENT_UPDATED_AT = "2026-12-12";
const TITLE = "Arras | Framed Photo Widgets for Mac, iPhone & iPad";
const DESCRIPTION =
  "Frame photos on your Mac desktop, iPhone Home Screen or iPad. Make collages, add a StandBy widget and float reference boards. Free on the App Store.";
const OG_IMAGE = "/puremac/arras/2.6/launch-social.jpg";

export const revalidate = 3600;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  other: {
    "apple-itunes-app": "app-id=6824271927",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: ARRAS_URL,
    siteName: arrasProduct.name,
    locale: "en_US",
    type: "website",
    videos: [{ url: SITE_URL + launchAssets.film.src, type: "video/mp4", width: 1440, height: 810 }],
    images: [{ url: `${SITE_URL}${OG_IMAGE}`, width: 1200, height: 630, alt: "Arras framed photos for Mac, iPhone and iPad" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: `${SITE_URL}${OG_IMAGE}`, alt: "Arras framed photos for Mac, iPhone and iPad" }],
  },
};

function ArrasJsonLd({ release, downloads, dateModified, product }) {
  const summary = summarizeArrasProduct(product);
  const installation = getArrasInstallation(product);
  const storeOffer = getArrasAppStoreOffer(product);
  const downloadUrl = storeOffer?.url ?? OFFICIAL_DMG_URL;
  const pro = storeOffer?.pro;
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${ARRAS_URL}#page`,
      url: ARRAS_URL,
      name: TITLE,
      description: DESCRIPTION,
      dateModified,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      video: { "@id": `${ARRAS_URL}#launch-film` },
      mainEntity: { "@id": `${ARRAS_URL}#software` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: product.name,
      publisher: { "@id": "https://yashashwi.me/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://yashashwi.me/#person",
      name: product.publisher.name,
      url: product.publisher.url,
      sameAs: [
        "https://github.com/yashashwi-s",
        "https://apps.apple.com/us/developer/yashashwi-singhania/id6822623830",
      ],
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: ARRAS_SUPPORT_EMAIL, url: `${ARRAS_URL}/support` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${ARRAS_URL}#software`,
      name: product.name,
      // "Arras Widgets" was the Mac App Store listing name before 2.6.0.
      alternateName: [...product.historicalNames, ...(storeOffer ? ["Arras Widgets", product.appStore.listingName] : [])],
      identifier: {
        "@type": "PropertyValue",
        propertyID: "macOS bundle identifier",
        value: product.appStore?.bundleIdentifier ?? product.bundleIdentifier,
      },
      sameAs: [product.repositoryUrl, ...(storeOffer ? [storeOffer.url] : [])],
      softwareHelp: { "@type": "CreativeWork", url: `${ARRAS_URL}/support`, name: "Arras support" },
      description: DESCRIPTION,
      url: ARRAS_URL,
      downloadUrl,
      softwareVersion: product.publicRelease.version,
      releaseNotes: `${product.repositoryUrl}/releases`,
      dateModified,
      applicationCategory: "MultimediaApplication",
      applicationSubCategory: "Photo widgets",
      processorRequirements: "Mac: " + summary.publicArchitectures.join(" or "),
      operatingSystem: [summary.operatingSystem, "iOS 17 or later", "iPadOS 17 or later"],
      isAccessibleForFree: true,
      license: product.license.url,
      screenshot: [
        ...[launchAssets.collage, launchAssets.slides, launchAssets.style, launchAssets.study, launchAssets.phone, launchAssets.tablet, launchAssets.mac, launchAssets.inbox].map(asset => SITE_URL + asset.src),
      ],
      image: `${SITE_URL}/puremac/arras-icon.png`,
      author: { "@id": "https://yashashwi.me/#person" },
      publisher: { "@id": "https://yashashwi.me/#person" },
      offers: storeOffer ? [{
        "@type": "Offer",
        name: `${storeOffer.listingName} on the App Store`,
        price: storeOffer.free ? "0" : product.appStore.price.amount,
        priceCurrency: product.appStore.price.currency,
        availability: "https://schema.org/InStock",
        url: storeOffer.url,
      }, ...(pro ? purchaseOptions(product).map(item => ({
        "@type": "Offer",
        name: item.name,
        description: "One-time in-app purchase. " + item.description,
        price: item.price,
        ...(item.price !== item.priceAfterLaunchUSD && { priceValidUntil: "2027-01-04" }),
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: storeOffer.url,
      })) : [])] : [{
        "@type": "Offer",
        name: "Free direct download",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${ARRAS_URL}/#install`,
      }],
      featureList: [
        "Uncropped desktop photos at their true aspect ratio",
        "Single photo widgets without creating Apple Photos albums",
        "Editable collages with independent member movement and resizing, captions and labels",
        "Polaroid and Gallery looks with custom mats, borders, shapes and shadows",
        "Copy Appearance without replacing photo content or placement",
        "Transparent PNG, animated GIF/APNG, Live Photo and muted local video widgets",
        "Linked Photos albums and Finder folders with managed local snapshots",
        "Multi-photo Space slideshows with timed or on-click rotation",
        "Behind Icons, On Desktop, Above Widgets and Floating depth levels",
        "Reference Tools for non-destructive crop, rotation, flips, grayscale, notes and source links",
        "Saved desktop setups, arrangement undo/redo and removal recovery",
        "Explicit .arras layout backups with stored media",
        "Free Googly Eyes for people and pets, with on-device face detection",
        "Optional Arras Pro: Desktop Decorations, Film Lab, Hanging Frames, Frame Materials and Googly Eyes styles",
        "Home Screen, Lock Screen and StandBy photo widgets",
        "Pro iCloud sync of photos, names, notes, looks and crops (Pro with Reference on iPad)",
        "Pro with Reference adds Mac boards, .pur image import and Study Window, plus value studies, color picking, unit measurements, advanced grids and drawing classes on Mac and iPad",
        "No Arras account or tracking"
      ],
      ...(downloads?.total > 0
        ? {
            interactionStatistic: {
              "@type": "InteractionCounter",
              interactionType: "https://schema.org/DownloadAction",
              userInteractionCount: downloads.total,
            },
          }
        : {}),
    },
    {
      "@type": "VideoObject",
      "@id": `${ARRAS_URL}#launch-film`,
      name: "Arras 2.6 for Mac, iPhone and iPad",
      description: "Biscuit follows the cursor with Googly Eyes. See Mac Quick Controls, Pro stickers, snow and film stocks, an iPhone widget flip and iPad Pro with Reference.",
      transcript: launchAssets.film.transcript,
      creditText: "Music — Big Rock by Kevin MacLeod (incompetech.com), edited under CC BY 4.0.",
      thumbnailUrl: [SITE_URL + launchAssets.film.poster],
      contentUrl: SITE_URL + launchAssets.film.src,
      uploadDate: launchAssets.film.uploadDate,
      duration: launchAssets.film.duration,
      publisher: { "@id": "https://yashashwi.me/#person" },
    },
    {
      "@type": "HowTo",
      "@id": `${ARRAS_URL}#install-howto`,
      name: storeOffer ? "How to install Arras from the Mac App Store" : "How to install Arras from the official GitHub release",
      description: storeOffer
        ? "Get Arras free from the Mac App Store, open it from Applications, and bring widgets over from the direct download with Move to App Store."
        : "Download the free Arras DMG from its official GitHub release, move it to Applications, and confirm the first launch in macOS.",
      supply: [{ "@type": "HowToSupply", name: `${summary.publicArchitectures.join(" and ")} Mac running ${summary.operatingSystem}` }],
      step: installation.steps.map((step, index) => ({
        "@type": "HowToStep", position: index + 1, ...step, url: `${ARRAS_URL}#install`,
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

export default async function ArrasPage() {
  // Renamed from Tableau in v2.3.1. GitHub redirects the old API path, but
  // asking for the current name keeps this working if that ever stops.
  const [release, downloads, stars, links, product] = await Promise.all([
    latestRelease("Arras"),
    totalDownloads("Arras"),
    repositoryStars("Arras"),
    getArrasLinks(),
    getArrasProduct(),
  ]);
  const dateModified = new Date(
    Math.max(Date.parse(CONTENT_UPDATED_AT), Date.parse(release?.publishedAt ?? "1970-01-01"))
  ).toISOString().slice(0, 10);

  return (
    <>
      <link rel="preload" as="image" media="(max-width: 600px)" fetchPriority="high"
        type="image/avif" imageSrcSet={launchAssets.film.vertical.srcSet.replaceAll(".webp", ".avif")} imageSizes={launchAssets.film.vertical.sizes} />
      <link rel="preload" as="image" media="(width > 600px)" fetchPriority="high"
        type="image/avif" imageSrcSet={launchAssets.film.landscape.srcSet.replaceAll(".webp", ".avif")} imageSizes={launchAssets.film.landscape.sizes} />
      <ArrasJsonLd release={release} downloads={downloads} dateModified={dateModified} product={product} />
      <ArrasClient
        downloads={downloads}
        stars={stars}
        links={links}
        product={{ ...product, ...summarizeArrasProduct(product) }}
      />
    </>
  );
}
