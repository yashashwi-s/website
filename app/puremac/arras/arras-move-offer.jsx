"use client";

import { useSyncExternalStore } from "react";
import { isArrasMoveOfferActive } from "@/lib/arras-installation.mjs";

function subscribe() {
  return () => {};
}

// Rendered only in the browser, against the viewer's own date. Server and
// cached HTML never contain the offer, so it cannot be shown after January 4.
export default function ArrasMoveOffer({ className }) {
  const active = useSyncExternalStore(subscribe, () => isArrasMoveOfferActive(), () => false);
  if (!active) return null;
  return <p className={className}>Moving from the GitHub download? Version 2.6.0 has a Redeem 20% Off… button for Arras Pro, through January 4, 2027.</p>;
}
