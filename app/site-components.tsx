"use client";

import { HERO_SIZES, Picture, type PictureAsset } from "./site-image";
import { Hero } from "./ds/marketing/Hero";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { flushSync } from "react-dom";
import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { EnquiryForm } from "./enquiry-form";
import { CookiePreferences } from "./cookie-preferences";
import {
  ArrowRight,
  Buildings,
  CalendarBlank,
  CaretDown,
  Check,
  ClipboardText,
  DownloadSimple,
  EnvelopeSimple,
  FileText,
  GlobeHemisphereEast,
  List,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  Snowflake,
  Truck,
  Warning,
  X,
} from "@phosphor-icons/react";

/** Pages reached from the footer that belong to a primary section, so the header still shows where you are. */
const sectionOf: Record<string, string> = { "/company-profile": "/resources" };

function currentSection(pathname: string | null) {
  if (!pathname) return undefined;
  const root = `/${pathname.split("/")[1] ?? ""}`;
  return sectionOf[root] ?? root;
}

const nav = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Safety & Compliance", "/safety-compliance"],
  ["Resources", "/resources"],
  ["FAQs", "/#faqs"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
];

export function SiteHeader({ overlayForHomeHero = false }: { overlayForHomeHero?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const menuToggle = useRef<HTMLButtonElement>(null);
  const section = currentSection(usePathname());
  const current = (href: string) => (href === section ? "page" : undefined);
  // Collapse the phone menu before the link scrolls: closing it afterwards would shift a same-page
  // target such as /#faqs up and out of view.
  const closeMenu = () => flushSync(() => setOpen(false));

  return (
    <header className={`site-header${overlayForHomeHero ? " site-header-home-overlay" : ""}`} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuToggle.current?.focus();
      }
    }}>
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Dynamic Solvents home">
          {/* Plain img: a 14 KB WebP, and no next/image script just for the logo. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dynamic-solvents-logo.webp" width={424} height={299} alt="Dynamic Solvents" decoding="async" />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} aria-current={current(href)}>{label}</Link>
          ))}
        </nav>
        <Link className="staff-link" href="/login">Login</Link>
        <Link className="button button-primary header-quote" href="/request-a-quote">
          Start an enquiry
        </Link>
        <button type="button" className="menu-button" ref={menuToggle} aria-controls={open ? menuId : undefined} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X /> : <List />}
        </button>
      </div>
      {open && (
        <nav id={menuId} className="mobile-nav" aria-label="Mobile navigation">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} aria-current={current(href)} onClick={closeMenu}>{label}</Link>
          ))}
          <Link href="/login" onClick={closeMenu}>Login</Link>
          <Link className="button button-primary" href="/request-a-quote" onClick={closeMenu}>Request a quote</Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (<>
    <footer className="site-footer">
      <div className="footer-main shell">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dynamic-solvents-logo.webp" width={424} height={299} alt="Dynamic Solvents" loading="lazy" decoding="async" />
          <p>Reliable containerised, bulk and reefer logistics across Southern Africa.</p>
          <span>Freight planning with care.</span>
        </div>
        <div>
          <h3>Services</h3>
          <Link href="/services#containerised">Containerised deliveries</Link>
          <Link href="/services#bulk">Bulk load deliveries</Link>
          <Link href="/services#reefer">Reefer containers</Link>
          <Link href="/services#bonded">Bonded cargo</Link>
          <Link href="/services#dangerous">Dangerous goods</Link>
        </div>
        <div>
          <h3>Industries</h3>
          <Link href="/industries">Importers</Link>
          <Link href="/industries">Exporters</Link>
          <Link href="/industries">Port & depot movements</Link>
          <Link href="/industries">Customer deliveries</Link>
          <Link href="/industries">Procurement teams</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/about">About</Link>
          <Link href="/safety-compliance">Safety & compliance</Link>
          <Link href="/company-profile">Company profile</Link>
          <Link href="/#faqs">FAQs</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h3>Resources</h3>
          <Link href="/#faqs">FAQs</Link>
          <Link href="/resources">Insights & news</Link>
          <Link href="/resources">Case studies</Link>
          <Link href="/company-profile">Company profile</Link>
          <Link href="/legal/paia">PAIA access to records</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <span className="footer-line"><MapPin /> Cape Town, South Africa</span>
          <Link href="tel:+27218739008"><Phone /> 021 873 9008</Link>
          <Link href="mailto:info@dynamicsolvents.co.za"><EnvelopeSimple /> info@dynamicsolvents.co.za</Link>
          <Link href="https://wa.me/27642288544"><Phone /> WhatsApp: 064 228 8544</Link>
          <Link className="footer-quote" href="/request-a-quote">Request a quote <ArrowRight /></Link>
          <Link className="footer-quote" href="/login">Login</Link>
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© 2026 Dynamic Solvents (Pty) Ltd. · Company Reg. No. 2021/480980/07</span>
        <nav aria-label="Legal"><Link href="/legal/privacy">Privacy policy</Link><Link href="/legal/terms">Terms & conditions</Link><Link href="/legal/popia">POPIA / Privacy notice</Link><Link href="/legal/cookies">Cookie policy</Link><Link href="/legal/accessibility">Accessibility</Link><Link href="/legal/cookies#cookie-settings" data-cookie-settings>Cookie settings</Link></nav>
      </div>
    </footer>
    <CookiePreferences />
  </>);
}

export function PageHero({ eyebrow, title, body, action = true, asset, mobile, mobileSizes }: {
  eyebrow: string; title: string; body: string; action?: boolean; asset?: PictureAsset; mobile?: PictureAsset; mobileSizes?: string;
}) {
  const titleId = useId();
  const lastSpace = title.lastIndexOf(" ");
  const step = (s: number) => ({ "--s": s } as CSSProperties);
  return <Hero labelledBy={titleId} media={asset ? <Picture asset={asset} mobile={mobile} hero sizes={HERO_SIZES} mobileSizes={mobileSizes} /> : undefined}>
    <div className="ip-hero-body">
      <p className="eyebrow mx-seq" style={step(0)}>{eyebrow}</p>
      <h1 id={titleId} className="mx-seq" style={step(1)}>{lastSpace > 0 ? <>{title.slice(0, lastSpace + 1)}<em>{title.slice(lastSpace + 1)}</em></> : title}</h1>
      <span className="mx-bar" aria-hidden="true" />
      <p className="td-page-intro mx-seq" style={step(2)}>{body}</p>
      {action && <Link className="button button-primary mx-seq" style={step(3)} href="/request-a-quote">Start an enquiry</Link>}
    </div>
  </Hero>;
}

/** Board D "On this page" / contents menu. Navigation labels only; the copy test strips it by its marker. */
export function OnThisPage({ links, children, className = "" }: { links: [string, string][]; children?: ReactNode; className?: string }) {
  return <aside className={`ip-toc ${className}`} data-copy-exception="on-this-page" aria-label="On this page">
    <p className="eyebrow" aria-hidden="true">On this page</p>
    <nav aria-label="Sections"><ul>{links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
    {children}
  </aside>;
}

export const capabilities = [
  { icon: GlobeHemisphereEast, title: "Southern Africa", text: "Regional coverage" },
  { icon: ShieldCheck, title: "Bonded cargo", text: "Controlled handling" },
  { icon: Warning, title: "Dangerous goods", text: "Requirements assessed" },
  { icon: Snowflake, title: "Reefer containers", text: "Temperature-sensitive loads" },
  { icon: Buildings, title: "Ports & depots", text: "Import and export support" },
  { icon: ClipboardText, title: "Accountable delivery", text: "On time. In full." },
];

export const services = [
  { id: "containerised", icon: Package, title: "Containerised deliveries", body: "Container movements between ports, customers and depots across Southern Africa." },
  { id: "bulk", icon: Truck, title: "Bulk load deliveries", body: "Planned transport for bulk commodities and high-volume cargo, matched to route and handling requirements." },
  { id: "reefer", icon: Snowflake, title: "Reefer container deliveries", body: "Time-sensitive, temperature-controlled container transport for perishable and sensitive cargo." },
  { id: "bonded", icon: ShieldCheck, title: "Bonded & non-bonded cargo", body: "Controlled cargo movement supported by route, customs and documentation requirements." },
  { id: "import-export", icon: Buildings, title: "Import & export containers", body: "Coordinated port, depot and customer deliveries for inbound and outbound containers." },
  { id: "dangerous", icon: Warning, title: "Dangerous goods", body: "Cargo requirements reviewed before acceptance, routing and handling are confirmed by the operations team." },
];

export function QuoteForm() {
  return (
    <EnquiryForm className="quote-form" kind="quote">
          <fieldset>
            <legend>Contact details</legend>
            <div className="field-grid">
              <label>Full name<input required name="name" autoComplete="name" /></label>
              <label>Company name<input required name="company" autoComplete="organization" /></label>
              <label>Email address<input required type="email" name="email" autoComplete="email" /></label>
              <label>Phone number<input required type="tel" name="phone" autoComplete="tel" /></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Cargo and route</legend>
            <div className="field-grid">
              <label>Service type<select required name="serviceType" defaultValue=""><option value="" disabled>Select a service</option><option>Containerised delivery</option><option>Bulk load delivery</option><option>Reefer container</option><option>Bonded cargo</option><option>Dangerous goods</option><option>Import / export container</option></select><CaretDown /></label>
              <label>Cargo description<input required name="cargo" placeholder="Type, volume or container details" /></label>
              <label>Collection address<input required name="collection" /></label>
              <label>Delivery address<input required name="delivery" /></label>
              <label>Preferred collection date<input required type="date" name="date" /><CalendarBlank /></label>
              <label>Delivery deadline<input type="date" name="deadline" /><CalendarBlank /></label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Handling requirements</legend>
            <div className="check-grid">
              {[['Bonded cargo','bonded'],['Reefer / temperature control','reefer'],['Dangerous goods','dangerousGoods'],['Import / export movement','importExport']].map(([label,name]) => <label key={name}><input type="checkbox" name={name} /> <span>{label}</span></label>)}
            </div>
            <label>Additional information<textarea name="notes" rows={4} placeholder="Tell us about access, timing, documentation or special handling needs." /></label>
          </fieldset>
          <label className="consent"><input required type="checkbox" name="consent" /> <span>I agree that these details may be used to respond to my enquiry.</span></label>
          <p className="form-note"><ShieldCheck /> Your details are used only to assess and respond to this enquiry.</p>
    </EnquiryForm>
  );
}

/** Native details/summary accordion: keyboard and screen-reader support come from the browser. */
export function FaqList({ faqs, openFirst = 0 }: { faqs: readonly (readonly [string, string])[]; openFirst?: number }) {
  return <div className="faq-list ip-faq-list">{faqs.map(([question, answer], index) =>
    <details key={question} open={index < openFirst} data-reveal="up" style={{ "--reveal-i": index } as CSSProperties}><summary>{question}</summary><p>{answer}</p></details>)}</div>;
}

export function FinalCta() {
  return (
    <section className="final-cta" data-reveal="up">
      <div className="shell final-cta-inner">
        <div><p className="eyebrow">Prepare your quote</p><h2>Send us your requirements. We’ll take it from there.</h2></div>
        <div className="cta-checks"><span><Check /> Cargo type and description</span><span><Check /> Collection and delivery</span><span><Check /> Timing and handling</span></div>
        <Link className="button button-primary" href="/request-a-quote">Request a quote <ArrowRight weight="bold" /></Link>
      </div>
    </section>
  );
}

export { ArrowRight, Check, DownloadSimple, FileText, MapPin, Phone, EnvelopeSimple, ShieldCheck, Truck, Package, Snowflake, Warning, Buildings };
