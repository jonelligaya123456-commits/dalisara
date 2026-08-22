import type { Metadata } from "next";
import { experiences } from "@/content/hospitality";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./experiences.module.css";

export const metadata: Metadata = { title: "Experiences", description: "Six weather-aware ways to spend time on the water, land, and around the Dalisara table." };

export default function ExperiencesPage() {
  return <SiteShell active="/experiences"><main id="main-content">
    <header className={styles.intro}>
      <div><Eyebrow>Six ways into the coast</Eyebrow><h1>Follow the conditions.</h1><p>Each day begins with what the water, weather, public routes, and safe operating conditions allow. The programme moves between early water, an open road, the kitchen, and a meal near shore.</p></div>
      <MediaFrame asset="paddle" ratio="landscape" priority sizes="(max-width: 820px) 100vw, 58vw" />
    </header>
    <section className={styles.collection} aria-labelledby="experience-list-title">
      <div className={styles.collectionIntro}><Eyebrow>Water · land · kitchen · shore</Eyebrow><h2 id="experience-list-title">Choose a way to spend the day—or leave it open.</h2><p>Durations, conditions, safety boundaries, and weather alternatives sit with every choice. Wildlife sightings vary, and marine plans move when conditions do.</p></div>
      <ol>{experiences.map((experience, index) => <li key={experience.name}><span>{String(index + 1).padStart(2, "0")}</span><div><p className={styles.kind}>{experience.kind} · {experience.duration}</p><h3>{experience.name}</h3><p>{experience.detail}</p><p className={styles.condition}>{experience.condition}</p></div></li>)}</ol>
    </section>
    <section className={styles.included}><div><Eyebrow>Part of the stay</Eyebrow><h2>Unscheduled hours still have somewhere to go.</h2></div><p>When conditions permit, standard kayaks and SUPs, scheduled movement sessions, a short garden-and-coast orientation, and the library and lounge remain available. <TextLink href="/stays" inverse>Explore accommodations</TextLink></p></section>
  </main></SiteShell>;
}
