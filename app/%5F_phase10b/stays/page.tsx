import type { Metadata } from "next";
import { accommodations, formatPeso } from "@/content/accommodations";
import { mediaAssets } from "@/content/media";
import {
  Phase10BStayExplorer,
  type Phase10BStay,
} from "@/components/phase10b/stays/Phase10BStayExplorer";
import styles from "./stays.module.css";

export const metadata: Metadata = {
  title: "Phase 10B Stays prototype",
  description:
    "A private, noindex Dalisara prototype testing qualitative property orientation and accommodation comparison.",
  robots: { index: false, follow: false },
};

const placementBySlug = {
  "grove-pavilion": { band: "inland", order: 1 },
  "family-pool-villa": { band: "garden", order: 2 },
  "pool-villa": { band: "garden", order: 3 },
  "shore-pavilion": { band: "coast", order: 4 },
  "dalisara-house": { band: "coast", order: 5 },
} as const satisfies Record<
  string,
  { band: Phase10BStay["band"]; order: number }
>;

const stays: Phase10BStay[] = accommodations
  .map((stay) => {
    const placement = placementBySlug[stay.slug as keyof typeof placementBySlug];
    const media = mediaAssets[stay.imageKey];

    return {
      order: placement.order,
      data: {
        slug: stay.slug,
        name: stay.name,
        band: placement.band,
        location: stay.location,
        role: stay.role,
        summary: stay.summary,
        size: `${stay.size} m² interior`,
        standardOccupancy: stay.standardOccupancy,
        maximumOccupancy: stay.maximumOccupancy,
        outlook: stay.outlook,
        bedding: stay.bedding,
        outdoor: stay.outdoor,
        accessibility: stay.accessibility ?? null,
        greenRate: `from ${formatPeso(stay.rates.green)} / night`,
        image: {
          id: media.id,
          src: media.src,
          alt: media.alt,
        },
      },
    };
  })
  .sort((left, right) => left.order - right.order)
  .map(({ data }) => data);

export default function Phase10BStaysPage() {
  return (
    <main id="main-content" className={styles.main}>
      <header className={styles.intro}>
        <div className={styles.modeLine}>
          <span>T4 · Orient</span>
          <span aria-hidden="true">→</span>
          <span>T3 · Relate</span>
        </div>
        <div className={styles.introGrid}>
          <h1>Choose a relationship to the coast.</h1>
          <div>
            <p className={styles.lead}>
              Begin with where each accommodation sits in Dalisara&apos;s
              qualitative inland-to-coast sequence. Then compare the setting,
              architecture, outlook, capacity, and rate that shape the stay.
            </p>
          </div>
        </div>
      </header>

      <Phase10BStayExplorer stays={stays} />

      <p className={styles.boundary}>
        This is an orientation cross-section, not a survey, measured
        plan, real location map, or live inventory view.
      </p>

      <aside className={styles.proxyNotice} aria-labelledby="proxy-image-title">
        <p id="proxy-image-title">Prototype image boundary</p>
        <p>
          This study reuses the current approved Dalisara portfolio image
          library as visual proxies. Shared imagery does not claim that
          accommodation categories are architecturally identical, and it is
          not evidence of a real operating property.
        </p>
      </aside>
    </main>
  );
}
