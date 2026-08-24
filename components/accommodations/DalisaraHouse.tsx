import type { Accommodation } from "@/content/types";
import { AccommodationDecision } from "./AccommodationDecision";
import { AccommodationImage } from "./AccommodationImage";
import styles from "./AccommodationFamily.module.css";

export function DalisaraHouse({ stay }: { stay: Accommodation }) {
  return (
    <main id="main-content" className={styles.page} data-wave2-route="dalisara-house">
      <header className={styles.houseOpening} data-first-view>
        <div className={styles.houseIdentity}>
          <p className={styles.kicker}>{stay.location} · {stay.count} at Dalisara</p>
          <h1>{stay.name}</h1>
          <p className={styles.role}>{stay.role}</p>
          <p className={styles.summary}>{stay.summary}</p>
        </div>
        <dl className={styles.houseOpeningFacts}>
          <div><dt>Interior</dt><dd><strong>{stay.size}</strong><span>m² plus outdoor space</span></dd></div>
          <div><dt>Maximum</dt><dd>{stay.maximumOccupancy}</dd></div>
          <div><dt>Location</dt><dd>{stay.location}</dd></div>
        </dl>
        <AccommodationImage
          asset={stay.imageKey}
          className={styles.houseImage}
          sizes="100vw"
          priority
          decorative
        />
      </header>

      <section
        className={styles.houseStory}
        aria-labelledby="house-story-title"
        data-accommodation-story
        data-story-composition="scale"
      >
        <div className={styles.houseStoryText}>
          <p className={styles.kicker}>Why this stay exists</p>
          <h2 id="house-story-title">{stay.summary}</h2>
        </div>
        <dl className={styles.houseStoryScale}>
          <div>
            <dt>Interior</dt>
            <dd><strong>{stay.size}</strong><span>m² plus outdoor space</span></dd>
          </div>
        </dl>
        <p>{stay.story}</p>
      </section>

      <AccommodationDecision stay={stay} variant="house" />
    </main>
  );
}
