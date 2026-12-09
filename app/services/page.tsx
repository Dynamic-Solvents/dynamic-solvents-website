"use client";
import { useEffect, useRef } from "react";
import { Picture } from "../site-image";

import { media } from "../ds/marketing/media";
import { PageTemplate } from "../ds/marketing/PageTemplate";
import Link from "next/link";
import { ArrowRight, Check, FinalCta, PageHero, SiteFooter, SiteHeader, services } from "../site-components";

const photos = [media["SVC-01"], media["SVC-02"], media["SVC-03"], media["SVC-04"], media["SVC-05"], media["SVC-06"]] as const;

// Phones: the hero slot is 560px tall and the 1.08:1 crop covers it, so it renders about
// 605px wide whatever the phone's width (it starts 4% larger while it settles).
const PHONE_HERO_SIZES = "630px";

export default function ServicesPage() {
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const articles = list.current?.querySelectorAll<HTMLElement>(".ip-svc");
    if (!articles || typeof IntersectionObserver === "undefined" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("ip-svc-arrived");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    for (const article of articles) {
      // Never hide first paint, a targeted anchor, or a card already visible.
      if (article.getBoundingClientRect().top >= window.innerHeight) observer.observe(article);
    }
    return () => observer.disconnect();
  }, []);

  return <PageTemplate><SiteHeader /><main><PageHero asset={{ path: "/media/hero-regional-road", width: 1672, height: 941, alt: "Illustrative elevated view of regional road freight" }}
    mobile={{ path: "/media/hero-regional-road-phone", width: 1016, height: 941, alt: "" }} mobileSizes={PHONE_HERO_SIZES} eyebrow="Logistics services" title="The right controls for every cargo movement." body="From port containers and bulk loads to reefers and regulated goods, we assess the route and handling requirements before dispatch." />
    <section className="ip-svc-layout">
      <div className="ip-svc-list" ref={list}>{services.map(({ title, body, id }, index) => <article id={id} key={id} className="ip-svc" data-tone={["white", "blue", "navy"][index % 3]} data-flip={index % 2 === 1}>
        <div className="ip-svc-photo"><Picture asset={photos[index]} sizes="(max-width: 600px) 100vw, 50vw" /></div>
        <div className="ip-svc-copy"><span className="ip-num">0{index + 1}</span><h2>{title}</h2><p>{body}</p>
          <ul className="ip-checks"><li><Check />Requirements reviewed by operations</li><li><Check />Route and timing confirmation</li><li><Check />Documentation aligned to the movement</li></ul>
          <Link className="ip-arrow" href="/request-a-quote">Quote this service <ArrowRight weight="bold" /></Link></div></article>)}</div></section>
    <section className="ip-band ip-coverage" data-reveal="zoom"><div className="ip-band-photo"><Picture asset={{ path: "/media/regional-road-v1-first", width: 1920, height: 1080, alt: "Illustrative aerial view of a regional road through open country" }} sizes="(max-width: 1600px) 100vw, 1560px" /></div>
      <div className="ip-band-in ip-band-row"><div><p className="eyebrow">Regional delivery</p><h2>Road-freight movements across <em>Southern Africa.</em></h2><p>Every request is subject to cargo, route and operational review.</p></div><Link className="button ip-pill-white" href="/contact">Discuss your route <ArrowRight weight="bold" /></Link></div></section>
    <FinalCta /></main><SiteFooter /></PageTemplate>;
}
