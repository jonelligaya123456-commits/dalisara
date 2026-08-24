import type { Metadata } from "next";
import { experiences } from "@/content/hospitality";
import { Eyebrow, TextLink } from "@/components/Primitives";
import { MediaFrame } from "@/components/MediaFrame";
import { SiteShell } from "@/components/SiteShell";
import styles from "./experiences.module.css";

export const metadata: Metadata = { title: "Experiences", description: "Six weather-aware ways to spend time on the water, land, and around the Dalisara table." };

const phases = [
  { id: "first-light", label: "First light", title: "Begin close to the water.", image: "paddle" as const, names: ["First Light Paddle"] },
  { id: "morning", label: "Morning", title: "Let suitable water decide.", image: "destinationCoast" as const, names: ["Reef Morning"] },
  { id: "open-day", label: "Open day", title: "Choose water or land.", image: "horizon" as const, names: ["Island Day", "Long Beach Cycle"] },
  { id: "sheltered-interval", label: "Sheltered interval", title: "Bring the day to the table.", image: "dining" as const, names: ["Dalisara Kitchen Session"] },
  { id: "leave-it-open", label: "Leave it open", title: "Not every hour needs a time.", image: "rain" as const, names: ["Shore Picnic"] },
] as const;

export default function ExperiencesPage() {
  return (
    <SiteShell active="/experiences">
      <main id="main-content" className={styles.page}>
        <header className={styles.arrival}>
          <div className={styles.arrivalCopy}>
            <Eyebrow>Six ways into the coast</Eyebrow>
            <h1>A day shaped by conditions.</h1>
            <p>Six experiences move between early water, an open day, the kitchen, and an unfixed hour near shore. These are broad phases, not a timetable.</p>
          </div>
          <MediaFrame asset="paddle" ratio="landscape" priority sizes="(max-width: 760px) 100vw, 64vw" />
          <div className={styles.arrivalDatum} aria-hidden="true"><span>First light</span><span>Leave it open</span></div>
        </header>

        <nav className={styles.phaseNav} aria-label="Experience rhythm phases">
          <p>Move through a possible rhythm</p>
          <ol>{phases.map((phase, index) => <li key={phase.id}><a href={`#${phase.id}`}><span>{String(index + 1).padStart(2, "0")}</span><strong>{phase.label}</strong></a></li>)}</ol>
        </nav>

        <div className={styles.sequence}>
          {phases.map((phase, phaseIndex) => {
            const phaseExperiences = phase.names.map((name) => {
              const match = experiences.find((experience) => experience.name === name);
              if (!match) throw new Error(`Missing canonical experience: ${name}`);
              return match;
            });
            return (
              <section className={`${styles.phase} ${styles[phase.id.replaceAll("-", "")]}`} id={phase.id} aria-labelledby={`${phase.id}-title`} key={phase.id}>
                <header>
                  <p><span>{String(phaseIndex + 1).padStart(2, "0")}</span>{phase.label}</p>
                  <h2 id={`${phase.id}-title`}>{phase.title}</h2>
                </header>
                <MediaFrame asset={phase.image} ratio={phase.id === "sheltered-interval" ? "portrait" : "landscape"} sizes={phase.id === "sheltered-interval" ? "(max-width: 760px) 100vw, 42vw" : "(max-width: 760px) 100vw, 70vw"} />
                <div className={styles.experienceList}>
                  {phaseExperiences.map((experience, index) => (
                    <article key={experience.name}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <p className={styles.meta}>{experience.kind} · {experience.duration}</p>
                        <h3>{experience.name}</h3>
                        <p>{experience.detail}</p>
                      </div>
                      <div className={styles.condition}><strong>Conditions</strong><p>{experience.condition}</p></div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <section className={styles.included} aria-labelledby="included-title">
          <div><Eyebrow>Part of the stay</Eyebrow><h2 id="included-title">Unscheduled hours still have somewhere to go.</h2></div>
          <p>When conditions permit, standard kayaks and SUPs, scheduled movement sessions, a short garden-and-coast orientation, and the library and lounge remain available. <TextLink href="/stays" inverse>Explore accommodations</TextLink></p>
        </section>
        <aside className={styles.boundary} aria-label="Experience planning boundary"><strong>Conditions remain part of every choice.</strong><p>Marine and shore experiences depend on weather, safety, water conditions, and operator availability. Wildlife sightings are never guaranteed.</p></aside>
      </main>
    </SiteShell>
  );
}
