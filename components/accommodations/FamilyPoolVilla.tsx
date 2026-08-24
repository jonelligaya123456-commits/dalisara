import type { Accommodation } from "@/content/types";
import { AccommodationDecision } from "./AccommodationDecision";
import { AccommodationImage } from "./AccommodationImage";
import styles from "./AccommodationFamily.module.css";

export function FamilyPoolVilla({ stay }: { stay: Accommodation }) {
  return (
    <main id="main-content" className={styles.page} data-wave2-route="family-pool-villa">
      <header className={styles.familyOpening} data-first-view>
        <div className={styles.familyIdentity}>
          <p className={styles.kicker}>{stay.location} · {stay.count} at Dalisara</p>
          <h1>{stay.name}</h1>
          <p className={styles.role}>{stay.role}</p>
          <p className={styles.summary}>{stay.summary}</p>
        </div>
        <dl className={styles.familyOpeningFacts}>
          <div><dt>Standard</dt><dd>{stay.standardOccupancy}</dd></div>
          <div><dt>Maximum</dt><dd>{stay.maximumOccupancy}</dd></div>
          <div><dt>Sleeping</dt><dd>{stay.bedding.slice(0, 2).join(" · ")}</dd></div>
        </dl>
        <AccommodationImage
          asset={stay.imageKey}
          className={styles.familyImage}
          sizes="(max-width: 720px) 100vw, (max-width: 1100px) 48vw, 42vw"
          priority
          decorative
        />
        <p className={styles.familyPoolFact}>{stay.outdoor.slice(0, 3).join(" · ")}</p>
      </header>

      <section
        className={styles.familyStory}
        aria-labelledby="family-story-title"
        data-accommodation-story
        data-story-composition="shared"
      >
        <div className={styles.familyStoryText}>
          <p className={styles.kicker}>Why this stay exists</p>
          <h2 id="family-story-title">{stay.summary}</h2>
        </div>
        <p>{stay.story}</p>
        <dl className={styles.familyStoryFacts}>
          <div><dt>Standard</dt><dd>{stay.standardOccupancy}</dd></div>
          <div><dt>Sleeping</dt><dd>{stay.bedding.slice(0, 2).join(" · ")}</dd></div>
        </dl>
      </section>

      <AccommodationDecision stay={stay} variant="family" />
    </main>
  );
}
