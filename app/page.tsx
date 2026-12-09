import type { CSSProperties } from "react";
import Link from "next/link";
import { PageTemplate } from "./ds/marketing/PageTemplate";
import { Hero } from "./ds/marketing/Hero";
import { PhotoBand } from "./ds/marketing/PhotoBand";
import { PhotoStrip } from "./ds/marketing/PhotoStrip";
import { Bento } from "./ds/marketing/Bento";
import { HERO_SIZES, Picture, type PictureAsset } from "./site-image";
import { ArrowRight, FaqList, FinalCta, SiteFooter, SiteHeader } from "./site-components";
import { homeFaqs } from "./faq-content";
import { tidelineMotion } from "./motion-effects";
import { BackgroundVideo } from "./background-video";

const asset = (path: string, width: number, height: number, alt: string): PictureAsset => ({ path: `/media/${path}`, width, height, alt });
// Rendered widths measured at 360–1920px viewports (see PR); they let the browser pick the smallest adequate file.
const INSET_SIZES = "(max-width: 600px) 38vw, (max-width: 900px) 225px, 17vw";
const HALF_SIZES = "(max-width: 600px) 100vw, 48vw";
const services = [
  ["Containerised freight", "SVC-01-3x2", "Illustrative image of a container truck leaving a terminal at dawn"],
  ["Reefer logistics", "SVC-03-3x2", "Illustrative refrigerated container connected to yard power"],
  ["Bulk cargo", "SVC-02-3x2", "Illustrative flatbed with steel coils and secured crates in a freight shed"],
  ["Cargo coordination", "SVC-04-3x2", "Illustrative inspection of a container door seal at a bonded warehouse"],
] as const;
const strip = [
  ["HOME-05-4x5", "Illustrative port gate check beside a waiting container truck"],
  ["HOME-06-3x2", "Illustrative driver checking a trailer tyre before a trip"],
  ["HOME-07-4x5", "Illustrative gloved hands checking a container twist-lock"],
  ["HOME-08-3x2", "Illustrative reach stacker and waiting trailer in a container yard"],
  ["HOME-09-4x5", "Illustrative gloved hand pointing at a reefer control panel"],
  ["HOME-10-3x2", "Illustrative truck on a Karoo road at sunrise"],
  ["HOME-11-4x5", "Illustrative operations coordinator working beside a depot window"],
  ["HOME-12-3x2", "Illustrative delivery handover at a customer warehouse dock"],
] as const;
const servicePicture = (name: string, alt: string) => asset(`v2/${name}`, 1800, 1200, alt);

export default function Home() {
  return <PageTemplate><SiteHeader/><main className="td-home">
    <Hero labelledBy="home-hero-title"
      media={<Picture hero asset={asset("hero-regional-road-branded-v4", 1672, 941, "Illustrative truck on a coastal mountain highway")} mobile={asset("v2/HOME-02-9x16", 1200, 2133, "")} sizes={HERO_SIZES} />}
      extras={<div className="td-hero-accent"><span className={tidelineMotion.wipe} aria-hidden="true" /><Picture asset={asset("v2/HOME-03-1x1", 1200, 1200, "Illustrative elevated view of a container yard at dawn")} /></div>}>
      <p className="eyebrow mx-seq" style={{ "--s": 0 } as CSSProperties}>Southern Africa logistics</p>
      <h1 className="mx-seq" style={{ "--s": 1 } as CSSProperties} id="home-hero-title">Freight that<br/><em>moves industry<i>.</i></em></h1>
      <span className="mx-bar" aria-hidden="true" />
      <div className="td-hero-bottom mx-seq" style={{ "--s": 2 } as CSSProperties}><p className="hero-summary">Containerised, bulk and reefer logistics across Southern Africa.</p><strong>Careful planning. Clear handovers.</strong><Link className="button button-primary hero-quote" href="/request-a-quote">Request a quote <ArrowRight weight="bold"/></Link></div>
    </Hero>

    <PhotoBand media={<div className={tidelineMotion.zoom}><Picture asset={asset("v2/HOME-04-21x9", 2400, 1029, "Illustrative blue-hour view across a container terminal")} mobile={asset("v2/HOME-04-4x5", 1200, 1500, "")} sizes="(max-width: 1600px) 100vw, 1560px" /></div>}
      inset={<><figure><Picture asset={asset("vessel-overhead", 1536, 1024, "Illustrative overhead view of a container vessel")} sizes={INSET_SIZES} /></figure><figure><Picture asset={asset("story-truck-branded-v3", 1122, 1402, "Illustrative container truck with Dynamic Solvents branding on the cab")} sizes={INSET_SIZES} /></figure></>}>
      <div className="td-photo-copy"><p className="kicker">Our story</p><h2>Your cargo.<br/>Our starting point.</h2><p>We help importers, exporters and businesses create clarity and control across complex cargo movements in Southern Africa.</p><Link href="/about">Our approach <ArrowRight/></Link></div>
    </PhotoBand>

    <section className="td-home-services shell">
      <div className="td-section-heading" data-reveal="up"><div><p className="eyebrow">Built for complexity</p><h2>Logistics <span>with</span> care<i>.</i></h2></div><div><p>We help shape freight plans around the cargo, timing and compliance information available for each movement.</p><Link className="text-link" href="/services">Our services <ArrowRight/></Link></div></div>
      <div data-reveal="zoom"><Bento className="td-service-bento">{services.map(([title,name,alt],index)=><Link prefetch={false} href="/services" key={title} className={`td-service-card ${tidelineMotion.lift}`} data-position={index}><Picture asset={servicePicture(name,alt)} sizes={index === 3 ? "(max-width: 760px) 100vw, 50vw" : "(max-width: 760px) 100vw, 36vw"} /><strong>{title}</strong></Link>)}</Bento></div>
    </section>

    <PhotoStrip label="How we work">{strip.map(([name,alt], index)=><figure key={name}><Picture asset={asset(`v2/${name}`, index%2 ? 1800 : 1200, index%2 ? 1200 : 1500, alt)} sizes="200px" /></figure>)}</PhotoStrip>

    <section className="trade-band td-trade"><div className="shell"><div className="trade-copy" data-reveal="left"><h2>Made for<br/><span>regional</span><br/>trade.</h2><p>Start with the route, cargo and timing. We use that brief to guide the next practical conversation about regional trade lanes in Southern Africa.</p></div><figure className="trade-media" data-reveal="right"><BackgroundVideo clip="regional-road-v1" label="regional road"><Picture asset={asset("road-freight-start", 1672, 941, "Illustrative elevated view of regional road freight")} sizes="(max-width: 900px) 90vw, 44vw" /></BackgroundVideo></figure></div></section>

    <section className="milestone-section shell td-milestones" aria-labelledby="movement-milestones"><div data-reveal="left"><p className="kicker">Import &amp; export</p><h2 id="movement-milestones">A clearer<br/>movement brief.</h2><p>Early detail helps create a more useful discussion before any movement is confirmed.</p></div><ol data-reveal="right"><li><span>01</span><strong>Route brief</strong><p>Share origin, destination and timing.</p></li><li><span>02</span><strong>Cargo review</strong><p>Outline handling and document needs.</p></li><li><span>03</span><strong>Next steps</strong><p>Agree what information is still needed.</p></li></ol></section>

    <section className="operations-story shell td-operations-story">
      <figure className="operations-main" data-reveal="zoom"><Picture asset={asset("human-handover", 1536, 1024, "Illustrative scene of two people reviewing a cargo handover")} sizes={HALF_SIZES} /></figure>
      <div className="operations-copy" data-reveal="up"><p className="kicker">Human at the core</p><h2>Operations<br/><span>with context.</span></h2><p>Good freight conversations begin with the relevant cargo, route and timing information in view.</p><Link href="/about">How we work <ArrowRight/></Link></div>
      <div className="clearance-copy" data-reveal="up"><p className="kicker">Documentation &amp; compliance</p><h2>Details<br/><span>before decisions.</span></h2><p>Documentation and compliance questions can be identified early, before the next step is agreed.</p><Link href="/safety-compliance">Our approach <ArrowRight/></Link></div>
      <figure className="operations-doc" data-reveal="zoom"><Picture asset={asset("compliance", 1536, 1024, "Illustrative cargo documentation review")} sizes={HALF_SIZES} /></figure>
    </section>

    <section className="portal-introduction shell" data-reveal="up"><p className="kicker">Operations portal</p><h2>Protected staff access.</h2><p>The staff-only workspace is available to authorised accounts. Shipment records will remain empty until operational data is approved and enabled.</p><Link className="text-link" href="/login">Login</Link></section>

    <section className="cape-band" data-reveal="zoom"><Picture asset={asset("cape-town", 1672, 941, "Illustrative coastal landscape inspired by Cape Town")} sizes="(max-width: 1600px) 100vw, 1560px" /><div className="shell"><p>Based in</p><h2>Cape Town<i>.</i></h2><span>South Africa</span></div></section>

    <section id="faqs" className="td-home-faqs shell" aria-labelledby="faqs-title">
      <div className="td-home-faqs-intro" data-reveal="up"><p className="eyebrow">Frequently asked questions</p><h2 id="faqs-title">Clear answers before your cargo moves.</h2><p>Start here, then send the details of your route and cargo for a confirmed response.</p><Link className="text-link" href="/resources#more-answers">More answers in Resources <ArrowRight/></Link></div>
      <FaqList faqs={homeFaqs} openFirst={1} />
    </section>
    <FinalCta />
  </main><SiteFooter/></PageTemplate>;
}
