import Link from "next/link";
import { StatePage } from "./StatePage";

export default function NotFound() {
  return <StatePage code="404" eyebrow="Page not found" title={<>This page is<br /><em>off the route.</em></>}
    photo="/container-yard.png" caption="Container yard · Cape Town" quickLinks brokenRoute>
    <p className="sp-lede">The address may be mistyped, or the page has moved. Everything we offer is one click away.</p>
    <div className="sp-acts">
      <Link className="sp-btn" href="/">Back to home</Link>
      <Link className="sp-btn" data-variant="secondary" href="/request-a-quote">Request a quote</Link>
    </div>
  </StatePage>;
}
