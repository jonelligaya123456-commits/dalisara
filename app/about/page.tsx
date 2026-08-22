import type { Metadata } from "next";
import { brand } from "@/content/brand";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./about.module.css";

export const metadata: Metadata = { title: "Our place", description: "Dalisara's grove-to-coast sequence, material restraint, and service character." };

export default function AboutPage() {
  return <SiteShell active="/about"><main id="main-content">
    <header className={styles.intro}><div><Eyebrow>{brand.name} · pronounced {brand.pronunciation}</Eyebrow><h1>Space, time, and a long horizon.</h1><p>Thirty-two accommodations unfold through a low-density property where proportion, food, candid planning, warm service, and restraint define the stay.</p></div><MediaFrame asset="arrivalThreshold" ratio="portrait" sizes="(max-width: 760px) 100vw, 38vw" /></header>
    <section className={styles.sequence} aria-labelledby="about-sequence-title"><div className={styles.sequenceIntro}><Eyebrow>The property sequence</Eyebrow><h2 id="about-sequence-title">Shade holds the arrival. The coast arrives later.</h2><p>Walking remains the primary way through Dalisara. A low-speed buggy route stays mostly inland, while the shoreline remains pedestrian and public.</p></div><ol><li><span>01</span><div><h3>Arrival Grove</h3><p>A screened vehicle court gives way to reception, a guest lounge, and the first shaded path.</p></div></li><li><span>02</span><div><h3>Grove and garden</h3><p>Grove Pavilions, the Family Garden, and the social heart sit within layered shade and planting.</p></div></li><li><span>03</span><div><h3>Quiet North</h3><p>Pool Villas, the Wellness House, Movement Pavilion, and fitness room occupy the quieter edge.</p></div></li><li><span>04</span><div><h3>Shore Line</h3><p>Shore Pavilions and two Dalisara Houses meet the western outlook behind the coastal edge.</p></div></li></ol></section>
    <section className={styles.propertyMap} aria-labelledby="property-map-title">
      <header><div><Eyebrow>Illustrated property orientation</Eyebrow><h2 id="property-map-title">Nine zones, from inland arrival to the western shore.</h2></div><p>This fictional internal diagram describes relative relationships only. It is not to scale and contains no real coordinates, parcel boundary, street address, or location pin.</p></header>
      <figure>
        <svg viewBox="0 0 1000 640" role="img" aria-labelledby="property-map-svg-title property-map-svg-description">
          <title id="property-map-svg-title">Illustrated fictional Dalisara property map</title>
          <desc id="property-map-svg-description">A not-to-scale west-to-east orientation diagram showing the Shore Line beside the sea, central guest gardens and social areas, and the Arrival Grove and Service Edge inland.</desc>
          <path className={styles.sea} d="M0 0h145v640H0z" />
          <path className={styles.coast} d="M145 0c32 52-21 102 12 156s-24 107 5 164-20 112 4 166-10 100 8 154" />
          <path className={styles.ground} d="M175 0h825v640H174c-18-54-8-102-8-154s-18-109-4-166-13-111-5-164S177 52 175 0z" />
          <path className={styles.guestPath} d="M270 548C410 500 476 394 565 326S740 220 878 190" />
          <path className={styles.buggyPath} d="M862 552C745 500 708 411 750 332s92-126 127-226" />
          <g className={styles.zone}>
            <path d="M760 420h187v164H760z" /><text x="780" y="459"><tspan>A</tspan><tspan x="780" dy="25">Arrival Grove</tspan></text>
          </g>
          <g className={styles.zone}>
            <path d="M585 370h150v180H585z" /><text x="604" y="408"><tspan>B</tspan><tspan x="604" dy="25">Grove Quarter</tspan></text>
          </g>
          <g className={styles.zone}>
            <path d="M410 400h150v154H410z" /><text x="430" y="438"><tspan>C</tspan><tspan x="430" dy="25">Family Garden</tspan></text>
          </g>
          <g className={styles.zone}>
            <path d="M300 264h245v111H300z" /><text x="322" y="302"><tspan>D</tspan><tspan x="322" dy="25">Social Heart</tspan></text>
          </g>
          <g className={styles.zone}>
            <path d="M190 72h92v480h-92z" /><text transform="translate(224 355) rotate(-90)"><tspan>E</tspan><tspan dx="12">Shore Line</tspan></text>
          </g>
          <g className={styles.zone}>
            <path d="M310 80h174v158H310z" /><text x="330" y="119"><tspan>F</tspan><tspan x="330" dy="25">Pool Villa Garden</tspan></text>
          </g>
          <g className={styles.zone}>
            <path d="M515 55h200v170H515z" /><text x="536" y="94"><tspan>G</tspan><tspan x="536" dy="25">Quiet North</tspan></text>
          </g>
          <g className={styles.houseZones}>
            <circle cx="252" cy="66" r="36" /><circle cx="250" cy="574" r="36" /><text x="238" y="72">H</text><text x="236" y="580">H</text>
          </g>
          <g className={styles.zone}>
            <path d="M750 54h198v282H750z" /><text x="772" y="94"><tspan>I</tspan><tspan x="772" dy="25">Service Edge</tspan></text>
          </g>
          <text className={styles.seaLabel} x="48" y="320" transform="rotate(-90 48 320)">Western sea · public shoreline beyond</text>
          <g className={styles.mapKey}><line x1="370" y1="602" x2="430" y2="602" /><text x="444" y="608">Primary guest path</text><line className={styles.keyBuggy} x1="635" y1="602" x2="695" y2="602" /><text x="709" y="608">Inland buggy route</text></g>
        </svg>
        <figcaption>Fictional internal orientation · not to scale</figcaption>
      </figure>
      <ol className={styles.mapLegend} aria-label="Property map zones">
        <li><strong>A · Arrival Grove</strong><span>Screened vehicle arrival, reception, lounge, transfer drop-off, and primary buggy point.</span></li>
        <li><strong>B · Grove Quarter</strong><span>Eight Grove Pavilions, quiet paths, and an accessible accommodation route.</span></li>
        <li><strong>C · Family Garden</strong><span>Six Family Pool Villas with planted separation near the main pool and restaurant.</span></li>
        <li><strong>D · Social Heart</strong><span>Shore Kitchen, Canopy Bar, Garden Table, Main Pool, and shaded seating.</span></li>
        <li><strong>E · Shore Line</strong><span>Ten Shore Pavilions and pedestrian paths toward public beach access.</span></li>
        <li><strong>F · Pool Villa Garden</strong><span>Six adults-only Pool Villas in the quieter north-western garden.</span></li>
        <li><strong>G · Quiet North</strong><span>Wellness House, Movement Pavilion, fitness room, and quiet courtyard.</span></li>
        <li><strong>H · Dalisara Houses</strong><span>Two separated outer coastal anchors for larger parties.</span></li>
        <li><strong>I · Service Edge</strong><span>Screened non-public receiving, staff, housekeeping, waste, plant, and utility functions.</span></li>
      </ol>
    </section>
    <section className={styles.material} aria-labelledby="about-material-title"><MediaFrame asset="poolVilla" ratio="landscape" sizes="(max-width: 760px) 100vw, 58vw" /><div><Eyebrow>Material restraint</Eyebrow><h2 id="about-material-title">Built to sit below the landscape.</h2><p>Low rooflines, deep overhangs, cross-ventilation, sheltered outdoor rooms, textured plaster, durable stone, timber or timber-look elements, and corrosion-resistant coastal finishes give the buildings their quiet character.</p><p>Named materials and makers will be introduced only when their source and relationship can be stated specifically.</p></div></section>
    <section className={styles.service}><div><Eyebrow>High-touch, relaxed</Eyebrow><h2>Attentive service, carried lightly.</h2></div><p>Guest services support transfers, dining, wellness, accessibility, children, and practical needs. The same team remains present across the stay, with care shaped around what guests actually need. <TextLink href="/project-note" inverse>About the Dalisara concept</TextLink></p></section>
  </main></SiteShell>;
}
