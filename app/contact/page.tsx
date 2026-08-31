import type { Metadata } from "next";
import Link from "next/link";
import { ContactSimulation } from "@/components/contact/ContactSimulation";
import { SiteShell } from "@/components/SiteShell";
import utility from "../utility-pages.module.css";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact and reservations",
  description: "A clearly non-delivering local contact demonstration for the fictional Dalisara portfolio concept.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <main id="main-content">
        <header className={styles.intro}>
          <div>
            <p className={utility.kicker}>Contact & reservations</p>
            <h1>Prepare the right planning question.</h1>
          </div>
          <aside>
            <strong>Concept boundary</strong>
            <p>Dalisara has no operating reservations team. This route demonstrates a realistic assistance flow without delivering an enquiry.</p>
          </aside>
        </header>

        <div className={styles.workspace}>
          <aside className={styles.paths} aria-labelledby="planning-paths-title">
            <p className={utility.kicker}>Choose a path</p>
            <h2 id="planning-paths-title">What are you planning?</h2>
            <ol>
              <li><span>01</span><div><h3>One accommodation, up to 14 nights</h3><p>Use the deterministic stay search and booking simulation.</p><Link href="/stays" prefetch={false}>Search stays</Link></div></li>
              <li><span>02</span><div><h3>Several accommodations or a longer stay</h3><p>Use the local demonstration to prepare the question that would need assistance.</p></div></li>
              <li><span>03</span><div><h3>Access or transfer requirements</h3><p>Review specific property features and limitations first.</p><Link href="/accessibility" prefetch={false}>Review accessibility</Link></div></li>
            </ol>
            <p className={styles.dataNote}>Use synthetic details only. Contact fields are not stored in the booking draft, added to the URL, logged, or sent.</p>
          </aside>
          <ContactSimulation />
        </div>
      </main>
    </SiteShell>
  );
}
