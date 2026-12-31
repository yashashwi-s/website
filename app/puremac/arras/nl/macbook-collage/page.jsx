export const revalidate = 3600;
import { TranslatedCollagePage, collageMetadata } from "../../macbook-collage-maker/collage-page";
import { collagePages } from "../../macbook-collage-maker/localized-pages";

export const metadata = collageMetadata("nl", collagePages.nl.title, collagePages.nl.description);

export default function Page() {
  return <TranslatedCollagePage language="nl" />;
}
