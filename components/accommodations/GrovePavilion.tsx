import type { Accommodation } from "@/content/types";
import { AccommodationDecision } from "./AccommodationDecision";
import { AccommodationImage } from "./AccommodationImage";
import styles from "./AccommodationFamily.module.css";

export function GrovePavilion({ stay }: { stay: Accommodation }) {
  return (
    <main id="main-content" className={styles.page} data-wave2-route="grove-pavilion">
      <header className={styles.groveOpening} data-first-view>
        <div className={styles.groveIdentity}>
          <p className={styles.kicker}>{stay.location} · {stay.count} at Dalisara</p>
          <h1>{stay.name}</h1>
        </div>
        <div className={styles.groveOpeningCopy}>
          <p className={styles.role}>{stay.role}</p>
          <p className={styles.summary}>{stay.summary}</p>
        </div>
        <AccommodationImage
          asset={stay.imageKey}
          className={styles.groveImage}
          sizes="(max-width: 700px) 32vw, (max-width: 1020px) 52vw, 38vw"
          priority
        />
        <dl className={styles.groveOpeningFacts}>
          <div><dt>Outlook</dt><dd>{stay.outlook}</dd></div>
          <div><dt>Interior</dt><dd>{stay.size} m² plus outdoor space</dd></div>
          <div><dt>Standard</dt><dd>{stay.standardOccupancy}</dd></div>
        </dl>
        <span className={styles.groveShade} aria-hidden="true" />
      </header>

      <section
        className={styles.groveStory}
        aria-labelledby="grove-story-title"
        data-accommodation-story
        data-story-composition="contained"
      >
        <div>
          <p className={styles.kicker}>Why this stay exists</p>
          <h2 id="grove-story-title">{stay.role}</h2>
        </div>
        <p>{stay.story}</p>
      </section>

      <AccommodationDecision stay={stay} variant="grove" />
    </main>
  );
}
