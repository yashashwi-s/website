export const revalidate = 3600;
import { TranslatedCollagePage, collageMetadata } from "../../macbook-collage-maker/collage-page";
import { collagePages } from "../../macbook-collage-maker/localized-pages";

export const metadata = collageMetadata("es", collagePages.es.title, collagePages.es.description);

export default function Page() {
  return <TranslatedCollagePage language="es" />;
}
