import { ArrasAttribution } from "./arras-attribution";
import { arrasProduct } from "@/data/arras-product";
import { personal } from "@/data/personal";
import { ArrowDownRight } from "lucide-react";
import MobileMenu from "./arras-mobile-menu";
import "./arras-design.css";

export function ArrasNavigation({ links, active }) {
  const items = [
    ["Mac", `${links.home}#details`],
    ["iPhone & iPad", "/iphone-ipad", "iphone-ipad"],
    ["Reference", "/reference", "reference"],
    ["Pro & pricing", "/pro", "pro"],
    ["Guides", links.guides, "guides"],
    ["FAQ", links.faqs, "faqs"],
    ["Support", links.support, "support"],
  ];
  const navigation = items.map(([label, href, id]) => (
    <a key={label} href={href} aria-current={id && active === id ? "page" : undefined}>{label}</a>
  ));
  return (
    <>
    <ArrasAttribution />
    <a className="ar-skip-link" href="#arras-content">Skip to content</a>
    <nav className="arras-menu" aria-label="Main navigation">
      <a className="ar-brand" href={links.home}><img src="/puremac/arras/2.6/icon.webp" width="36" height="36" alt="" />Arras</a>
      <div className="menu-links">{navigation}</div>
      <a className="menu-install" href={`${links.home}#install`}>Get Arras <ArrowDownRight size={17} /></a>
      <MobileMenu>{navigation}<a href={links.security}>Security &amp; Privacy</a></MobileMenu>
    </nav>
    </>
  );
}

export function ArrasFooter({ links }) {
  return (
    <footer className="ar-wrap ar-footer">
      <a className="ar-brand" href={links.home}><img src="/puremac/arras/mark.svg" width="34" height="30" alt="" />Arras</a>
      <p>Made by <a href="https://yashashwi.me">{personal.name}</a>.</p>
      <div><a href="/photo-widget-mac">Photo widget for Mac</a><a href={links.guides}>Guides</a><a href={links.guide}>Desktop setup guide</a><a href="/macbook-collage-maker">MacBook collage maker</a><a href={`${links.home}changelog`}>What’s new</a><a href={`${links.home}thanks`}>Rate Arras</a><a href={links.faqs}>FAQs</a><a href={links.support}>Support</a><a href={links.security}>Security &amp; Privacy</a><a href={arrasProduct.repositoryUrl} referrerPolicy="origin">Source ↗</a><a href={`${links.support}#contact`}>Contact</a></div>
    </footer>
  );
}
