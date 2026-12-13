import { DM_Sans, JetBrains_Mono } from "next/font/google";
import HomeClient from "./home-client";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { skills } from "@/data/skills";

// These faces belong to the personal portfolio; product sites keep their own.
const studio = DM_Sans({
  subsets: ["latin"],
  variable: "--font-studio",
  display: "swap",
});

const mono = JetBrains_Mono({
  weight: "400",
  preload: true,
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const TITLE = "Yashashwi Singhania — Software Developer";
const COVER = "/portfolio/varanasi.png";
const DESCRIPTION =
  "Creator of Arras and SonoKeep, an open-source music player for Mac. Explore my native apps, open-source work, and projects at IIT (BHU).";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL("https://yashashwi.me"),
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    images: [{ url: COVER, width: 1200, height: 630, alt: "Yashashwi Singhania overlooking the Varanasi ghats at sunset" }],
    description: DESCRIPTION,
    url: "https://yashashwi.me",
    siteName: "Yashashwi Singhania",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [COVER],
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function Home() {
  const ordered = [...projects].sort(
    (a, b) => (a.order ?? 999) - (b.order ?? 999),
  );
  const profile = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": "https://yashashwi.me/#page", url: "https://yashashwi.me/", name: TITLE, description: DESCRIPTION, mainEntity: { "@id": "https://yashashwi.me/#person" } },
      { "@type": "Person", "@id": "https://yashashwi.me/#person", name: personal.name, url: "https://yashashwi.me/", sameAs: ["https://github.com/yashashwi-s"], description: "Creator of Arras and SonoKeep and a dual-degree student at IIT (BHU)." },
    ],
  };
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} />
    <HomeClient
      personal={personal}
      projects={ordered}
      experience={experience}
      achievements={achievements}
      skills={skills}
      fontClass={`${studio.variable} ${mono.variable}`}
    />
    </>
  );
}
