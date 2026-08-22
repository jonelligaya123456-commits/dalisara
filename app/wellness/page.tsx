import type { Metadata } from "next";
import { wellnessSpaces } from "@/content/hospitality";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./wellness.module.css";

export const metadata: Metadata = { title: "Wellness", description: "The quiet Wellness House, Movement Pavilion, and fitness room at Dalisara." };

export default function WellnessPage() {
  return <SiteShell active="/wellness"><main id="main-content">
    <header className={styles.intro}>
      <Eyebrow>Quiet North</Eyebrow>
      <h1>Room to restore the day.</h1>
      <p>Wellness at Dalisara supports rest after travel and time outside through unhurried body care, sheltered movement, and a compact place to train.</p>
    </header>
    <section className={styles.sanctuary} aria-labelledby="wellness-house-title">
      <MediaFrame asset="movement" ratio="portrait" sizes="(max-width: 760px) 100vw, 44vw" />
      <div><Eyebrow>Wellness House</Eyebrow><h2 id="wellness-house-title">Shade, quiet, and care after the journey.</h2><p>Four treatment rooms sit around a calm lounge and sheltered garden court. Massage, body care, facials, and simple travel-recovery rituals are described for comfort and suitability, with medical needs discussed before an appointment.</p><p className={styles.hours}>Daily · 9:00 AM–8:00 PM</p></div>
    </section>
    <section className={styles.spaces} aria-labelledby="wellness-spaces-title">
      <div className={styles.spacesIntro}><Eyebrow>A deliberately modest programme</Eyebrow><h2 id="wellness-spaces-title">Three spaces, each with a clear purpose.</h2><p>The programme stays secondary to the coast and the guest’s own pace. Treatment descriptions remain restorative and practical.</p></div>
      <ol>{wellnessSpaces.map((space, index) => <li key={space.name}><span>{String(index + 1).padStart(2, "0")}</span><h3>{space.name}</h3><p>{space.detail}</p></li>)}</ol>
    </section>
    <section className={styles.close} aria-labelledby="wellness-close-title"><Eyebrow>At your own measure</Eyebrow><h2 id="wellness-close-title">Move early. Pause after rain. Leave the afternoon open.</h2><TextLink href="/experiences" inverse>Explore time outside</TextLink></section>
  </main></SiteShell>;
}
