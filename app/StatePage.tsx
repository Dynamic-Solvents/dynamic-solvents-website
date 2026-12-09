import type { ReactNode } from "react";
import Link from "next/link";
import { SiteHeader } from "./site-components";
import "./state-page.css";

const QUICK = [
  { title: "Our services", body: "Containerised, bulk, reefer, bonded and dangerous goods.", cta: "Services", href: "/services" },
  { title: "Request a quote", body: "Tell us the cargo, route and timing.", cta: "Start", href: "/request-a-quote" },
  { title: "Contact the team", body: "021 873 9008 · Mon–Sat 08:00–17:00", cta: "Contact", href: "/contact" },
  { title: "Portal login", body: "Staff and invited client teams.", cta: "Log in", href: "/login" },
];

/** A dashed route that breaks off, for the 404 panel. Decorative only. */
const BrokenRoute = () => <svg className="sp-break" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 250 C 140 170, 260 260, 400 190" stroke="#0B2A4A" strokeWidth="3" fill="none" strokeDasharray="8 10" opacity=".55" />
  <circle cx="404" cy="188" r="7" fill="#0B2A4A" />
  <path d="M470 150 C 580 90, 680 150, 800 70" stroke="#0B2A4A" strokeWidth="3" fill="none" strokeDasharray="2 12" opacity=".3" />
</svg>;

export function StatePage({ code, eyebrow, title, children, photo, caption, quickLinks = false, brokenRoute = false }: {
  code: string; eyebrow: string; title: ReactNode; children: ReactNode;
  photo: string; caption: string; quickLinks?: boolean; brokenRoute?: boolean;
}) {
  return <div className="sp-wrap">
    <SiteHeader />
    <main className="sp-hero" id="main-content">
      <section className="sp-blue" aria-labelledby="sp-title">
        <span className="sp-code" aria-hidden="true">{code}</span>
        <p className="sp-eyebrow">{eyebrow}</p>
        <div className="sp-body"><h1 id="sp-title">{title}</h1>{children}</div>
        {brokenRoute && <BrokenRoute />}
      </section>
      {/* Decorative photo; a plain img keeps the error page free of the image optimizer.
          Lazy so React never hoists a preload of it into every page that carries
          the not-found boundary. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <figure className="sp-photo"><img src={photo} alt="" loading="lazy" decoding="async" /><figcaption>{caption}</figcaption></figure>
    </main>
    {quickLinks && <nav aria-label="Popular pages"><ul className="sp-quick">{QUICK.map(item =>
      <li key={item.href}><Link href={item.href}><b>{item.title}</b><span>{item.body}</span><i>{item.cta} →</i></Link></li>)}</ul></nav>}
    <footer className="sp-foot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/dynamic-solvents-logo.webp" alt="Dynamic Solvents" width={424} height={299} loading="lazy" decoding="async" />
      <span>© 2026 Dynamic Solvents (Pty) Ltd · Cape Town, South Africa</span>
      <nav aria-label="Legal"><Link href="/legal/privacy">Privacy</Link>·<Link href="/legal/terms">Terms</Link>·
        <Link href="/legal/popia">POPIA</Link>·<Link href="/legal/accessibility">Accessibility</Link></nav>
    </footer>
  </div>;
}
