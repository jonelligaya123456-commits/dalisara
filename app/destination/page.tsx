import type { Metadata } from "next";
import { destinationFacts } from "@/content/planning";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./destination.module.css";

export const metadata: Metadata = { title: "Destination", description: "Long Beach, coastal weather, and the journey to San Vicente, Palawan." };

export default function DestinationPage() {
  return <SiteShell active="/destination"><main id="main-content">
    <header className={styles.coastHero}>
      <MediaFrame asset="destinationCoast" ratio="landscape" priority sizes="(max-width: 900px) 100vw, 70vw" className={styles.coastImage} />
      <div className={styles.placeMark}><Eyebrow>San Vicente · Palawan</Eyebrow><p>Western coast<br />changing weather<br />long horizon</p></div>
      <div className={styles.heroTitle}><h1>A long coast, reached with intention.</h1><p>Dalisara takes its measure from San Vicente’s western shore: distance, changing weather, and an arrival that becomes clearer when the journey is understood.</p></div>
      <p className={styles.imageNote}>An atmospheric coastal study, not a photograph of a specific San Vicente location.</p>
    </header>
    <section className={styles.longBeach} aria-labelledby="long-beach-title"><Eyebrow>Long Beach</Eyebrow><h2 id="long-beach-title">The horizon is the beginning of the story.</h2><p>The coast’s approximately 14.7-kilometre length creates an unusual sense of interval: long views, changing light, and public shoreline extending well beyond a single stay. Dalisara draws from that spacious character while keeping its imagined property distinct from any real parcel or exact map position.</p></section>
    <section className={styles.conditions} aria-label="San Vicente coast and journey"><ol>{destinationFacts.map((fact, index) => <li key={fact.title}><span>{String(index + 1).padStart(2, "0")}</span><div><Eyebrow>{fact.kicker}</Eyebrow><h2>{fact.title}</h2></div><p>{fact.body}</p></li>)}</ol></section>
    <section className={styles.journey}><div><Eyebrow>Plan with current information</Eyebrow><h2>Let the route set the pace.</h2></div><p>Air routes and road conditions are date-sensitive. The travel page records when its guidance was reviewed and keeps the Puerto Princesa baseline clear. <TextLink href="/getting-here" inverse>Read current planning guidance</TextLink></p></section>
  </main></SiteShell>;
}
