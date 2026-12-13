"use client";

import { Menu } from "lucide-react";

export default function MobileMenu({ children }) {
  return (
    <>
      <button className="menu-button" type="button" popoverTarget="arras-mobile-menu" aria-label="Open navigation"><Menu size={24} /></button>
      <div popover="auto" id="arras-mobile-menu" onClick={event => {
        if (event.target.closest("a")) event.currentTarget.hidePopover();
      }}>{children}</div>
    </>
  );
}
