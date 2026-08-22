import type { Metadata } from "next";
import { Eyebrow, PageIntro, TextLink, TruthNotice } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./contact.module.css";

export const metadata: Metadata = { title: "Contact and reservations", description: "A non-delivering contact and reservations information surface for the fictional Dalisara portfolio concept." };

export default function ContactPage() {
  return <SiteShell><main id="main-content">
    <PageIntro eyebrow="Contact & reservations" title="Questions belong somewhere—even when no hotel receives them." lead="This route shows how complex stays, multiple accommodations, transfer needs, and accessibility questions would be oriented. It does not provide or simulate message delivery." tone="quiet" />
    <section className={styles.boundary} aria-labelledby="contact-boundary-title"><div><Eyebrow>Before continuing</Eyebrow><h2 id="contact-boundary-title">There is no operating reservations team behind this concept.</h2></div><TruthNotice>Dalisara is a fictional resort concept. No message entered or composed here is delivered to a hotel, reservations team, email service, CRM, or external system.</TruthNotice></section>
    <section className={styles.paths} aria-label="Planning paths"><article><span>01</span><h2>One accommodation, up to 14 nights</h2><p>Search deterministic local availability, choose one compatible accommodation, and complete the simulated stay-planning journey.</p><TextLink href="/stays">Search stays</TextLink></article><article><span>02</span><h2>Several accommodations or a longer stay</h2><p>The approved product directs these parties to reservations assistance. This route records that path without pretending to deliver an enquiry.</p><TextLink href="/project-note">Understand the simulation boundary</TextLink></article><article><span>03</span><h2>Access or transfer requirements</h2><p>Read the specific features, beach limitations, standard-transfer caveat, and current access context before any future conversation.</p><TextLink href="/accessibility">Review accessibility</TextLink></article></section>
  </main></SiteShell>;
}
