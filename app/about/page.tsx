import type { Metadata } from "next";
import { brand } from "@/content/brand";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "Our place", description: "Dalisara's grove-to-coast sequence, material restraint, and service character." };

const zones = [
  ["A", "Arrival Grove", "Reception, lounge, transfer drop-off, and primary buggy point."],
  ["B", "Grove Quarter", "Eight Grove Pavilions and a step-free guest route."],
  ["C", "Family Garden", "Six Family Pool Villas near the main pool and restaurant."],
  ["D", "Social Heart", "Shore Kitchen, Canopy Bar, Garden Table, Main Pool, and shaded seating."],
  ["E", "Shore Line", "Ten Shore Pavilions and pedestrian paths toward public beach access."],
  ["F", "Pool Villa Garden", "Six Pool Villas in the quieter north-western garden."],
  ["G", "Quiet North", "Wellness House, Movement Pavilion, fitness room, and quiet courtyard."],
  ["H", "Dalisara Houses", "Two separated outer coastal anchors for larger parties."],
  ["I", "Service Edge", "Screened non-public receiving, staff, housekeeping, and utilities."],
] as const;

export default function AboutPage() {
  return <SiteShell active="/about"><main id="main-content">
    <header className={styles.orientationHero}>
      <div className={styles.heroCopy}><Eyebrow>{brand.name} · pronounced {brand.pronunciation}</Eyebrow><h1>Space, time, and a long horizon.</h1><p>Thirty-two accommodations unfold through a low-density property where walking is the primary way through.</p></div>
      <div className={styles.heroRoute} aria-hidden="true"><span>Inland arrival</span><i /><span>Layered shade</span><i /><span>Western shore</span></div>
      <MediaFrame asset="arrivalThreshold" ratio="portrait" priority sizes="(max-width: 760px) 100vw, 38vw" className={styles.heroImage} />
      <div className={styles.heroKey} aria-hidden="true"><span>A</span><span>D</span><span>E</span><small>arrival</small><small>social heart</small><small>shore</small></div>
    </header>
    <section className={styles.sequence} aria-labelledby="about-sequence-title"><div><Eyebrow>The property sequence</Eyebrow><h2 id="about-sequence-title">Shade holds the arrival. The coast arrives later.</h2></div><p>Guests move from a screened vehicle court through the Grove and Social Heart before the western outlook opens. A low-speed buggy route stays mostly inland, while the shoreline remains pedestrian and public.</p></section>
    <section className={styles.propertyMap} aria-labelledby="property-map-title">
      <header><div><Eyebrow>Internal orientation</Eyebrow><h2 id="property-map-title">Nine zones. One clear relationship to the shore.</h2></div><p>The diagram shows relative relationships inside the imagined property. It is not to scale and does not show a real address, parcel, road alignment, or coordinate.</p></header>
      <div className={styles.mapFrame}>
        <div className={styles.routeTrace} aria-hidden="true"><i /><i /><i /><i /></div>
        <ol className={styles.zoneMap} aria-label="Property map zones">{zones.map(([key, name, detail]) => <li key={key} className={styles[`zone${key}`]}><span>{key}</span><strong>{name}</strong><small>{detail}</small></li>)}</ol>
        <div className={styles.seaBand} aria-hidden="true"><span>Western sea</span><small>Public shoreline beyond</small></div>
        <div className={styles.pathLegend} aria-hidden="true"><span>Primary guest path</span><span>Inland buggy route</span></div>
      </div>
      <div className={styles.semanticRoute} aria-labelledby="linear-route-title"><h3 id="linear-route-title">Read the property from arrival to coast</h3><ol><li><strong>Arrive inland</strong><span>Arrival Grove begins the stay beside the screened Service Edge.</span></li><li><strong>Move through shade</strong><span>Grove Quarter and Family Garden lead toward the Social Heart.</span></li><li><strong>Choose north or shore</strong><span>Quiet North and Pool Villa Garden sit apart from the Shore Line.</span></li><li><strong>Reach the outer anchors</strong><span>The two Dalisara Houses hold separated positions along the coastal edge.</span></li></ol></div>
    </section>
    <section className={styles.material} aria-labelledby="about-material-title"><MediaFrame asset="poolVilla" ratio="landscape" sizes="(max-width: 760px) 100vw, 58vw" /><div><Eyebrow>Material restraint</Eyebrow><h2 id="about-material-title">Built to sit below the landscape.</h2><p>Low rooflines, deep overhangs, cross-ventilation, sheltered outdoor rooms, textured plaster, durable stone, timber or timber-look elements, and corrosion-resistant coastal finishes give the buildings their quiet character.</p><p>Named materials and makers will be introduced only when their source and relationship can be stated specifically.</p></div></section>
    <section className={styles.service}><div><Eyebrow>High-touch, relaxed</Eyebrow><h2>Attentive service, carried lightly.</h2></div><p>Guest services support transfers, dining, wellness, accessibility, children, and practical needs. The same team remains present across the stay, with care shaped around what guests actually need. <TextLink href="/project-note" inverse>About the Dalisara concept</TextLink></p></section>
  </main></SiteShell>;
}
