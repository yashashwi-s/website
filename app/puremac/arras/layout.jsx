"use client";

import localFont from "next/font/local";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { ArrasGoogleAnalytics } from "./google-analytics";

const sans = localFont({
  src: "./fonts/dm-sans.woff2", variable: "--arras-sans", weight: "400 700",
});
const serif = localFont({
  src: [
    { path: "./fonts/instrument.woff2", style: "normal" },
    { path: "./fonts/instrument-italic.woff2", style: "italic" },
  ],
  variable: "--arras-serif", adjustFontFallback: "Times New Roman",
});

function subscribeToHostname() {
  return () => {};
}

function isArrasDomain() {
  return window.location.hostname === "tryarras.tech";
}

export default function ArrasLayout({ children }) {
  const showAnalytics = useSyncExternalStore(subscribeToHostname, isArrasDomain, () => false);

  return (
    <>
      <div className={`${sans.variable} ${serif.variable}`} style={{display: "contents"}}>{children}</div>
      {showAnalytics && (
        <>
          <Script
            src="https://datafa.st/js/script.cookieless.js"
            data-website-id="dfid_m0tA3owcMMGSp2I4kmEhW"
            data-domain="tryarras.tech"
            data-disable-payments="true"
            strategy="afterInteractive"
          />
          <ArrasGoogleAnalytics />
        </>
      )}
    </>
  );
}
