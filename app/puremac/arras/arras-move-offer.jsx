"use client";

import { useSyncExternalStore } from "react";
import { isArrasMoveOfferActive } from "@/lib/arras-installation.mjs";

function subscribe() {
  return () => {};
}

// Rendered only in the browser, against the viewer's own date. Server and
// cached HTML never contain the offer, so it cannot be shown after December 25.
export default function ArrasMoveOffer({ className }) {
  const active = useSyncExternalStore(subscribe, () => isArrasMoveOfferActive(), () => false);
  if (!active) return null;
  return <p className={className}>Moving from the direct download? Check Move to App Store… for the migration offer through December 25, 2026.</p>;
}
