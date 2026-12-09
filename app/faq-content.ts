// Approved FAQ copy. Every answer reuses wording already published on the site; nothing here is a new claim.
// The homepage shows the five that matter most before a first enquiry; the rest sit on Resources.
export type Faq = readonly [question: string, answer: string];

export const homeFaqs: readonly Faq[] = [
  ["Which areas do you cover?", "Dynamic Solvents supports deliveries across Southern Africa, subject to route and cargo review."],
  ["Do you handle bonded and dangerous goods?", "These movements are assessed individually. Requirements must be reviewed and accepted before confirmation."],
  ["What information is needed for a quote?", "Cargo type, collection address, delivery address, timing and any bonded, reefer or dangerous goods requirements."],
  ["Can you give an instant price?", "No. Final pricing, availability and cargo acceptance are confirmed by the operations team after reviewing your requirements."],
  // Built only from the published contact details, hours and after-hours line on /contact and the error page.
  ["Who do I contact about an urgent shipment?", "Call 021 873 9008, Monday to Saturday, 08:00–17:00. After hours, send urgent shipment enquiries via WhatsApp on 064 228 8544."],
];

export const moreFaqs: readonly Faq[] = [
  ["Do you transport reefers?", "Yes. Reefer and refrigerated container movements are one of the company’s core service areas."],
  ["Can we request company and compliance documents?", "Yes. Relevant company, safety, cargo handling and delivery documentation can be requested for onboarding or operational review."],
];
