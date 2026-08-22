import type { Metadata } from "next";
import { accessStatus, transferOptions } from "@/content/planning";
import { Eyebrow, PageIntro, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import shared from "../editorial-pages.module.css";

export const metadata: Metadata = { title: "Getting here", description: "Date-sensitive access context and fictional Dalisara transfer guidance." };

export default function GettingHerePage() {
  return <SiteShell><main id="main-content">
    <PageIntro eyebrow={`Travel context reviewed ${accessStatus.reviewed}`} title="The longer journey, made clearer." lead="Puerto Princesa is the reliable planning baseline for this fictional concept. Dalisara does not publish a false street address, exact property pin, or invented final-road time." tone="quiet" />
    <aside className={shared.infoBand}><strong>Current access status</strong><p>{accessStatus.air}</p></aside>
    <section className={shared.readingSections} aria-label="Travel guidance">
      <section><Eyebrow>Gateway</Eyebrow><h2>Begin with Puerto Princesa.</h2><p>{accessStatus.gateway}</p><p>{accessStatus.road}</p><p>Journey duration varies with vehicle, traffic, weather, and road conditions. This range should be refreshed before any future publication.</p></section>
      <section><Eyebrow>Fictional Dalisara transfer service</Eyebrow><h2>Pre-arranged, paid, and separate from the room rate.</h2>{transferOptions.map((option) => <div key={option.title}><h3>{option.title} · {option.price}</h3><p>{option.detail}</p></div>)}</section>
      <section><Eyebrow>Arrival</Eyebrow><h2>Shade before the sea.</h2><p>Once a guest reaches the fictional resort access road, the internal arrival sequence begins at a screened court. Luggage moves separately while guests pass through a concise seated check-in and continue through the Grove before the first broad sea view is revealed.</p></section>
      <section><Eyebrow>Before planning</Eyebrow><h2>Check what has changed.</h2><p>Direct San Vicente aviation is neither assumed to operate nor assumed never to operate. The future experience should verify airline, LGU, ground-transfer, and visitor guidance before release.</p><TextLink href="/contact">Questions about complex travel or multiple accommodations</TextLink></section>
    </section>
  </main></SiteShell>;
}
