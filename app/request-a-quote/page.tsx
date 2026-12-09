"use client";

import { PageTemplate } from "../ds/marketing/PageTemplate";
import { QuoteForm, ShieldCheck, SiteFooter, SiteHeader } from "../site-components";

export default function QuotePage() {
  return <PageTemplate><SiteHeader /><main className="quote-page"><section className="quote-intro shell"><div><p className="eyebrow">Request a quote</p><h1>Tell us what needs to move.</h1><p>Share your cargo, route and timing requirements. Our operations team will review the details before confirming pricing, availability and acceptance.</p></div><div className="quote-reassurance"><ShieldCheck /><strong>Human-reviewed</strong><span>No automated prices or unconfirmed equipment promises.</span></div></section><section className="quote-layout shell"><QuoteForm /><aside><h2>What we need to quote</h2><ol><li><span>1</span>Cargo type and description</li><li><span>2</span>Collection and delivery addresses</li><li><span>3</span>Dates or delivery windows</li><li><span>4</span>Bonded, reefer or dangerous goods needs</li><li><span>5</span>Supporting documents, if relevant</li></ol><div className="aside-note"><strong>Need help?</strong><p>Use the contact form and we’ll help you prepare the right information.</p><a href="/contact">Open contact form</a></div></aside></section></main><SiteFooter /></PageTemplate>;
}
