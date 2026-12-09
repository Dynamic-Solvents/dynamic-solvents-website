"use client";

import { media } from "../ds/marketing/media";
import { PageTemplate } from "../ds/marketing/PageTemplate";
import { Picture } from "../site-image";
import Link from "next/link";
import { ArrowRight, Check, FinalCta, PageHero, SiteFooter, SiteHeader } from "../site-components";

const compliance = { path: "/media/compliance", width: 1536, height: 1024, alt: "Illustrative cargo review documentation" };
const checks = [["01", "Review", "Assess cargo, route and handling needs.", media["SAF-05"]], ["02", "Confirm", "Agree timing, documents and controls.", media["SAF-06"]],
  ["03", "Monitor", "Manage the movement through dispatch.", media["SAF-07"]], ["04", "Complete", "Close out delivery and handover.", media["SAF-08"]]] as const;

export default function SafetyPage() {
  return <PageTemplate><SiteHeader /><main><PageHero asset={media["SAF-01"]} mobile={media["SAF-01-portrait"]} eyebrow="Safety & compliance" title="Compliance you can verify. Documents you can request." body="Cargo, route and documentation requirements are reviewed before acceptance and dispatch, with human confirmation at every stage." />
    <section className="ip-grid-3 ip-photo-tops"><article data-reveal="left"><div className="ip-top-photo"><Picture asset={media["SVC-06-portrait"]} /></div><div><h2>Dangerous goods</h2><p>Requirements are assessed before cargo acceptance, routing and equipment confirmation.</p></div></article>
      <article data-reveal="up"><div className="ip-top-photo"><Picture asset={media["SVC-04-portrait"]} /></div><div><h2>Bonded cargo</h2><p>Controlled cargo movement supported by route, customs and documentation requirements.</p></div></article>
      <article data-reveal="right"><div className="ip-top-photo"><Picture asset={compliance} /></div><div><h2>Documentation</h2><p>Relevant company and operational documents will be shared only after review and approval.</p></div></article></section>
    <section className="ip-split"><div className="ip-split-photo" data-reveal="left"><Picture asset={compliance} /></div><div className="ip-navy-card" data-reveal="right"><p className="eyebrow">Supplier onboarding</p><h2>Prepare the <em>right review</em><span>.</span></h2><p>Tell us what your procurement or operational review requires. Any supporting material remains subject to company approval.</p>
      <ul className="ip-checks"><li><Check /> Company information request</li><li><Check /> Safety-process questions</li><li><Check /> Cargo handling requirements</li><li><Check /> Delivery and handover requirements</li></ul>
      <Link className="button button-primary" href="/contact">Discuss requirements <ArrowRight weight="bold" /></Link></div></section>
    <section className="ip-navy-section" data-reveal="up"><p className="eyebrow">Operational control</p><h2>Four checks across <em>every movement.</em></h2>
      <div className="ip-route ip-grid-4">{checks.map(([number, title, body, asset]) => <div key={title} className="ip-route-step"><span className="ip-dot">{number}</span><div className="ip-check-photo"><Picture asset={asset} /></div><h3>{title}</h3><p>{body}</p></div>)}</div></section>
    <FinalCta /></main><SiteFooter /></PageTemplate>;
}
