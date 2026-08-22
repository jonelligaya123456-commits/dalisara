import type { Metadata } from "next";
import { accessibilitySections } from "@/content/accessibility";
import { Eyebrow, PageIntro, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import shared from "../editorial-pages.module.css";

export const metadata: Metadata = { title: "Accessibility", description: "Specific fictional property accessibility features and candid beach and transfer limitations at Dalisara." };

export default function AccessibilityPage() {
  return <SiteShell><main id="main-content">
    <PageIntro eyebrow="Property access · specific and candid" title="Plan with the details that matter." lead="Dalisara's predominantly single-level property provides two accessible accommodation configurations, a step-free public spine, and an accessible Main Pool entry. The beach and sea retain natural barriers." tone="quiet" />
    <aside className={shared.infoBand}><strong>Important limitation</strong><p>A step-free public route does not mean that every accommodation, private pool, sandy beach area, sea entry, transfer vehicle, or experience is independently wheelchair accessible.</p></aside>
    <div className={shared.readingSections}>{accessibilitySections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.body}</p><ul>{section.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></section>)}</div>
    <section className={shared.statement}><div><Eyebrow>Advance coordination</Eyebrow><h2>Ask the exact question before travel.</h2></div><p>Accessibility questions remain visible throughout planning, with features and limitations stated specifically. The contact route explains how assistance is represented in this portfolio experience. <TextLink href="/contact" inverse>Read the contact boundary</TextLink></p></section>
  </main></SiteShell>;
}
