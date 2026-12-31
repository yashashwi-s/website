import { guides } from "../app/puremac/arras/guides/guide-data.js";
import { comparisons } from "../app/puremac/arras/vs/comparison-data.js";
import { collagePages } from "../app/puremac/arras/macbook-collage-maker/localized-pages.js";
import { launchPages } from "../app/puremac/arras/launch-data.js";

// Public ownership token: its security comes from serving it on our own hosts.
export const indexNowKey = "7515130a027efb4813a91ff4482c0886";
const portfolioUrl = "https://yashashwi.me/";
const catalogUrl = "https://puremac.yashashwi.me/";
const fadeoUrl = "https://puremac.yashashwi.me/fadeo";
export const arrasUrls = ["https://tryarras.tech/", "https://tryarras.tech/faq", "https://tryarras.tech/security", "https://tryarras.tech/support", "https://tryarras.tech/photo-widget-mac", "https://tryarras.tech/mac-desktop-customization", ...["guides", "changelog", ...Object.keys(launchPages), ...Object.values(collagePages).map(({ path }) => path), ...Object.keys(guides).map(slug => `guides/${slug}`), ...Object.keys(comparisons).map(slug => `vs/${slug}`)].map(path => `https://tryarras.tech/${path}`)];
export const productUrls = [portfolioUrl, catalogUrl, fadeoUrl, ...arrasUrls];

export function changedProductUrls(files) {
  const urls = new Set();
  for (const file of files) {
    if (/^(app\/(?:page\.|home-client\.|portfolio\.css|robots\.|sitemap\.)|data\/projects\.|public\/llms\.txt)/.test(file)) urls.add(portfolioUrl);
    else if (/^(data\/mac-products|app\/puremac\/(faq-data|faq-section|release-highlight)|app\/layout|app\/globals|proxy\.|next.config|lib\/github-release)/.test(file)) productUrls.forEach(url => urls.add(url));
    else if (/^(app\/puremac\/arras|public\/puremac\/arras|data\/arras-product\.|lib\/arras-(?:product|faqs|support|installation))/.test(file)) {
      arrasUrls.forEach(url => urls.add(url));
      urls.add(catalogUrl);
    }
    else if (/^(app\/puremac\/fadeo|public\/puremac\/fadeo)/.test(file) && !/\/(privacy|terms|diagnostics|legal-page)/.test(file)) { urls.add(fadeoUrl); urls.add(catalogUrl); }
    else if (/^app\/puremac\/(page|puremac-client|puremac.css|icon|llms.txt)/.test(file) || /^public\/puremac\/mark/.test(file)) urls.add(catalogUrl);
  }
  return [...urls];
}
