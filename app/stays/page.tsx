import type { Metadata } from "next";
import { Suspense } from "react";
import { accommodations, formatPeso } from "@/content/accommodations";
import { ActionLink, Eyebrow, FactList, TextLink } from "@/components/Primitives";
import { MediaFrame } from "@/components/MediaFrame";
import { SiteShell } from "@/components/SiteShell";
import { StaySearchIsland } from "@/components/booking/StaySearchIsland";
import styles from "./stays.module.css";

export const metadata: Metadata = {
  title: "Stays",
  description: "Compare Dalisara's five fictional accommodation categories, from the shaded Grove Pavilion to Dalisara House.",
};

const placement = {
  "grove-pavilion": { band: "Inland shade", index: "01" },
  "family-pool-villa": { band: "Garden interval", index: "02" },
  "pool-villa": { band: "Garden interval", index: "03" },
  "shore-pavilion": { band: "Coastal edge", index: "04" },
  "dalisara-house": { band: "Coastal edge", index: "05" },
} as const;

const spatialStays = accommodations.slice().sort((left, right) =>
  placement[left.slug as keyof typeof placement].index.localeCompare(placement[right.slug as keyof typeof placement].index),
);

export default function StaysPage() {
  return (
    <SiteShell active="/stays">
      <main id="main-content">
        <header className={styles.opening} aria-labelledby="stays-title">
          <div className={styles.openingIntro}>
            <Eyebrow>32 accommodations · five distinct needs</Eyebrow>
            <h1 id="stays-title">Choose a relationship to the coast.</h1>
            <p>Begin with where each accommodation sits in Dalisara&apos;s qualitative inland-to-coast sequence. Then compare setting, scale, capacity, and rate.</p>
          </div>

          <div className={styles.crossSection} aria-label="Accommodation relationship from inland shade to coastal edge">
            <div className={styles.datum} aria-hidden="true"><span>Shade</span><span>Coast</span></div>
            <ol>
              <li className={styles.inland}>
                <div><span>Inland shade</span><small>The property begins within deeper grove cover.</small></div>
                <ul>{spatialStays.filter((stay) => placement[stay.slug as keyof typeof placement].band === "Inland shade").map((stay) => <li key={stay.slug}><TextLink href={`#${stay.slug}`}>{stay.name}</TextLink><small>{stay.location}</small></li>)}</ul>
              </li>
              <li className={styles.garden}>
                <div><span>Garden interval</span><small>Planted guest zones hold the transition toward the coast.</small></div>
                <ul>{spatialStays.filter((stay) => placement[stay.slug as keyof typeof placement].band === "Garden interval").map((stay) => <li key={stay.slug}><TextLink href={`#${stay.slug}`}>{stay.name}</TextLink><small>{stay.location}</small></li>)}</ul>
              </li>
              <li className={styles.coast}>
                <div><span>Coastal edge</span><small>Shore Line and outer anchors meet the western outlook.</small></div>
                <ul>{spatialStays.filter((stay) => placement[stay.slug as keyof typeof placement].band === "Coastal edge").map((stay) => <li key={stay.slug}><TextLink href={`#${stay.slug}`}>{stay.name}</TextLink><small>{stay.location}</small></li>)}</ul>
              </li>
            </ol>
            <p>This is a qualitative orientation cross-section, not a survey, measured plan, real location map, or live inventory view.</p>
          </div>
        </header>

        <Suspense fallback={<section className={styles.searchFallback}><h2>Search the five stays.</h2><p>Enter dates and age-band guest counts to evaluate local simulated availability.</p></section>}>
          <StaySearchIsland />
        </Suspense>

        <section className={styles.catalogue} aria-labelledby="catalogue-title">
          <header className={styles.catalogueHeading}>
            <Eyebrow>From desire to evaluation</Eyebrow>
            <h2 id="catalogue-title">Five types. Five distinct ways to settle in.</h2>
            <p>Every rate shown includes mandatory fictional taxes and service charges. Optional transfers, treatments, experiences, dining, and applicable child supplements remain separate.</p>
          </header>

          {spatialStays.map((stay) => (
            <article className={styles.stay} id={stay.slug} key={stay.slug}>
              <div className={styles.stayMedia}>
                <MediaFrame asset={stay.imageKey} ratio={stay.slug === "grove-pavilion" ? "portrait" : "landscape"} sizes="(max-width: 760px) 100vw, 64vw" />
                <span>{placement[stay.slug as keyof typeof placement].index} · {placement[stay.slug as keyof typeof placement].band}</span>
              </div>
              <div className={styles.stayCopy}>
                <Eyebrow>{stay.count} accommodations · {stay.location}</Eyebrow>
                <h3>{stay.name}</h3>
                <p className={styles.role}>{stay.summary}</p>
                <FactList items={[
                  { label: "Interior", value: `${stay.size} m²` },
                  { label: "Standard", value: stay.standardOccupancy },
                  { label: "Maximum", value: stay.maximumOccupancy },
                  { label: "Green Season", value: `from ${formatPeso(stay.rates.green)} / night` },
                ]} />
                <p className={styles.outdoor}><strong>Outdoor relationship:</strong> {stay.outdoor.join(" · ")}</p>
                <div className={styles.actions}>
                  <ActionLink href={`/stays/${stay.slug}`}>Explore {stay.name}</ActionLink>
                  <TextLink href="/accessibility">Accessibility information</TextLink>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className={styles.rateNote} aria-labelledby="rate-note-title">
          <div><Eyebrow>All-in means all-in</Eyebrow><h2 id="rate-note-title">One rate, clearly stated.</h2></div>
          <div><p>The approved nightly accommodation rate already includes all mandatory fictional taxes and service charges.</p><TextLink href="/policies">Read rates and stay policies</TextLink></div>
        </section>
      </main>
    </SiteShell>
  );
}
