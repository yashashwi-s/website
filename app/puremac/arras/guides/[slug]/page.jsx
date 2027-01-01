import { launchAssets } from "../../launch-data";
import Image from "next/image";
import { notFound } from "next/navigation";
import { arrasCanonicalUrl, arrasProduct } from "@/data/arras-product";
import { getArrasAppStoreOffer, getArrasWebsiteStoreUrl } from "@/lib/arras-installation.mjs";
import { getArrasLinks } from "../../arras-links";
import SupportPage, { supportMetadata } from "../../support-page";
import { GooglyDemo } from "../../arras-eyes";
import { guideImage, guidePublishedDate, guides } from "../guide-data";

export const revalidate = 3600;

export function generateStaticParams() {
  return Object.keys(guides).map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = Object.hasOwn(guides, slug) ? guides[slug] : null;
  if (!guide) notFound();
  // Google shows the site name above each result, so a long title can do without it.
  const title = guide.title.length > 52 ? guide.title : `${guide.title} | Arras`;
  return supportMetadata(`guides/${slug}`, title, guide.description, { ogImage: guide.social });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = Object.hasOwn(guides, slug) ? guides[slug] : null;
  if (!guide) notFound();
  const links = await getArrasLinks();
  const storeOffer = getArrasAppStoreOffer(arrasProduct, "site-guide");
  const storeUrl = getArrasWebsiteStoreUrl(arrasProduct);
  const path = `guides/${slug}`;
  const url = `${arrasCanonicalUrl}/${path}`;
  const updated = guide.updated ?? guidePublishedDate;
  const shot = guideImage(guide);
  const imageUrl = arrasCanonicalUrl + shot.src;
  const displayDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(updated));
  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: { "@id": `${url}#page` },
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published ?? guidePublishedDate,
    dateModified: updated,
    author: {
      "@type": "Person",
      "@id": "https://yashashwi.me/#person",
      name: arrasProduct.publisher.name,
      url: arrasProduct.publisher.url,
      sameAs: ["https://github.com/yashashwi-s"],
    },
    publisher: { "@id": "https://yashashwi.me/#person" },
    image: imageUrl,
    isAccessibleForFree: true,
  };
  const howToSteps = guide.sections.flatMap(section =>
    (section.steps || []).map(step => ({ ...step, sectionId: section.id }))
  );
  const graph = [article];
  if (howToSteps.length >= 2 && guide.howTo !== false) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: guide.howToName || guide.title,
      description: guide.description,
      image: imageUrl,
      step: howToSteps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.name,
        text: step.text,
        url: `${url}#${step.sectionId}`,
      })),
    });
  }
  const structuredData = { "@context": "https://schema.org", "@graph": graph };
  return <SupportPage links={links} active={path} label="Desktop guide" title={guide.title} intro={guide.description}
    sections={guide.sections.map(section => [section.id, section.title])}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <p className="ar-fine">By <a href={arrasProduct.publisher.url}>{arrasProduct.publisher.name}</a>, the maker of Arras. Updated <time dateTime={updated}>{displayDate}</time>.</p>
    {guide.quickAnswer && <p><strong>Quick answer:</strong> {guide.quickAnswer}</p>}
    {storeOffer && <div className="ar-download-actions"><a className="ar-button" href={storeUrl}>Get Arras, free on the Mac App Store <span aria-hidden="true">↗</span></a></div>}
    <figure className="ar-desktop-shot">{slug === "googly-eyes-on-mac" ? <GooglyDemo /> : <Image {...shot} sizes="(max-width: 800px) 100vw, 900px" alt={guide.alt} />}<figcaption>{guide.caption}</figcaption></figure>
    {slug === "reference-images-on-mac-desktop" && <figure className="ar-desktop-shot">
      <img {...launchAssets.study} loading="lazy" />
      <figcaption>Study Window in Pro with Reference lets you step through a board and adjust opacity. <a href="/reference">See the study tools →</a></figcaption>
    </figure>}
    {guide.sections.map(section => (
      <section id={section.id} key={section.id}>
        <h2>{section.title}</h2>
        {section.paragraphs.map(text => <p key={text}>{text}</p>)}
        {section.figure && (
          <figure className="ar-desktop-shot">
            <Image {...section.figure.shot} sizes="(max-width: 800px) calc(100vw - 40px), 840px" alt={section.figure.alt} />
            <figcaption>{section.figure.caption}</figcaption>
          </figure>
        )}
        {section.steps && (
          <ol className="ar-steps">
            {section.steps.map(step => (
              <li key={step.name}><strong>{step.name}.</strong> {step.text}</li>
            ))}
          </ol>
        )}
        {section.table && (
          <div className={`ar-guide-table${section.table.head.length > 2 ? " ar-guide-wide" : ""}`} role="region" aria-label={section.title} tabIndex={0}>
            <table><thead><tr>{section.table.head.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead><tbody>
              {section.table.rows.map(([name, ...cells]) => (
                <tr key={name.label ?? name}>
                  <th scope="row">{name.href ? <a href={name.href}>{name.label}</a> : name}</th>
                  {cells.map((cell, index) => <td key={index}>{cell}</td>)}
                </tr>
              ))}
            </tbody></table>
          </div>
        )}
        {section.links && (
          <p>
            {section.links.map((item, index) => (
              <span key={item.href}>
                {index > 0 && " · "}
                <a href={item.href}>{item.label} →</a>
              </span>
            ))}
          </p>
        )}
      </section>
    ))}
    <div className="ar-download-actions">
      {storeOffer ? (
        <a className="ar-button" href={storeUrl}>Get Arras, free on the Mac App Store <span aria-hidden="true">↗</span></a>
      ) : (
        <a className="ar-button" href={`${links.home}#install`}>Get Arras <span aria-hidden="true">↗</span></a>
      )}
      <a className="ar-button ar-button-secondary" href={arrasProduct.repositoryUrl} referrerPolicy="origin">Source code on GitHub <span aria-hidden="true">↗</span></a>
    </div>
    <p className="ar-fine"><a href={arrasProduct.documentation.featureContractUrl} referrerPolicy="origin">Arras feature documentation ↗</a> · <a href={links.faqs}>Setup questions</a> · <a href={links.support}>Support</a> · <a href={links.security}>Privacy and permissions</a></p>
    <h2>More guides</h2><p><a href="/photo-widget-mac">Photo widget for Mac</a> · <a href={links.guides}>See them all with pictures</a></p><ul>{Object.entries(guides).filter(([key]) => key !== slug).map(([key, value]) => <li key={key}><a href={`${links.home}guides/${key}`}>{value.title}</a></li>)}</ul>
  </SupportPage>;
}
