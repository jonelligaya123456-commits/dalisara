import Link from "next/link";
import type { Accommodation } from "@/content/types";
import { formatPeso } from "@/content/accommodations";
import { accessibilitySections } from "@/content/accessibility";
import styles from "./AccommodationFamily.module.css";

type AccommodationDecisionProps = {
  stay: Accommodation;
  variant: "grove" | "pool" | "family" | "house";
};

export function AccommodationDecision({ stay, variant }: AccommodationDecisionProps) {
  const variantClass = variant === "grove" ? "" : styles[`${variant}Decision`];
  const generalAccommodationAccess = accessibilitySections[0].body;
  const poolVillaAccess = accessibilitySections[3].details[0];

  return (
    <section
      className={`${styles.decision} ${variantClass}`}
      aria-labelledby={`${stay.slug}-decision-title`}
      data-accommodation-decision
    >
      <div className={styles.decisionIntro}>
        <p className={styles.kicker}>At a glance</p>
        <h2 id={`${stay.slug}-decision-title`}>The decision, made legible.</h2>
        <p>Approximate interior area is a fictional guest-area figure for this portfolio concept, not a real survey or building measurement.</p>
      </div>

      <dl className={styles.factGrid}>
        <div><dt>Interior</dt><dd>{stay.size} m² plus outdoor space</dd></div>
        <div><dt>Location</dt><dd>{stay.location}</dd></div>
        <div><dt>Outlook</dt><dd>{stay.outlook}</dd></div>
        <div><dt>Standard occupancy</dt><dd>{stay.standardOccupancy}</dd></div>
        <div><dt>Maximum occupancy</dt><dd>{stay.maximumOccupancy}</dd></div>
        <div><dt>Bedding</dt><dd>{stay.bedding.join(" · ")}</dd></div>
      </dl>

      <div className={styles.practicalGrid}>
        <section aria-labelledby={`${stay.slug}-outdoor-title`}>
          <h3 id={`${stay.slug}-outdoor-title`}>Outdoor space</h3>
          <ul>{stay.outdoor.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section aria-labelledby={`${stay.slug}-bath-title`}>
          <h3 id={`${stay.slug}-bath-title`}>Bath</h3>
          <ul>{stay.bath.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section aria-labelledby={`${stay.slug}-features-title`}>
          <h3 id={`${stay.slug}-features-title`}>Included room features</h3>
          <ul>{stay.amenities.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>

      <section className={styles.accessNote} aria-labelledby={`${stay.slug}-access-title`}>
        <p className={styles.kicker}>{stay.accessibility ? "Accessible configuration" : "Accessibility"}</p>
        <h3 id={`${stay.slug}-access-title`}>{stay.accessibility ? "Specific features, stated plainly." : "Accessibility"}</h3>
        {stay.accessibility ? <p>{stay.accessibility}</p> : <p>{generalAccommodationAccess}</p>}
        {!stay.accessibility && stay.slug === "pool-villa" ? <p>{poolVillaAccess}</p> : null}
        <Link href="/accessibility" prefetch={false}>Review full accessibility information</Link>
      </section>

      <section className={styles.rates} aria-labelledby={`${stay.slug}-rates-title`} data-accommodation-rates>
        <div className={styles.ratesIntro}>
          <p className={styles.kicker}>All-in nightly accommodation rates</p>
          <h3 id={`${stay.slug}-rates-title`}>The season sets the nightly rate.</h3>
        </div>
        <dl>
          <div><dt>Green Season</dt><dd><strong>{formatPeso(stay.rates.green)}</strong><span>1 Jun–31 Oct</span></dd></div>
          <div><dt>High Season</dt><dd><strong>{formatPeso(stay.rates.high)}</strong><span>1 Nov–19 Dec · 6 Jan–31 May</span></dd></div>
          <div><dt>Festive Season</dt><dd><strong>{formatPeso(stay.rates.festive)}</strong><span>20 Dec–5 Jan</span></dd></div>
        </dl>
        <p>Each stay night is priced by the season containing that night. Optional services and any applicable child supplement are separate.</p>
      </section>

      <nav className={styles.actions} aria-label={`${stay.name} decisions`}>
        <Link className={styles.primaryAction} href="/plan-your-stay" prefetch={false}>See the static planning preview</Link>
        <Link href="/policies" prefetch={false}>Rates and policies</Link>
        <Link href="/stays" prefetch={false}>All accommodations</Link>
      </nav>
    </section>
  );
}
