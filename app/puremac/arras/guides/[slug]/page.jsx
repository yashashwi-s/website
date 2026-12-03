import Image from "next/image";
import { notFound } from "next/navigation";
import { arrasCanonicalUrl, arrasProduct } from "@/data/arras-product";
import { getArrasAppStoreOffer } from "@/lib/arras-installation.mjs";
import { getArrasLinks } from "../../arras-links";
import SupportPage, { supportMetadata } from "../../support-page";
import { guidePublishedDate, guides } from "../guide-data";

export const revalidate = 3600;

export function generateStaticParams() {
  return Object.keys(guides).map(slug => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = Object.hasOwn(guides, slug) ? guides[slug] : null;
  if (!guide) notFound();
  return supportMetadata(`guides/${slug}`, `${guide.title} | Arras`, guide.description, {
    ogImage: `/puremac/arras/features/${guide.image}.webp`,
  });
}

export default async function GuidePage({ params }) {
  const { slug } = await params;
  const guide = Object.hasOwn(guides, slug) ? guides[slug] : null;
  if (!guide) notFound();
  const links = await getArrasLinks();
  const storeOffer = getArrasAppStoreOffer(arrasProduct, "site-guide");
  const path = `guides/${slug}`;
  const url = `${arrasCanonicalUrl}/${path}`;
  const updated = guide.updated ?? guidePublishedDate;
  const displayDate = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(updated));
  const article = {
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: { "@id": `${url}#page` },
    headline: guide.title,
    description: guide.description,
    datePublished: guidePublishedDate,
    dateModified: updated,
    author: {
      "@type": "Person",
      "@id": "https://yashashwi.me/#person",
      name: arrasProduct.publisher.name,
      url: arrasProduct.publisher.url,
      sameAs: ["https://github.com/yashashwi-s"],
    },
    publisher: { "@id": "https://yashashwi.me/#person" },
    image: `${arrasCanonicalUrl}/puremac/arras/features/${guide.image}.webp`,
    isAccessibleForFree: true,
  };
  const howToSteps = guide.sections.flatMap(section =>
    (section.steps || []).map(step => ({ ...step, sectionId: section.id }))
  );
  const graph = [article];
  if (howToSteps.length >= 2) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: guide.howToName || guide.title,
      description: guide.description,
      image: `${arrasCanonicalUrl}/puremac/arras/features/${guide.image}.webp`,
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
    <figure className="ar-desktop-shot"><Image src={`/puremac/arras/features/${guide.image}.webp`} width={1470} height={956} sizes="(max-width: 800px) 100vw, 900px" alt={guide.alt} /><figcaption>{guide.caption}</figcaption></figure>
    {guide.sections.map(section => (
      <section id={section.id} key={section.id}>
        <h2>{section.title}</h2>
        {section.paragraphs.map(text => <p key={text}>{text}</p>)}
        {section.steps && (
          <ol className="ar-steps">
            {section.steps.map(step => (
              <li key={step.name}><strong>{step.name}.</strong> {step.text}</li>
            ))}
          </ol>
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
      <a className="ar-button" href={`${links.home}#install`}>Download Arras free <span aria-hidden="true">↗</span></a>
      {storeOffer && (
        <a className="ar-button ar-button-secondary" href={storeOffer.url}
          aria-label={`Get Arras Widgets on the Mac App Store, ${storeOffer.price}`}>
          Mac App Store · {storeOffer.price} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
    <p className="ar-fine"><a href={arrasProduct.documentation.featureContractUrl} referrerPolicy="origin">Arras feature documentation ↗</a> · <a href={links.faqs}>Setup questions</a> · <a href={links.support}>Edition support</a> · <a href={links.security}>Privacy and permissions</a></p>
    <h2>More desktop workflows</h2><p><a href={links.guides}>Browse all Arras guides</a></p><ul>{Object.entries(guides).filter(([key]) => key !== slug).map(([key, value]) => <li key={key}><a href={`${links.home}guides/${key}`}>{value.title}</a></li>)}</ul>
  </SupportPage>;
}
