"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./ExperienceRhythm.module.css";

export type RhythmExperience = {
  name: string;
  duration: string;
  kind: string;
  detail: string;
  condition: string;
};

export type RhythmPhase = {
  id: "first-light" | "morning" | "open-day" | "sheltered-interval" | "leave-it-open";
  label: string;
  shortLabel: string;
  title: string;
  introduction: string;
  media: {
    id: string;
    src: string;
    alt: string;
    disclosure: string;
  };
  experiences: RhythmExperience[];
};

type ExperienceRhythmProps = {
  phases: RhythmPhase[];
};

const phaseClassNames: Record<RhythmPhase["id"], string> = {
  "first-light": styles.firstLight,
  morning: styles.morning,
  "open-day": styles.openDay,
  "sheltered-interval": styles.shelteredInterval,
  "leave-it-open": styles.leaveItOpen,
};

export function ExperienceRhythm({ phases }: ExperienceRhythmProps) {
  const [currentPhase, setCurrentPhase] = useState<RhythmPhase["id"]>(phases[0]?.id ?? "first-light");

  useEffect(() => {
    const sections = phases
      .map((phase) => document.getElementById(phase.id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (sections.length === 0 || !("IntersectionObserver" in window)) return;

    const visibleSections = new Map<string, IntersectionObserverEntry>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleSections.set(entry.target.id, entry);
          else visibleSections.delete(entry.target.id);
        }

        const next = [...visibleSections.values()].sort((left, right) => {
          const leftDistance = Math.abs(left.boundingClientRect.top - window.innerHeight * 0.3);
          const rightDistance = Math.abs(right.boundingClientRect.top - window.innerHeight * 0.3);
          return leftDistance - rightDistance;
        })[0];

        if (next) setCurrentPhase(next.target.id as RhythmPhase["id"]);
      },
      {
        rootMargin: "-18% 0px -48% 0px",
        threshold: [0, 0.12, 0.4, 0.7],
      },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [phases]);

  return (
    <div className={styles.rhythm} data-current-phase={currentPhase}>
      <nav className={styles.phaseNavigation} aria-label="Experience rhythm phases">
        <p>Move through a possible rhythm</p>
        <ol>
          {phases.map((phase, index) => (
            <li key={phase.id}>
              <a href={`#${phase.id}`} aria-current={currentPhase === phase.id ? "location" : undefined}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <strong>{phase.shortLabel}</strong>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.daylightDatum} aria-hidden="true">
        <span className={styles.datumLabel}>First light</span>
        <span className={styles.datumLine} />
        <span className={styles.datumLabel}>Leave it open</span>
      </div>

      <div className={styles.phaseSequence}>
        {phases.map((phase, phaseIndex) => (
          <section
            className={`${styles.phase} ${phaseClassNames[phase.id]}`}
            data-phase={phase.id}
            id={phase.id}
            aria-labelledby={`${phase.id}-title`}
            key={phase.id}
          >
            <header className={styles.phaseHeader}>
              <p className={styles.phaseMarker}>
                <span>{String(phaseIndex + 1).padStart(2, "0")}</span>
                {phase.label}
              </p>
              <h2 id={`${phase.id}-title`}>{phase.title}</h2>
              <p>{phase.introduction}</p>
            </header>

            <figure className={styles.phaseMedia} data-media-id={phase.media.id}>
              <Image
                src={phase.media.src}
                alt={phase.media.alt}
                fill
                priority={phaseIndex === 0}
                fetchPriority={phaseIndex === 0 ? "high" : "low"}
                quality={phaseIndex === 0 ? 75 : 60}
                sizes={
                  phase.id === "sheltered-interval"
                    ? "(max-width: 760px) 100vw, 42vw"
                    : "(max-width: 760px) 100vw, 72vw"
                }
              />
              <figcaption>{phase.media.disclosure}</figcaption>
            </figure>

            <div className={styles.experienceList}>
              {phase.experiences.map((experience, experienceIndex) => {
                const titleId = `${phase.id}-experience-${experienceIndex}`;
                return (
                  <article className={styles.experience} aria-labelledby={titleId} key={experience.name}>
                    <p className={styles.experienceNumber} aria-hidden="true">
                      {String(experienceIndex + 1).padStart(2, "0")}
                    </p>
                    <div className={styles.experienceCopy}>
                      <p className={styles.experienceMeta}>
                        <span>{experience.kind}</span>
                        <span>{experience.duration}</span>
                      </p>
                      <h3 id={titleId}>{experience.name}</h3>
                      <p>{experience.detail}</p>
                    </div>
                    <div className={styles.condition}>
                      <p>Conditions</p>
                      <p>{experience.condition}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
