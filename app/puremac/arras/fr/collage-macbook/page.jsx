export const revalidate = 3600;
import { TranslatedCollagePage, collageMetadata } from "../../macbook-collage-maker/collage-page";
import { collagePages } from "../../macbook-collage-maker/localized-pages";

export const metadata = collageMetadata("fr", collagePages.fr.title, collagePages.fr.description);

export default function Page() {
  return <TranslatedCollagePage language="fr" />;
}
