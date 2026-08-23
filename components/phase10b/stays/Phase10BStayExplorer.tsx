"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./StayExplorer.module.css";

export type Phase10BStay = {
  slug: string;
  name: string;
  band: "inland" | "garden" | "coast";
  location: string;
  role: string;
  summary: string;
  size: string;
  standardOccupancy: string;
  maximumOccupancy: string;
  outlook: string;
  bedding: string[];
  outdoor: string[];
  accessibility: string | null;
  greenRate: string;
  image: {
    id: string;
    src: string;
    alt: string;
  };
};

type Phase10BStayExplorerProps = {
  stays: Phase10BStay[];
};

const bands = [
  {
    id: "inland" as const,
    label: "Inland shade",
    description: "The property begins within deeper grove cover.",
  },
  {
    id: "garden" as const,
    label: "Garden interval",
    description: "Planted guest zones hold the transition toward the coast.",
  },
  {
    id: "coast" as const,
    label: "Coastal edge",
    description: "Shore Line and outer coastal anchors meet the western outlook.",
  },
] as const;

function StayFacts({ stay }: { stay: Phase10BStay }) {
  return (
    <dl className={styles.facts}>
      <div>
        <dt>Setting</dt>
        <dd>{stay.location}</dd>
      </div>
      <div>
        <dt>Architecture relationship</dt>
        <dd>{stay.role}</dd>
      </div>
      <div>
        <dt>Outlook</dt>
        <dd>{stay.outlook}</dd>
      </div>
      <div>
        <dt>Interior</dt>
        <dd>{stay.size}</dd>
      </div>
      <div>
        <dt>Standard occupancy</dt>
        <dd>{stay.standardOccupancy}</dd>
      </div>
      <div>
        <dt>Maximum occupancy</dt>
        <dd>{stay.maximumOccupancy}</dd>
      </div>
      <div>
        <dt>Green Season</dt>
        <dd>{stay.greenRate}</dd>
      </div>
    </dl>
  );
}

export function Phase10BStayExplorer({ stays }: Phase10BStayExplorerProps) {
  const [selectedSlug, setSelectedSlug] = useState(stays[0]?.slug ?? "");
  const selectedStay =
    stays.find((stay) => stay.slug === selectedSlug) ?? stays[0];

  if (!selectedStay) return null;

  return (
    <>
      <section className={styles.orientation} aria-label="Accommodation orientation">        <div className={styles.crossSection}>
          <div className={styles.datum} aria-hidden="true">
            <span>Shade</span>
            <span>Coast</span>
          </div>
          <ol className={styles.bandList}>
            {bands.map((band) => (
              <li className={styles.band} key={band.id}>
                <header>
                  <span>{band.label}</span>
                  <p>{band.description}</p>
                </header>
                <ul className={styles.staySelectors}>
                  {stays
                    .filter((stay) => stay.band === band.id)
                    .map((stay) => {
                      const isSelected = stay.slug === selectedStay.slug;
                      return (
                        <li key={stay.slug}>
                          <button
                            type="button"
                            className={isSelected ? styles.selectedButton : undefined}
                            aria-pressed={isSelected}
                            aria-controls="phase10b-selected-stay"
                            onClick={() => setSelectedSlug(stay.slug)}
                          >
                            <span>
                              <strong>{stay.name}</strong>
                              <small>{stay.location}</small>
                            </span>
                            <span className={styles.selectionLabel}>
                              {isSelected ? "Selected" : "Select"}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <p className={styles.status} role="status" aria-live="polite">
          {selectedStay.name} selected for comparison.
        </p>

        <article
          id="phase10b-selected-stay"
          className={styles.selectedStay}
          aria-labelledby="selected-stay-title"
        >
          <div
            className={styles.selectedMedia}
            data-media-id={selectedStay.image.id}
          >
            <Image
              src={selectedStay.image.src}
              alt={selectedStay.image.alt}
              fill
              sizes="(max-width: 820px) 100vw, 52vw"
              quality={60}
            />
            <p>{selectedStay.location}</p>
          </div>
          <div className={styles.selectedCopy}>
            <p className={styles.kicker}>Then: relate</p>
            <h2 id="selected-stay-title">{selectedStay.name}</h2>
            <p className={styles.summary}>{selectedStay.summary}</p>
            <StayFacts stay={selectedStay} />
            <div className={styles.detailColumns}>
              <div>
                <h3>Sleeping</h3>
                <ul>
                  {selectedStay.bedding.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Outdoor relationship</h3>
                <ul>
                  {selectedStay.outdoor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            {selectedStay.accessibility ? (
              <p className={styles.accessibility}>
                <strong>Accessible configuration:</strong>{" "}
                {selectedStay.accessibility}
              </p>
            ) : null}
            <div className={styles.actions}>
              <Link href={`/stays/${selectedStay.slug}`} prefetch={false}>
                Full {selectedStay.name} details
              </Link>
              <Link href="/stays" prefetch={false}>
                Check dates in the existing simulation
              </Link>
            </div>
            <p className={styles.simulationNote}>
              The existing planning path is deterministic and local. It does
              not check live inventory or create a reservation.
            </p>
          </div>
        </article>
      </section>

      <section className={styles.compare} aria-labelledby="compare-all-title">
        <header className={styles.sectionHeader}>
          <div>
            <p className={styles.kicker}>Linear alternative</p>
            <h2 id="compare-all-title">Compare all five, without the spatial view.</h2>
          </div>
          <p>
            Every decision fact remains in normal reading order. The
            cross-section above enhances this list; it does not replace it.
          </p>
        </header>

        <ol className={styles.compareList}>
          {stays.map((stay) => (
            <li key={stay.slug}>
              <article aria-labelledby={`compare-${stay.slug}`}>
                <header>
                  <p>{stay.location}</p>
                  <h3 id={`compare-${stay.slug}`}>{stay.name}</h3>
                  <span>{stay.summary}</span>
                </header>
                <StayFacts stay={stay} />
                <p className={styles.outdoorLine}>
                  <strong>Outdoor relationship:</strong>{" "}
                  {stay.outdoor.join(" · ")}
                </p>
                {stay.accessibility ? (
                  <p className={styles.accessibility}>
                    <strong>Accessible configuration:</strong>{" "}
                    {stay.accessibility}
                  </p>
                ) : null}
                <div className={styles.compareLinks}>
                  <Link href={`/stays/${stay.slug}`} prefetch={false}>
                    View full details
                  </Link>
                  <Link href="/accessibility" prefetch={false}>
                    Accessibility information
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
