import type { Metadata } from "next";
import { accommodations, formatPeso } from "@/content/accommodations";
import { brand } from "@/content/brand";
import { experiences } from "@/content/hospitality";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, TextLink, TruthNotice } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "The coast, at a slower measure",
  description: "Explore Dalisara, a fictional 32-accommodation coastal retreat concept in the San Vicente context of Palawan.",
};

export default function HomePage() {
  return (
    <SiteShell>
      <main id="main-content">
        <section className={styles.arrival} aria-labelledby="arrival-title">
          <div className={styles.arrivalCopy}>
            <Eyebrow>{brand.category}</Eyebrow>
            <h1 id="arrival-title">{brand.line}</h1>
            <p>{brand.promise} Thirty-two accommodations move from a shaded inland grove toward a broad western shore.</p>
            <div className={styles.arrivalLinks}>
              <TextLink href="/stays">Find your place to stay</TextLink>
              <TextLink href="/getting-here">Consider the journey</TextLink>
            </div>
          </div>
          <MediaFrame asset="horizon" ratio="horizon" priority sizes="100vw" />
          <p className={styles.imageTruth}>Fictional Dalisara property image. <a href="/project-note">About the concept</a></p>
        </section>

        <section className={styles.measure} aria-labelledby="measure-title">
          <div className={styles.measureHeading}>
            <Eyebrow>The slower measure</Eyebrow>
            <h2 id="measure-title">Shade first. The horizon later.</h2>
          </div>
          <div className={styles.measureCopy}>
            <p>Dalisara begins at a quiet arrival court, passes through grove and garden, and reveals the coast gradually. The resort stays predominantly single-level, with walking as the primary way through the property.</p>
            <p>Luxury here is spatial generosity, considered food, a small set of meaningful experiences, warm service, and the confidence to leave some hours unprogrammed.</p>
            <TextLink href="/about">Read the property story</TextLink>
          </div>
          <MediaFrame asset="groveWalk" ratio="portrait" sizes="(max-width: 760px) 100vw, 36vw" />
        </section>

        <section className={styles.stays} aria-labelledby="stays-title">
          <header>
            <Eyebrow>Five ways to settle in</Eyebrow>
            <h2 id="stays-title">Choose the relationship to the coast.</h2>
            <p>Garden shade, coastal proximity, a private pool, proper family space, or the widest shared residence.</p>
          </header>
          <ol className={styles.stayIndex}>
            {accommodations.map((stay, index) => (
              <li key={stay.slug}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{stay.name}</h3>
                  <p>{stay.summary}</p>
                </div>
                <dl>
                  <div><dt>Interior</dt><dd>{stay.size} m²</dd></div>
                  <div><dt>Green Season</dt><dd>from {formatPeso(stay.rates.green)}</dd></div>
                </dl>
                <TextLink href={`/stays/${stay.slug}`}>View stay</TextLink>
              </li>
            ))}
          </ol>
          <TextLink href="/stays">Compare all accommodations</TextLink>
        </section>

        <section className={styles.hospitality} aria-labelledby="hospitality-title">
          <MediaFrame asset="dining" ratio="portrait" sizes="(max-width: 760px) 100vw, 42vw" />
          <div>
            <Eyebrow>Hospitality, edited</Eyebrow>
            <h2 id="hospitality-title">One kitchen. One bar. A table in the garden.</h2>
            <p>The Shore Kitchen is the everyday centre, serving contemporary Filipino coastal cooking. Canopy Bar gathers the late afternoon. Garden Table offers private dining for two to eight from the same culinary point of view.</p>
            <TextLink href="/dining">Come to the table</TextLink>
          </div>
        </section>

        <section className={styles.weather} aria-labelledby="weather-title">
          <div className={styles.weatherText}>
            <Eyebrow>Seasonal honesty</Eyebrow>
            <h2 id="weather-title">The coast changes. The plan can change with it.</h2>
            <p>Rain, cloud, changing sea conditions, and shaded hours are part of this place. Six signature experiences stay deliberately small and make their conditions visible.</p>
            <ul>
              {experiences.slice(0, 3).map((experience) => <li key={experience.name}>{experience.name}</li>)}
            </ul>
            <TextLink href="/experiences" inverse>Explore all six experiences</TextLink>
          </div>
          <MediaFrame asset="rain" ratio="landscape" sizes="(max-width: 760px) 100vw, 58vw" />
        </section>

        <section className={styles.journey} aria-labelledby="journey-title">
          <div>
            <Eyebrow>The considered journey</Eyebrow>
            <h2 id="journey-title">A less familiar coast deserves clearer planning.</h2>
          </div>
          <div>
            <p>Puerto Princesa is the most reliable planning gateway for this concept. Current overland guidance is approximately 2.5–4 hours, depending on vehicle and conditions. Direct San Vicente air service is date-sensitive.</p>
            <TextLink href="/getting-here">See routes and transfer guidance</TextLink>
          </div>
        </section>

        <section className={styles.plan} aria-labelledby="plan-title">
          <div>
            <Eyebrow>Progressive precision</Eyebrow>
            <h2 id="plan-title">From atmosphere to a clear stay.</h2>
            <p>Review category differences, all-in seasonal rates, occupancy, inclusions, and policy before any future booking step.</p>
          </div>
          <div className={styles.planAction}>
            <TextLink href="/plan-your-stay">Plan a stay</TextLink>
            <TruthNotice>Dalisara is a fictional resort concept. The planning journey is a portfolio simulation; availability is not checked and no reservation or payment is created.</TruthNotice>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
