import type { Metadata } from "next";
import { diningVenues } from "@/content/hospitality";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./dining.module.css";

export const metadata: Metadata = { title: "Dining", description: "The Shore Kitchen, Canopy Bar, Garden Table, and in-villa dining at the fictional Dalisara concept." };

export default function DiningPage() {
  return <SiteShell active="/dining"><main id="main-content">
    <header className={styles.tableHero}><div className={styles.heroCopy}><Eyebrow>One kitchen · one bar · one private table</Eyebrow><div className={styles.heroStatement}><h1>The coast, gathered around a table.</h1><p>Dalisara keeps its dining programme compact: contemporary Filipino coastal cooking for everyday meals, a quietly social bar, and private dining drawn from the same culinary language.</p></div><div className={styles.mealBand} aria-hidden="true"><span>Morning</span><span>Open day</span><span>Evening</span></div></div><MediaFrame asset="dining" ratio="landscape" priority sizes="100vw" className={styles.tableImage} /></header>
    <section className={styles.point} aria-labelledby="dining-point-title"><div><Eyebrow>The culinary point of view</Eyebrow><h2 id="dining-point-title">Filipino coastal cooking, clearly expressed.</h2></div><div><p>The Shore Kitchen draws from Filipino techniques, seafood, vegetables, rice, grilled foods, broths, and fresh and sour flavours. Named sourcing stories will appear only when a specific relationship and its permission can be established.</p><p>Breakfast is included in every stay. Dietary requests are supported where practical, with medical needs discussed before dining.</p><TextLink href="/policies">Dietary and stay information</TextLink></div></section>
    <section className={styles.day} aria-labelledby="venues-title"><header><div><Eyebrow>Across the hospitality day</Eyebrow><h2 id="venues-title">Each part of the day has its place.</h2></div><p>The Shore Kitchen carries the daily rhythm, Canopy Bar takes the late afternoon, Garden Table hosts private meals, and a focused in-villa menu serves quieter hours.</p></header><ol className={styles.serviceList}>{diningVenues.map((venue,index)=><li key={venue.name}><span>{String(index+1).padStart(2,"0")}</span><h3>{venue.name}</h3><p>{venue.description}</p><small><strong>{venue.type}</strong><br/>{venue.hours.join(" · ")}<br/>{venue.note}</small></li>)}</ol></section>
    <section className={styles.private}><div><Eyebrow>Quiet choice</Eyebrow><h2>Shared table or room of your own.</h2></div><p>Garden Table hosts two to eight guests by reservation. In-villa dining offers a reduced menu daily from 7:00 AM to 10:00 PM.</p></section>
  </main></SiteShell>;
}
