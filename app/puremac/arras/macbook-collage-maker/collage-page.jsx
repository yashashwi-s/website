import { arrasCanonicalUrl, arrasProduct } from "@/data/arras-product";
import { getArrasAppStoreOffer } from "@/lib/arras-installation.mjs";
import { macScreens } from "@/lib/collage-layout.mjs";
import { getArrasLinks } from "../arras-links";
import SupportPage, { supportMetadata } from "../support-page";
import CollageMaker from "./collage-maker";
import { collageText } from "./collage-text";
import { collagePages } from "./localized-pages";

const socialImage = "/puremac/arras/2.6/collage-social.jpg";

export function collageMetadata(language, title, description) {
  const page = collagePages[language];
  const metadata = supportMetadata(page.path, title, description, { ogImage: socialImage });
  const languages = Object.fromEntries(Object.entries(collagePages).map(([key, { path }]) => [key, `${arrasCanonicalUrl}/${path}`]));
  return {
    ...metadata,
    alternates: { ...metadata.alternates, languages: { ...languages, "x-default": languages.en } },
    openGraph: { ...metadata.openGraph, locale: page.locale ?? "en_US" },
  };
}

export function LanguageLinks({ current }) {
  return <p className="ar-fine">{Object.entries(collagePages).filter(([key]) => key !== current).map(([key, { path, language }], index) => (
    <span key={key}>{index > 0 && " · "}<a href={`/${path}`} hrefLang={key} lang={key}>{language}</a></span>
  ))}</p>;
}

export function ScreenSizes({ head, label }) {
  return <div className="ar-guide-table" role="region" aria-label={label} tabIndex={0}>
    <table><thead><tr>{head.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead><tbody>
      {macScreens.map(screen => <tr key={screen.id}><th scope="row">{screen.name}</th><td>{screen.width} × {screen.height}</td></tr>)}
    </tbody></table>
  </div>;
}

export function collageStoreUrl(links) {
  return getArrasAppStoreOffer(arrasProduct, "collage-maker")?.url ?? `${links.home}#install`;
}

export function CollageAppData({ language, name, description }) {
  const url = `${arrasCanonicalUrl}/${collagePages[language].path}`;
  const application = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    url,
    name,
    description,
    inLanguage: language,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any modern web browser",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", "@id": "https://yashashwi.me/#person", name: arrasProduct.publisher.name, url: arrasProduct.publisher.url },
    publisher: { "@id": "https://yashashwi.me/#person" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(application).replace(/</g, "\\u003c") }} />;
}

export async function TranslatedCollagePage({ language }) {
  const links = await getArrasLinks();
  const page = collagePages[language];
  const text = collageText[language];
  const storeUrl = collageStoreUrl(links);
  return <>
    <CollageAppData language={language} name={page.heading} description={page.description} />
    <SupportPage links={links} active={page.path} label={page.label} title={page.heading} intro={page.intro} lang={language} contents={page.contents}
      tool={<CollageMaker storeUrl={storeUrl} text={text} />}
      sections={page.sections.map(({ id, title }) => [id, title])}>
      {page.sections.map(section => (
        <section id={section.id} key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.steps && <ol className="ar-steps">{section.steps.map(([name, detail]) => <li key={name}><strong>{name}</strong> {detail}</li>)}</ol>}
          {section.sizes && <ScreenSizes head={page.sizes} label={section.title} />}
          {section.app && <p><a className="ar-button" href={storeUrl}>{text.get} <span aria-hidden="true">↗</span></a></p>}
        </section>
      ))}
      <LanguageLinks current={language} />
    </SupportPage>
  </>;
}
