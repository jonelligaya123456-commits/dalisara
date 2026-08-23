import type { Metadata } from "next";
import Link from "next/link";
import { ShoreFrame } from "@/components/phase10b/shore/ShoreFrame";
import { accommodations, formatPeso } from "@/content/accommodations";
import { mediaAssets } from "@/content/media";
import styles from "./shore.module.css";

export const metadata: Metadata = {
  title: "Shore Pavilion — Phase 10B prototype",
  description: "An isolated local Dalisara accommodation-detail prototype.",
  robots: { index: false, follow: false },
};

function requireShorePavilion() {
  const match = accommodations.find((stay) => stay.slug === "shore-pavilion");
  if (!match) throw new Error("Authoritative Shore Pavilion content is unavailable.");
  return match;
}

const shore = requireShorePavilion();

const sequenceLinks = [
  ["shore-approach", "Approach"],
  ["shore-room", "Room"],
  ["shore-threshold", "Threshold"],
  ["shore-water", "Terrace + water"],
  ["shore-edge", "Shore"],
  ["shore-horizon", "Horizon"],
] as const;

export default function Phase10BShorePavilionPage() {
  return (
    <main
      id="main-content"
      className={styles.page}
      data-phase10b-route="shore-pavilion"
      data-mode-primary="immerse"
      data-mode-supporting="orient"
    >
      <header className={styles.arrival} data-shore-stage="orientation">
        <p className={styles.kicker}>Shore Line · T1 Immerse</p>
        <h1>
          <span>Shore</span>
          <span>Pavilion</span>
        </h1>
        <div className={styles.arrivalCopy}>
          <p>{shore.role}</p>
          <p>{shore.summary}</p>
        </div>
        <span className={styles.coastalDatum} aria-hidden="true" />
      </header>

      <section className={styles.orientation} aria-labelledby="shore-location-title" data-linear-alternative>
        <div className={styles.locationCopy}>
          <p className={styles.kicker}>You are here</p>
          <h2 id="shore-location-title">Shore Line</h2>
          <p>
            Ten Shore Pavilions occupy Dalisara&apos;s western guest edge, nearest
            the coast and behind the public shoreline. This is qualitative
            orientation inside a fictional, not-to-scale property—not a map,
            coordinate, survey, or parcel claim.
          </p>
        </div>
        <ol className={styles.placePath} aria-label="Qualitative route from arrival to the Shore Pavilion">
          <li><span>Arrival</span><small>inland shade</small></li>
          <li><span>Social heart</span><small>shared gathering</small></li>
          <li aria-current="location"><span>Shore Line</span><small>you are here</small></li>
          <li><span>Coast</span><small>public shoreline</small></li>
        </ol>
      </section>

      <nav className={styles.jumpNav} aria-label="Shore Pavilion sequence">
        <p>Move through the pavilion</p>
        <ol>
          {sequenceLinks.map(([id, label], index) => (
            <li key={id}>
              <Link href={`#${id}`}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {label}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <aside className={styles.proxyNote} aria-label="Prototype image limitation">
        <strong>Prototype image note</strong>
        <p>
          The approved library does not contain a matched approach-to-horizon
          Shore sequence. Repeated crops and environmental views below are
          composition proxies, not separate documentary views of a built
          accommodation.
        </p>
      </aside>

      <div className={styles.sequence} aria-label="Shore Pavilion spatial sequence">
        <section
          id="shore-approach"
          className={`${styles.stage} ${styles.approach}`}
          aria-labelledby="shore-approach-title"
          data-shore-stage="approach"
        >
          <div className={styles.stageCopy}>
            <p className={styles.step}>01 · Approach</p>
            <h2 id="shore-approach-title">The roofline arrives before the view.</h2>
            <p>
              Shade and a low threshold establish shelter first. The coast is
              registered through changing light rather than presented as an
              immediate spectacle.
            </p>
          </div>
          <ShoreFrame
            asset={mediaAssets.arrivalThreshold}
            className={`${styles.frame} ${styles.eaveFrame}`}
            sizes="(max-width: 760px) 100vw, 68vw"
          />
        </section>

        <section
          id="shore-room"
          className={`${styles.stage} ${styles.room}`}
          aria-labelledby="shore-room-title"
          data-shore-stage="room"
        >
          <div className={styles.stageCopy}>
            <p className={styles.step}>02 · Room</p>
            <h2 id="shore-room-title">A quiet interior holds the weather close.</h2>
            <p>{shore.story}</p>
            <dl className={styles.inlineFacts}>
              <div><dt>Interior</dt><dd>{shore.size} m² plus outdoor space</dd></div>
              <div><dt>Standard</dt><dd>{shore.standardOccupancy}</dd></div>
              <div><dt>Maximum</dt><dd>{shore.maximumOccupancy}</dd></div>
            </dl>
          </div>
          <ShoreFrame
            asset={mediaAssets.interior}
            className={`${styles.frame} ${styles.jambFrame}`}
            sizes="(max-width: 760px) 92vw, 48vw"
          />
        </section>

        <section
          id="shore-threshold"
          className={`${styles.stage} ${styles.threshold}`}
          aria-labelledby="shore-threshold-title"
          data-shore-stage="threshold"
        >
          <div className={styles.stageCopy}>
            <p className={styles.step}>03 · Threshold</p>
            <h2 id="shore-threshold-title">The room ends gradually.</h2>
            <p>
              Large openings lead to a deep covered terrace. A jamb and low
              sill keep architecture perceptible while the environmental field
              begins to widen.
            </p>
          </div>
          <ShoreFrame
            asset={mediaAssets.interior}
            className={`${styles.frame} ${styles.sillFrame}`}
            sizes="(max-width: 760px) 100vw, 72vw"
            decorative
          />
        </section>

        <section
          id="shore-water"
          className={`${styles.stage} ${styles.water}`}
          aria-labelledby="shore-water-title"
          data-shore-stage="terrace-water"
        >
          <div className={styles.stageCopy}>
            <p className={styles.step}>04 · Terrace / water</p>
            <h2 id="shore-water-title">Open air becomes the second room.</h2>
            <p>
              The deep covered terrace holds an outdoor lounge and a short path
              toward the coastal access route. Water is an outlook and shoreline
              relationship here: a Shore Pavilion does not include a private pool.
            </p>
          </div>
          <ShoreFrame
            asset={mediaAssets.rain}
            className={`${styles.frame} ${styles.waterlineFrame}`}
            sizes="100vw"
          />
        </section>

        <section
          id="shore-edge"
          className={`${styles.stage} ${styles.shore}`}
          aria-labelledby="shore-edge-title"
          data-shore-stage="shore"
        >
          <div className={styles.stageCopy}>
            <p className={styles.step}>05 · Shore</p>
            <h2 id="shore-edge-title">The path reaches the coast, not ownership.</h2>
            <p>
              The pavilion sits closest to Dalisara&apos;s coastal access. The
              shoreline remains public, and this fictional resort concept makes
              no claim of private beach ownership.
            </p>
          </div>
          <ShoreFrame
            asset={mediaAssets.rain}
            className={`${styles.frame} ${styles.shoreFrame}`}
            sizes="(max-width: 760px) 100vw, 58vw"
            decorative
          />
        </section>

        <section
          id="shore-horizon"
          className={`${styles.stage} ${styles.horizon}`}
          aria-labelledby="shore-horizon-title"
          data-shore-stage="horizon"
        >
          <div className={styles.stageCopy}>
            <p className={styles.step}>06 · Horizon</p>
            <h2 id="shore-horizon-title">The final aperture is weather, water, and distance.</h2>
            <p>
              The approved outlook is sea-facing or coast-filtered depending on
              planting. The release is broad, but never promised as identical
              from every pavilion.
            </p>
          </div>
          <ShoreFrame
            asset={mediaAssets.horizon}
            className={`${styles.frame} ${styles.horizonFrame}`}
            sizes="100vw"
          />
        </section>
      </div>

      <section className={styles.decision} aria-labelledby="shore-decision-title">
        <div className={styles.decisionIntro}>
          <p className={styles.kicker}>The decision, made literal</p>
          <h2 id="shore-decision-title">Shore Pavilion at a glance.</h2>
          <p>
            Approximate interior area is a fictional guest-area figure for this
            portfolio concept, not a real survey or building measurement.
          </p>
        </div>

        <dl className={styles.factGrid}>
          <div><dt>Interior</dt><dd>{shore.size} m² plus outdoor space</dd></div>
          <div><dt>Location</dt><dd>{shore.location}</dd></div>
          <div><dt>Outlook</dt><dd>{shore.outlook}</dd></div>
          <div><dt>Standard occupancy</dt><dd>{shore.standardOccupancy}</dd></div>
          <div><dt>Maximum occupancy</dt><dd>{shore.maximumOccupancy}</dd></div>
          <div><dt>Bedding</dt><dd>{shore.bedding.join(" · ")}</dd></div>
        </dl>

        <div className={styles.practicalGrid}>
          <section aria-labelledby="shore-outdoor-title">
            <h3 id="shore-outdoor-title">Outside the room</h3>
            <ul>{shore.outdoor.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section aria-labelledby="shore-bath-title">
            <h3 id="shore-bath-title">Bath</h3>
            <ul>{shore.bath.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section aria-labelledby="shore-features-title">
            <h3 id="shore-features-title">Included room features</h3>
            <ul>{shore.amenities.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        <section className={styles.accessNote} aria-labelledby="shore-access-title">
          <p className={styles.kicker}>Accessibility</p>
          <h3 id="shore-access-title">No designated accessible Shore configuration is claimed.</h3>
          <p>
            The approved programme places its two accessible configurations in
            the Grove Pavilion and Family Pool Villa categories. Some Shore
            Pavilion routes include small level changes not intended for
            independent wheelchair use.
          </p>
          <Link href="/accessibility">Review complete accessibility information</Link>
        </section>

        <section className={styles.rates} aria-labelledby="shore-rates-title">
          <div>
            <p className={styles.kicker}>All-in nightly accommodation rates</p>
            <h3 id="shore-rates-title">Season changes the rate, not the room.</h3>
          </div>
          <dl>
            <div><dt>Green Season</dt><dd><strong>{formatPeso(shore.rates.green)}</strong><span>1 Jun–31 Oct</span></dd></div>
            <div><dt>High Season</dt><dd><strong>{formatPeso(shore.rates.high)}</strong><span>1 Nov–19 Dec · 6 Jan–31 May</span></dd></div>
            <div><dt>Festive Season</dt><dd><strong>{formatPeso(shore.rates.festive)}</strong><span>20 Dec–5 Jan</span></dd></div>
          </dl>
          <p>
            Each night uses the season containing that night. Optional services
            and any applicable child supplement remain separate.
          </p>
        </section>

        <nav className={styles.actions} aria-label="Shore Pavilion decisions">
          <Link className={styles.primaryAction} href="/stays">Check dates and availability</Link>
          <Link href="/policies">Review rates and policies</Link>
          <Link href="/__phase10b/stays">Return to the prototype stay comparison</Link>
        </nav>
      </section>
    </main>
  );
}
