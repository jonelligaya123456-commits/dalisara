import type { Accommodation } from "@/content/types";
import { AccommodationDecision } from "./AccommodationDecision";
import { AccommodationImage } from "./AccommodationImage";
import styles from "./AccommodationFamily.module.css";

export function PoolVilla({ stay }: { stay: Accommodation }) {
  return (
    <main id="main-content" className={styles.page} data-wave2-route="pool-villa">
      <header className={styles.poolOpening} data-first-view>
        <AccommodationImage
          asset={stay.imageKey}
          className={styles.poolImage}
          sizes="(max-width: 720px) 100vw, (max-width: 1100px) 58vw, 64vw"
          priority
        />
        <div className={styles.poolIdentity}>
          <p className={styles.kicker}>{stay.location} · {stay.count} at Dalisara</p>
          <h1>{stay.name}</h1>
          <p className={styles.role}>{stay.role}</p>
          <p className={styles.summary}>{stay.summary}</p>
        </div>
        <dl className={styles.poolOpeningFacts}>
          <div><dt>Outdoor space</dt><dd>{stay.outdoor.join(" · ")}</dd></div>
          <div><dt>Standard</dt><dd>{stay.standardOccupancy}</dd></div>
          <div><dt>Outlook</dt><dd>{stay.outlook}</dd></div>
        </dl>
      </header>

      <section
        className={styles.poolStory}
        aria-labelledby="pool-story-title"
        data-accommodation-story
        data-story-composition="waterline"
      >
        <div className={styles.poolStoryHeader}>
          <p className={styles.kicker}>Why this stay exists</p>
          <p className={styles.poolStoryWater}>{stay.outdoor.join(" · ")}</p>
        </div>
        <h2 id="pool-story-title">{stay.summary}</h2>
        <p>{stay.story}</p>
      </section>

      <AccommodationDecision stay={stay} variant="pool" />
    </main>
  );
}
