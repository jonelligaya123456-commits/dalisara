import type { Metadata } from "next";
import { PageIntro, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import shared from "../editorial-pages.module.css";

export const metadata: Metadata = { title: "Project note", description: "Dalisara is a fictional resort concept and portfolio simulation, not an operating hotel." };

export default function ProjectNotePage() {
  return <SiteShell><main id="main-content">
    <PageIntro eyebrow="Concept disclosure" title="Dalisara is fictional. The craft is real." lead="This is a self-initiated hospitality design and engineering portfolio project. It uses approved fictional canon and maximum presentation realism without creating an operating resort or a consequential hotel transaction." tone="quiet" />
    <div className={shared.readingSections}>
      <section><h2>What is simulated</h2><p>Dalisara&apos;s property, accommodations, rates, policies, services, accessibility features, responsibility systems, availability, and booking journey belong to an approved fictional resort world.</p></section>
      <section><h2>What does not happen</h2><ul><li>No real reservation is created.</li><li>No payment method is requested or charged.</li><li>No real inventory is queried or held.</li><li>No hotel enquiry is delivered.</li><li>No operating-business listing, address, or exact property pin exists.</li><li>No review, rating, award, accreditation, partnership, performance result, or sustainability outcome is fabricated.</li></ul></section>
      <section><h2>How imagery is handled</h2><p>Fictional property scenes are generated representations approved for this portfolio release and used for composition validation. Generic atmosphere remains internally classified and is never silently turned into verified San Vicente photography. Every project asset has an internal provenance record.</p></section>
      <section><h2>Destination context</h2><p>San Vicente and Long Beach are real. Time-sensitive claims about access, planning, and transport are sourced, qualified, dated, and intended to be refreshed. Dalisara does not claim a real parcel within that context.</p><TextLink href="/destination">Explore the destination boundary</TextLink></section>
    </div>
  </main></SiteShell>;
}
