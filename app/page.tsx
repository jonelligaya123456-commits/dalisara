import type { Metadata } from "next";
import { accommodations, formatPeso } from "@/content/accommodations";
import { brand } from "@/content/brand";
import { experiences } from "@/content/hospitality";
import { HomeSignature } from "@/components/home/HomeSignature";
import { MediaFrame } from "@/components/MediaFrame";
import { ActionLink, Eyebrow, TextLink, TruthNotice } from "@/components/Primitives";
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
            <h1 id="arrival-title">The coast,<br />at a slower measure.</h1>
            <p>{brand.promise} Thirty-two accommodations move from a shaded inland grove toward a broad western shore.</p>
            <div className={styles.arrivalLinks}>
              <ActionLink href="/stays">Find your place to stay</ActionLink>
              <TextLink href="/getting-here">Consider the journey</TextLink>
            </div>
            <dl className={styles.arrivalMeta} aria-label="Property summary">
              <div><dt>Scale</dt><dd>32 accommodations</dd></div>
              <div><dt>Setting</dt><dd>San Vicente context, Palawan</dd></div>
              <div><dt>Status</dt><dd>Fictional concept</dd></div>
            </dl>
          </div>
          <div className={styles.arrivalImage}>
            <MediaFrame asset="horizon" ratio="portrait" priority sizes="(max-width: 760px) 100vw, 50vw" />
            <p>The western horizon, approached through grove and garden.</p>
          </div>
        </section>

        <HomeSignature />

        <section className={styles.stays} aria-labelledby="home-stays-title">
          <header>
            <Eyebrow>Five relationships to place</Eyebrow>
            <h2 id="home-stays-title">Settle into shade, garden, pool, or shore.</h2>
            <p>Each accommodation type changes the distance, outlook, outdoor room, and way a stay meets the coast.</p>
          </header>
          <ol>
            {accommodations.map((stay, index) => (
              <li key={stay.slug}>
                <span className={styles.stayIndex}>{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.stayThumb}>
                  <MediaFrame asset={stay.imageKey} ratio="practical" sizes="(max-width: 720px) 100vw, 180px" />
                </div>
                <div className={styles.stayInfo}>
                  <h3>{stay.name}</h3>
                  <p>{stay.role}</p>
                </div>
                <dl>
                  <div><dt>Interior</dt><dd>{stay.size} m²</dd></div>
                  <div><dt>Green Season</dt><dd>from {formatPeso(stay.rates.green)}</dd></div>
                </dl>
                <TextLink href={`/stays/${stay.slug}`}>View stay</TextLink>
              </li>
            ))}
          </ol>
          <ActionLink href="/stays">Compare all accommodations</ActionLink>
        </section>

        <section className={styles.table} aria-labelledby="home-table-title">
          <div className={styles.tableImage}>
            <MediaFrame asset="dining" ratio="portrait" sizes="(max-width: 760px) 100vw, 44vw" />
            <p className={styles.tableAside}>The social heart sits between grove and shore: close enough to gather, quiet enough to leave.</p>
          </div>
          <div className={styles.tableCopy}>
            <Eyebrow>Hospitality, edited</Eyebrow>
            <h2 id="home-table-title">One kitchen. One bar. A table in the garden.</h2>
            <p>The Shore Kitchen is the everyday centre, serving contemporary Filipino coastal cooking. Canopy Bar gathers the late afternoon. Garden Table offers private dining for two to eight from the same culinary point of view.</p>
            <TextLink href="/dining">Come to the table</TextLink>
          </div>
        </section>

        <section className={styles.conditions} aria-labelledby="home-conditions-title">
          <MediaFrame asset="rain" ratio="landscape" sizes="(max-width: 760px) 100vw, 62vw" />
          <div className={styles.conditionsCopy}>
            <Eyebrow>Seasonal honesty</Eyebrow>
            <h2 id="home-conditions-title">Let the conditions shape the day.</h2>
            <p>Rain, cloud, changing sea conditions, and shaded hours belong to this coast. Six signature experiences stay deliberately small and make their conditions visible.</p>
            <ul>{experiences.slice(0, 3).map((experience) => <li key={experience.name}>{experience.name}</li>)}</ul>
            <TextLink href="/experiences" inverse>Follow the day</TextLink>
          </div>
        </section>

        <section className={styles.journey} aria-labelledby="home-journey-title">
          <div><Eyebrow>The considered journey</Eyebrow><h2 id="home-journey-title">A less familiar coast deserves clearer planning.</h2></div>
          <div>
            <p>Puerto Princesa is the most reliable planning gateway for this concept. Current overland guidance is approximately 2.5–4 hours, depending on vehicle and conditions. Direct San Vicente air service is date-sensitive.</p>
            <TextLink href="/getting-here">See routes and transfer guidance</TextLink>
          </div>
        </section>

        <section className={styles.plan} aria-labelledby="home-plan-title">
          <div><Eyebrow>From atmosphere to precision</Eyebrow><h2 id="home-plan-title">Make the stay legible.</h2></div>
          <div>
            <p>Review category differences, seasonal rates, occupancy, inclusions, and policy before entering the calm booking journey.</p>
            <ActionLink href="/plan-your-stay">Plan a stay</ActionLink>
            <TruthNotice>Dalisara is a fictional resort concept. The planning journey is a portfolio simulation; availability is not checked and no reservation or payment is created.</TruthNotice>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
