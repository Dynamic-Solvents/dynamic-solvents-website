import { Picture } from "../site-image";
import type { CSSProperties } from "react";
import { media } from "../ds/marketing/media";
import { PageTemplate } from "../ds/marketing/PageTemplate";
import Link from "next/link";
import { ArrowRight, PageHero, SiteFooter, SiteHeader } from "../site-components";

const photos = [media["IND-02"], media["IND-03"], media["IND-04"], media["IND-05"], media["IND-06"]] as const;
const operatingContexts = ["Importers","Exporters","Port & depot movements","Customer deliveries","Procurement teams"];
// Board D option B (approved on PR #62): the shared sentence appears once, below the five cards.
const sharedReview = "Transport requirements are reviewed with your team before cargo, equipment and routing are confirmed.";
export default function IndustriesPage(){return <PageTemplate><SiteHeader/><main><PageHero asset={media["IND-01"]} mobile={media["IND-01-portrait"]} eyebrow="Industries" title="Freight planning shaped around your operation." body="We assess the cargo, route, timing and handling requirements behind every movement."/>
  <section className="ip-bento">{operatingContexts.map((name,index)=><article key={name} className="ip-photo-card ip-tile" data-reveal="zoom" style={{"--reveal-i":index} as CSSProperties}><Picture asset={photos[index]} /><span className="ip-tag">{String(index+1).padStart(2,"0")}</span><div className="ip-ov"><h3>{name}</h3></div></article>)}</section>
  <section className="ip-strip" data-reveal="up"><p>{sharedReview}</p><Link className="button button-primary" href="/request-a-quote">Discuss your requirements <ArrowRight weight="bold"/></Link></section></main><SiteFooter/></PageTemplate>}
