import type { Metadata } from "next";
import { Suspense } from "react";
import { accommodations, formatPeso } from "@/content/accommodations";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, FactList, PageIntro, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import { StaySearchIsland } from "@/components/booking/StaySearchIsland";
import styles from "./stays.module.css";

export const metadata: Metadata = {
  title: "Stays",
  description: "Compare Dalisara's five fictional accommodation categories, from the shaded Grove Pavilion to Dalisara House.",
};

export default function StaysPage() {
  return (
    <SiteShell active="/stays">
      <main id="main-content">
        <PageIntro eyebrow="32 accommodations · five distinct needs" title="A place for the way you stay." lead="Five categories move from garden privacy and coastal proximity to private-pool, family, and shared-residence stays." align="offset" />

        <Suspense fallback={<section className={styles.searchFallback}><h2>Search the five stays.</h2><p>Enter dates and age-band guest counts to evaluate local simulated availability.</p></section>}>
          <StaySearchIsland />
        </Suspense>

        <section className={styles.orientation} aria-labelledby="orientation-title">
          <div>
            <Eyebrow>Grove to shore</Eyebrow>
            <h2 id="orientation-title">Location is part of the choice.</h2>
          </div>
          <div className={styles.orientationCopy}><p>Arrival and Grove accommodations begin inland in deeper shade. Family villas sit close to the social heart.</p><p>Shore Pavilions move nearest the coast, while Pool Villas occupy a quieter north-western garden. Dalisara Houses anchor the outer guest zones.</p></div>
        </section>

        <section className={styles.catalogue} aria-label="Accommodation categories">
          {accommodations.map((stay, index) => (
            <article className={styles.stay} key={stay.slug}>
              <div className={styles.stayMedia}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <MediaFrame asset={stay.imageKey} ratio={index % 3 === 0 ? "portrait" : "landscape"} sizes="(max-width: 760px) 100vw, 58vw" />
              </div>
              <div className={styles.stayCopy}>
                <Eyebrow>{stay.count} accommodations · {stay.location}</Eyebrow>
                <h2>{stay.name}</h2>
                <p className={styles.role}>{stay.summary}</p>
                <FactList items={[
                  { label: "Interior", value: `${stay.size} m²` },
                  { label: "Standard", value: stay.standardOccupancy },
                  { label: "Maximum", value: stay.maximumOccupancy },
                  { label: "Green Season", value: `from ${formatPeso(stay.rates.green)}` },
                ]} />
                <p className={styles.bedding}>{stay.bedding.join(" · ")}</p>
                <TextLink href={`/stays/${stay.slug}`}>Explore {stay.name}</TextLink>
              </div>
            </article>
          ))}
        </section>

        <section className={styles.rateNote} aria-labelledby="rate-note-title">
          <div>
            <Eyebrow>All-in means all-in</Eyebrow>
            <h2 id="rate-note-title">Rates shown without a mandatory-fee reveal.</h2>
          </div>
          <div>
            <p>The approved nightly accommodation rate already includes all mandatory fictional taxes and service charges. Optional transfers, treatments, experiences, dining, and applicable child supplements remain separate.</p>
            <TextLink href="/policies">Read rates and stay policies</TextLink>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
