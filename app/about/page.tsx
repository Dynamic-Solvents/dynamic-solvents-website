"use client";

import { media } from "../ds/marketing/media";
import { PageTemplate } from "../ds/marketing/PageTemplate";
import { Picture } from "../site-image";
import { FinalCta, PageHero, SiteFooter, SiteHeader, Check } from "../site-components";

const values = [
  ["01", "Reliability", "Plans and communication built around the realities of your cargo and route.", media["ABT-02"]],
  ["02", "Safety", "Handling and documentation requirements reviewed before movement.", media["ABT-03"]],
  ["03", "Professionalism", "A responsive, accountable partner for procurement and operations teams.", media["ABT-04"]],
] as const;

export default function AboutPage() {
  return <PageTemplate><SiteHeader /><main className="ip-about"><PageHero asset={media["ABT-01"]} mobile={media["ABT-01-portrait"]} eyebrow="About Dynamic Solvents" title="A logistics partner built around accountable delivery." body="Established in 2021, we help businesses move containerised, bulk, reefer and regulated cargo across Southern Africa." />
    <section className="ip-band ip-commit" data-reveal="zoom"><div className="ip-band-photo"><Picture asset={{ path: "/media/story-truck-branded-v3", width: 1122, height: 1402, alt: "Illustrative container truck with Dynamic Solvents branding on the cab" }} /></div>
      <div className="ip-band-in"><div><p className="eyebrow">Our commitment</p><h2>Operational discipline from <em>request to handover.</em></h2><p className="lead">Dynamic Solvents plans each movement around cargo requirements, route, documentation and delivery timing, with on-time and in-full delivery as the operating aim.</p></div>
        <ul className="ip-checks ip-glass"><li><Check /> Human-reviewed cargo requirements</li><li><Check /> Clear route and handling confirmation</li><li><Check /> Safety and documentation at every handover</li><li><Check /> Responsive communication throughout</li></ul></div></section>
    <section className="ip-section"><div className="ip-sec-head" data-reveal="up"><p className="eyebrow">What guides us</p><h2>Trust is earned <em>in the details.</em></h2></div>
      <div className="ip-route ip-grid-3">{values.map(([number, title, body, asset], index) => <article key={title} className="ip-route-step" data-reveal={index === 1 ? "up" : index === 0 ? "left" : "right"}><span className="ip-dot">{number}</span>
        <div className="ip-photo-card ip-tall"><Picture asset={asset} /><div className="ip-ov"><h3>{title}</h3><p>{body}</p></div></div></article>)}</div></section>
    <FinalCta /></main><SiteFooter /></PageTemplate>;
}
