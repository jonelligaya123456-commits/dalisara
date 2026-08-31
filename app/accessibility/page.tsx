import type { Metadata } from "next";
import Link from "next/link";
import { accessibilitySections } from "@/content/accessibility";
import { SiteShell } from "@/components/SiteShell";
import utility from "../utility-pages.module.css";
import styles from "./accessibility.module.css";

export const metadata: Metadata = {
  title: "Accessibility at Dalisara",
  description: "Specific fictional property-access features, accommodation configurations, and candid beach and transfer limitations at Dalisara.",
};

function sectionId(title: string) {
  return title.toLowerCase().replaceAll(" ", "-");
}

export default function AccessibilityPage() {
  return (
    <SiteShell>
      <main id="main-content">
        <header className={utility.intro}>
          <div>
            <p className={utility.kicker}>Property access · specific and candid</p>
            <h1>Plan around the access details that matter.</h1>
          </div>
          <p>Dalisara&apos;s fictional property is predominantly single-level, with two accessible accommodation configurations and a step-free public spine. The beach and sea retain natural barriers.</p>
        </header>

        <section className={styles.decisionSummary} aria-labelledby="access-summary-title">
          <div>
            <p className={utility.kicker}>At a glance</p>
            <h2 id="access-summary-title">What the property can support</h2>
          </div>
          <dl>
            <div><dt>Accommodation</dt><dd>Accessible Grove and Family configurations</dd></div>
            <div><dt>Public route</dt><dd>Firm, stable, and step-free through key venues</dd></div>
            <div><dt>Main Pool</dt><dd>Step-free deck and dependable assisted entry</dd></div>
            <div><dt>Beach</dt><dd>Boardwalk to upper edge; sand and sea remain barriers</dd></div>
          </dl>
        </section>

        <aside className={styles.limitation} aria-labelledby="access-limitation-title">
          <p id="access-limitation-title">Important limitation</p>
          <p>A step-free public route does not mean every accommodation, private pool, sandy beach area, sea entry, transfer vehicle, or experience is independently wheelchair accessible.</p>
        </aside>

        <div className={styles.guide}>
          <nav aria-label="Accessibility topics">
            <p>On this page</p>
            <ol>
              {accessibilitySections.map((section, index) => (
                <li key={section.title}><a href={`#${sectionId(section.title)}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a></li>
              ))}
            </ol>
          </nav>

          <div className={styles.sections}>
            {accessibilitySections.map((section, index) => (
              <section id={sectionId(section.title)} key={section.title} aria-labelledby={`${sectionId(section.title)}-title`}>
                <span className={utility.sectionNumber}>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2 id={`${sectionId(section.title)}-title`}>{section.title}</h2>
                  <p className={styles.sectionLead}>{section.body}</p>
                  <ul>{section.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                </div>
              </section>
            ))}
          </div>
        </div>

        <section className={styles.assistance} aria-labelledby="access-assistance-title">
          <p className={utility.kicker}>Advance coordination</p>
          <h2 id="access-assistance-title">Ask the exact question before planning travel.</h2>
          <p>Features and limitations should guide the accommodation and transfer choice. The contact demonstration shows how a specific access question can be prepared without sending it to an operating resort.</p>
          <Link href="/contact" prefetch={false}>Open Contact & Reservations <span aria-hidden="true">↗</span></Link>
        </section>
      </main>
    </SiteShell>
  );
}
