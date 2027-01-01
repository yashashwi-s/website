import { arrasCanonicalUrl } from "@/data/arras-product";
import { latestRelease } from "@/lib/github-release";

import { guideImage, guidePublishedDate, guides } from "./guides/guide-data";
import { comparisonRevised, comparisons } from "./vs/comparison-data";

import { collagePages } from "./macbook-collage-maker/localized-pages";
import { launchDate, launchPages, launchAssets as shots } from "./launch-data";

const SITE_URL = arrasCanonicalUrl;
// When the homepage, Pro and Reference pages last changed.
const HOME_UPDATED = "2027-01-01";
const COLLAGE_MAKER_UPDATED = "2026-12-31";
const GUIDES_UPDATED = Object.values(guides).reduce(
  (latest, { updated }) => updated && updated > latest ? updated : latest,
  comparisonRevised,
);
const SUPPORT_UPDATED = { faq: launchDate, security: launchDate, support: launchDate };

export default async function sitemap() {
  const release = await latestRelease("Arras");
  const lastModified = new Date(
    Math.max(Date.parse(HOME_UPDATED), Date.parse(release?.publishedAt ?? "1970-01-01"))
  ).toISOString().slice(0, 10);

  const gallery = {
    "iphone-ipad": [shots.phone, shots.tablet, shots.crop, shots.looks, shots.note, shots.standby, shots.slideshow, shots.wide, shots.inbox],
    pro: [shots.event, shots.snow, shots.lab, shots.styles, shots.frame, shots.sync, shots.lights],
    reference: [shots.boards, shots.study, ...["reference-beside-canvas-mac", "design-references-beside-work-mac", "value-study-from-photo-mac", "hex-color-from-photo-mac", "measure-proportions-photo-mac", "grid-over-photo-for-drawing-mac", "gesture-drawing-your-own-photos-mac"].map(name => ({ src: `/puremac/arras/2.6/${name}.webp` }))],
  };
  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [shots.film.poster, shots.devices.src, shots.mac.src, shots.window.src, shots.controls.src, shots.boards.src, shots.inbox.src].map(path => SITE_URL + path),
    },
    ...Object.keys(launchPages).map(path => ({
      url: `${SITE_URL}/${path}`, lastModified: path === "iphone-ipad" ? launchDate : HOME_UPDATED, changeFrequency: "monthly", priority: 0.9,
      images: gallery[path].map(asset => SITE_URL + asset.src),
    })),
    { url: `${SITE_URL}/photo-widget-mac`, lastModified: "2027-01-01", changeFrequency: "monthly", priority: 0.9, images: ["macbook-photo-wall", "photo-widget-sizes", "photo-frames-mac", "folder-slideshow-mac", "photo-widgets-beside-work-mac"].map(name => `${SITE_URL}/puremac/arras/2.6/${name}.webp`) },
    { url: `${SITE_URL}/mac-desktop-customization`, lastModified: launchDate, changeFrequency: "monthly", priority: 0.7, images: ["collages", "appearance", "slideshow-layers"].map(name => `${SITE_URL}/puremac/arras/features/${name}.webp`) },
    ...Object.values(collagePages).map(({ path }) => ({
      url: `${SITE_URL}/${path}`, lastModified: COLLAGE_MAKER_UPDATED, changeFrequency: "monthly", priority: 0.8,
      images: [`${SITE_URL}/puremac/arras/2.6/collage-grid.webp`, `${SITE_URL}/puremac/arras/2.6/collage-prints.webp`],
      alternates: { languages: Object.fromEntries(Object.entries(collagePages).map(([language, page]) => [language, `${SITE_URL}/${page.path}`])) },
    })),
    { url: `${SITE_URL}/guides`, lastModified: GUIDES_UPDATED, changeFrequency: "monthly", priority: 0.7 },
    ...Object.entries(guides).map(([slug, guide]) => ({
      url: `${SITE_URL}/guides/${slug}`,
      lastModified: guide.updated ?? guidePublishedDate,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [guideImage(guide), ...guide.sections.flatMap(section => section.figure ? [section.figure.shot] : [])].map(shot => SITE_URL + shot.src),
    })),
    { url: `${SITE_URL}/changelog`, lastModified: lastModified, changeFrequency: "monthly", priority: 0.6 },
    ...Object.entries(comparisons).map(([slug, item]) => ({
      url: `${SITE_URL}/vs/${slug}`,
      lastModified: comparisonRevised,
      changeFrequency: "monthly",
      priority: 0.7,
      images: [`${SITE_URL}/puremac/arras/features/${item.image}.webp`],
    })),
    ...["faq", "security", "support"].map(path => ({ url: `${SITE_URL}/${path}`, lastModified: SUPPORT_UPDATED[path], changeFrequency: "monthly", priority: 0.7 })),
  ];
}
