import type { Metadata } from "next";
import { diningVenues } from "@/content/hospitality";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, PageIntro, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import shared from "../editorial-pages.module.css";

export const metadata: Metadata = { title: "Dining", description: "The Shore Kitchen, Canopy Bar, Garden Table, and in-villa dining at the fictional Dalisara concept." };

export default function DiningPage() {
  return <SiteShell active="/dining"><main id="main-content">
    <PageIntro eyebrow="One kitchen · one bar · one private table" title="The coast, gathered around a table." lead="Dalisara keeps its dining programme compact: contemporary Filipino coastal cooking for everyday meals, a quietly social bar, and private dining drawn from the same culinary language." />
    <div className={shared.openingMedia}><MediaFrame asset="dining" ratio="landscape" priority sizes="(max-width: 760px) 100vw, 1320px" /></div>
    <section className={shared.splitLead} aria-labelledby="dining-point-title"><div><Eyebrow>The culinary point of view</Eyebrow><h2 id="dining-point-title">Filipino coastal cooking, clearly expressed.</h2></div><div><p>The Shore Kitchen draws from Filipino techniques, seafood, vegetables, rice, grilled foods, broths, and fresh and sour flavours. Named sourcing stories will appear only when a specific relationship and its permission can be established.</p><TextLink href="/policies">Dietary and stay information</TextLink></div></section>
    <section className={shared.indexed} aria-labelledby="venues-title"><header><div><Eyebrow>Four expressions</Eyebrow><h2 id="venues-title">Each part of the day has its place.</h2></div><p>The Shore Kitchen carries the daily rhythm, Canopy Bar takes the late afternoon, Garden Table hosts private meals, and a focused in-villa menu serves quieter hours.</p></header><ol className={shared.indexList}>{diningVenues.map((venue, index) => <li key={venue.name}><span>{String(index + 1).padStart(2, "0")}</span><h3>{venue.name}</h3><p>{venue.description}</p><small><strong>{venue.type}</strong><br />{venue.hours.join(" · ")}<br />{venue.note}</small></li>)}</ol></section>
  </main></SiteShell>;
}
