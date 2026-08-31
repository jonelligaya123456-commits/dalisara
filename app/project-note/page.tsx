import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import utility from "../utility-pages.module.css";
import styles from "./project-note.module.css";

export const metadata: Metadata = {
  title: "About this fictional project",
  description: "A concise disclosure that Dalisara is a fictional hospitality portfolio project with simulated availability and no operating-hotel effect.",
};

export default function ProjectNotePage() {
  return (
    <SiteShell>
      <main id="main-content">
        <header className={utility.statementIntro}>
          <div>
            <p className={utility.kicker}>Concept disclosure</p>
            <h1>Dalisara is a fictional hospitality project.</h1>
            <p className={utility.lead}>It is presented with the realism of a complete resort experience, while every consequential boundary remains explicit.</p>
          </div>
        </header>

        <section className={styles.consequence} aria-labelledby="project-consequence-title">
          <p>The essential boundary</p>
          <h2 id="project-consequence-title">Exploration feels real. Nothing creates an operating-hotel effect.</h2>
          <ul>
            <li><span aria-hidden="true">01</span>No real inventory is queried or held.</li>
            <li><span aria-hidden="true">02</span>No real reservation is created.</li>
            <li><span aria-hidden="true">03</span>No payment is requested or processed.</li>
            <li><span aria-hidden="true">04</span>No hotel enquiry is delivered.</li>
          </ul>
        </section>

        <div className={styles.notes}>
          <section><span>01</span><div><h2>The resort world</h2><p>The property, accommodations, rates, policies, services, access features, availability, and booking journey belong to this fictional resort concept. There is no operating-business address, property pin, inventory system, reservations team, or payment account behind it.</p></div></section>
          <section><span>02</span><div><h2>The images and claims</h2><p>Property scenes are fictional representations created for this portfolio. Generic atmosphere is not presented as verified documentary evidence of San Vicente. No review, rating, award, accreditation, partnership, or sustainability outcome is fabricated.</p></div></section>
          <section><span>03</span><div><h2>The real destination context</h2><p>San Vicente and Long Beach are real. Time-sensitive access and transport guidance is qualified and dated, and Dalisara does not claim a real parcel within that setting.</p><Link href="/destination" prefetch={false}>Explore the destination context</Link></div></section>
        </div>

        <aside className={styles.privacyLink}><p>For the separate account of form fields, browser state, URLs, and network behavior, read <Link href="/privacy" prefetch={false}>Privacy and data behavior</Link>.</p></aside>
      </main>
    </SiteShell>
  );
}
