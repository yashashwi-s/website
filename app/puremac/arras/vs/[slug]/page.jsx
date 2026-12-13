import { launchAssets } from "../../launch-data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { arrasCanonicalUrl, arrasProduct } from "@/data/arras-product";
import { getArrasAppStoreOffer, getArrasWebsiteStoreUrl } from "@/lib/arras-installation.mjs";
import { getArrasLinks } from "../../arras-links";
import SupportPage, { supportMetadata } from "../../support-page";
import { comparisonDate, comparisonPublishedDate, comparisonRevised, comparisons } from "../comparison-data";

export const revalidate = 3600;

export function generateStaticParams() {
  return Object.keys(comparisons).map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (!Object.hasOwn(comparisons, slug)) notFound();
  const { title, description } = comparisons[slug];
  const pageTitle = `${title} (2026)`.length <= 60 ? `${title} (2026)` : title;
  return supportMetadata(`vs/${slug}`, pageTitle, description);
}

export default async function ComparisonPage({ params }) {
  const { slug } = await params;
  if (!Object.hasOwn(comparisons, slug)) notFound();
  const comparison = comparisons[slug];
  const links = await getArrasLinks();
  const storeOffer = getArrasAppStoreOffer(arrasProduct, "site-vs");
  const storeUrl = getArrasWebsiteStoreUrl(arrasProduct);
  const url = `${arrasCanonicalUrl}/vs/${slug}`;
  const displayDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(comparisonDate));
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: { "@id": `${url}#page` },
    headline: comparison.title,
    description: comparison.description,
    datePublished: comparisonPublishedDate,
    dateModified: comparisonRevised,
    author: {
      "@type": "Person",
      "@id": "https://yashashwi.me/#person",
      name: arrasProduct.publisher.name,
      url: arrasProduct.publisher.url,
      sameAs: ["https://github.com/yashashwi-s"],
    },
    publisher: { "@id": "https://yashashwi.me/#person" },
    image: `${arrasCanonicalUrl}/puremac/arras/features/${comparison.image}.webp`,
    isAccessibleForFree: true,
  };
  const sectionLinks = [
    ["at-a-glance", "At a glance"],
    ...comparison.sections.map(([heading], index) => [`workflow-${index + 1}`, heading]),
    ["how-we-compared", "How we compared"],
    ["sources", "Sources"],
  ];

  return (
    <SupportPage links={links} active={`vs/${slug}`} label="Comparison" title={comparison.title}
      intro={comparison.description} sections={sectionLinks}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, "\\u003c") }} />
      <p className="ar-fine">By <a href={arrasProduct.publisher.url}>{arrasProduct.publisher.name}</a>, maker of Arras. Sources checked <time dateTime={comparisonDate}>{displayDate}</time>.</p>
      <section id="at-a-glance">
        <h2>At a glance</h2>
        <p>This comparison focuses on Mac. Arras 2.6 also includes <a href="/iphone-ipad">iPhone and iPad widgets</a>. See <a href="/reference">Reference for artists</a> and <a href="/pro">which features cost extra</a>.</p>
        <div className="ar-table-wrap">
          <table className="ar-comparison-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">Arras</th>
                <th scope="col">{comparison.name}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map(([label, arras, other]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{arras}</td>
                  <td>{other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <figure className="ar-desktop-shot">
        {slug === "pureref" ? <img {...launchAssets.boards} loading="lazy" /> : <Image src={`/puremac/arras/features/${comparison.image}.webp`} width={1470} height={956}
          sizes="(max-width: 800px) calc(100vw - 40px), 720px" alt={comparison.imageAlt} />}
        <figcaption>{slug === "pureref" ? "The Mac board picker, Float Board and Study Window in Pro with Reference." : comparison.caption}</figcaption>
      </figure>
      {comparison.sections.map(([heading, copy], index) => (
        <section id={`workflow-${index + 1}`} key={heading}><h2>{heading}</h2><p>{copy}</p></section>
      ))}
      <section id="how-we-compared">
        <h2>How we compared</h2>
        <p>
          We evaluated Arras and {comparison.name} across five practical macOS criteria: aspect-ratio handling and cropping behavior, editable multi-photo collages, floating depth layers above active apps, macOS version and Apple Silicon or Intel support, and pricing or open-source licensing.
        </p>
        <p>
          Arras behavior is verified directly against Arras {arrasProduct.publicRelease.version} and our published feature documentation. Facts for {comparison.name} come from direct testing where available and the official vendor documentation or App Store listings linked in <a href="#sources">Sources</a>, checked on <time dateTime={comparisonDate}>{displayDate}</time>.
        </p>
        <p className="ar-fine">
          Maker disclosure: Written by <a href={arrasProduct.publisher.url}>{arrasProduct.publisher.name}</a>, creator of Arras. Where {comparison.name} fits a workflow better, we state that directly.
        </p>
      </section>
      <div className="ar-download-actions">
        {storeOffer ? (
          <a className="ar-button" href={storeUrl}>Get Arras, free on the Mac App Store <span aria-hidden="true">↗</span></a>
        ) : (
          <a className="ar-button" href={`${links.home}#install`}>Get Arras <span aria-hidden="true">↗</span></a>
        )}
        <a className="ar-button ar-button-secondary" href={arrasProduct.repositoryUrl} referrerPolicy="origin">Source code on GitHub <span aria-hidden="true">↗</span></a>
      </div>
      <p>
        <a href={`${links.home}${comparison.guide[0]}`}>{comparison.guide[1]} →</a>
        {" · "}
        <a href={`${links.guides}/best-mac-desktop-photo-widget-apps`}>See all Mac photo widget apps compared →</a>
      </p>
      <section id="sources">
        <h2>Sources</h2>
        {comparison.sources.map(([label, url]) => <p key={url}><a href={url} referrerPolicy={url.startsWith("https://github.com/yashashwi-s/Arras") ? "origin" : undefined}>{label} ↗</a></p>)}
      </section>
      <section>
        <h2>More comparisons</h2>
        {Object.entries(comparisons).filter(([key]) => key !== slug).map(([key, value]) => (
          <p key={key}><a href={`${links.home}vs/${key}`}>{value.title} →</a></p>
        ))}
      </section>
    </SupportPage>
  );
}
