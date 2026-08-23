import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/content/brand";
import { mediaAssets } from "@/content/media";
import { HomeExperience } from "@/components/phase10b/home/HomeExperience";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Home geography-to-place prototype",
  description:
    "A private Phase 10B prototype testing Dalisara's property-to-coast signature transition.",
  robots: { index: false, follow: false },
};

const orientationZones = [
  ["A · Arrival Grove", "Screened vehicle arrival, reception, lounge, transfer drop-off, and primary buggy point."],
  ["B · Grove Quarter", "Eight Grove Pavilions, quiet paths, and an accessible accommodation route."],
  ["C · Family Garden", "Six Family Pool Villas with planted separation near the main pool and restaurant."],
  ["D · Social Heart", "Shore Kitchen, Canopy Bar, Garden Table, Main Pool, and shaded seating."],
  ["E · Shore Line", "Ten Shore Pavilions and pedestrian paths toward public beach access."],
  ["F · Pool Villa Garden", "Six adults-only Pool Villas in the quieter north-western garden."],
  ["G · Quiet North", "Wellness House, Movement Pavilion, fitness room, and quiet courtyard."],
  ["H · Dalisara Houses", "Two separated outer coastal anchors for larger parties."],
  ["I · Service Edge", "Screened non-public receiving, staff, housekeeping, waste, plant, and utility functions."],
] as const;

export default async function Phase10BHomePage({
  searchParams,
}: {
  searchParams: Promise<{ engine?: string; renderer?: string }>;
}) {
  const parameters = await searchParams;
  const assets = {
    approach: mediaAssets.arrivalThreshold,
    grove: mediaAssets.groveWalk,
    horizon: mediaAssets.horizon,
  };

  return (
    <main id="main-content" className={styles.page}>
      <header className={styles.arrival}>
        <div className={styles.modeLine}>
          <span>T4 · Orient</span>
          <span aria-hidden="true">→</span>
          <span>T1 · Immerse</span>
        </div>
        <div className={styles.arrivalGrid}>
          <div>
            <p className={styles.category}>{brand.category}</p>
            <h1>Understand the path.<br />Enter the coast.</h1>
          </div>
          <div className={styles.arrivalCopy}>
            <p>{brand.promise} The property begins inland, passes through grove and garden, and opens gradually toward the western horizon.</p>
            <p className={styles.boundary}>Fictional property orientation · qualitative relationships only · not a survey, route map, or representation of a real operating resort.</p>
          </div>
        </div>
      </header>

      <HomeExperience
        assets={assets}
        initialEngine={parameters.engine === "b" ? "b" : "a"}
        forceRendererFailure={parameters.renderer === "fail"}
      />

      <section className={styles.linear} aria-labelledby="home-linear-title">
        <header>
          <p>Complete linear orientation</p>
          <h2 id="home-linear-title">Nine zones, in normal reading order.</h2>
          <span>The spatial scene enhances this list. It never replaces the geography, relationships, or route choices.</span>
        </header>
        <ol>
          {orientationZones.map(([name, description]) => (
            <li key={name}>
              <strong>{name}</strong>
              <span>{description}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.release} aria-labelledby="home-release-title">
        <div>
          <p>From atmosphere to evaluation</p>
          <h2 id="home-release-title">The horizon is an arrival—not a stopping point.</h2>
        </div>
        <div>
          <p>Once the property has become legible, the experience becomes calmer and more precise: compare where to stay, imagine the rhythm of a day, or follow one room all the way to shore.</p>
          <nav aria-label="Continue from the Home prototype">
            <Link href="/__phase10b/stays" prefetch={false}>Compare stays</Link>
            <Link href="/__phase10b/experiences" prefetch={false}>Follow the day</Link>
            <Link href="/__phase10b/shore-pavilion" prefetch={false}>Enter Shore Pavilion</Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
