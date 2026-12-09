import { Picture } from "../site-image";
import { media } from "../ds/marketing/media";
import { PageTemplate } from "../ds/marketing/PageTemplate";
import { ArrowRight, FaqList, PageHero, SiteFooter, SiteHeader } from "../site-components";
import { moreFaqs } from "../faq-content";
import Link from "next/link";

export default function ResourcesPage(){return <PageTemplate><SiteHeader/><main><PageHero asset={media["RES-01"]} mobile={media["RES-01-portrait"]} eyebrow="Resources" title="Practical information for confident cargo planning." body="Company information and operational guidance will be published here as each item is reviewed and approved."/>
  <section className="ip-grid-3 ip-resources"><article data-tone="blue" data-reveal="left"><h2>Frequently asked questions</h2><p>Answers covering quoting, cargo information, routes and handling requirements.</p><Link className="button ip-pill-ink" href="/#faqs">Read FAQs<ArrowRight weight="bold"/></Link></article>
    <article data-tone="white" data-reveal="up"><div className="ip-res-photo"><Picture asset={media["CPR-01"]}/></div><div><h2>Company profile</h2><p>Review the currently available company information and documentation.</p><Link className="ip-arrow" href="/company-profile">View profile<ArrowRight weight="bold"/></Link></div></article>
    <article data-tone="navy" data-reveal="right"><h2>Insights & case studies</h2><p>Verified operational stories and updates will appear here after approval.</p><span className="ip-soon">Coming soon</span><div className="td-resource-photos"><Picture asset={media["RES-02"]}/><Picture asset={media["RES-03"]}/></div></article></section>
  <section id="more-answers" className="ip-more-answers" aria-labelledby="more-answers-title"><div data-reveal="up"><p className="eyebrow">More answers</p><h2 id="more-answers-title">Cargo and documents</h2></div><FaqList faqs={moreFaqs} /></section></main><SiteFooter/></PageTemplate>}
