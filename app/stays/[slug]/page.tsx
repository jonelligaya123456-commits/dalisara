import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { accommodations, formatPeso, getAccommodation } from "@/content/accommodations";
import { MediaFrame } from "@/components/MediaFrame";
import { Eyebrow, FactList, TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import { ShorePavilion } from "@/components/shore/ShorePavilion";
import styles from "./detail.module.css";

type DetailPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return accommodations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const stay = getAccommodation(slug);
  return stay
    ? { title: stay.name, description: `${stay.name}: ${stay.summary} Fictional Dalisara accommodation concept.` }
    : { title: "Accommodation not found" };
}

export default async function AccommodationDetailPage({ params }: DetailPageProps) {
  const { slug } = await params;
  const stay = getAccommodation(slug);
  if (!stay) notFound();

  if (stay.slug === "shore-pavilion") {
    return <SiteShell active="/stays"><ShorePavilion shore={stay} /></SiteShell>;
  }

  return (
    <SiteShell active="/stays">
      <main id="main-content">
        <header className={styles.hero}>
          <div className={styles.heroTitle}>
            <Eyebrow>{stay.location} · {stay.count} at Dalisara</Eyebrow>
            <h1>{stay.name}</h1>
          </div>
          <p>{stay.role} {stay.summary}</p>
        </header>
        <MediaFrame asset={stay.imageKey} ratio="horizon" priority sizes="100vw" />

        <section className={styles.essentials} aria-labelledby="essentials-title">
          <div>
            <Eyebrow>At a glance</Eyebrow>
            <h2 id="essentials-title">The decision, made legible.</h2>
          </div>
          <FactList items={[
            { label: "Interior", value: `${stay.size} m² plus outdoor space` },
            { label: "Standard", value: stay.standardOccupancy },
            { label: "Maximum", value: stay.maximumOccupancy },
            { label: "Outlook", value: stay.outlook },
          ]} />
        </section>

        <section className={styles.story} aria-labelledby="story-title">
          <div>
            <Eyebrow>Why this stay exists</Eyebrow>
            <h2 id="story-title">{stay.summary}</h2>
          </div>
          <div>
            <p>{stay.story}</p>
            <p>Approximate interior area is a fictional guest-area figure for this portfolio concept, not a real survey or building measurement.</p>
          </div>
        </section>

        <section className={styles.practical} aria-label={`${stay.name} practical details`}>
          <div>
            <Eyebrow>Sleeping</Eyebrow>
            <ul>{stay.bedding.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <Eyebrow>Bath</Eyebrow>
            <ul>{stay.bath.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <Eyebrow>Outdoor space</Eyebrow>
            <ul>{stay.outdoor.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <Eyebrow>Included room features</Eyebrow>
            <ul>{stay.amenities.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        {stay.accessibility ? (
          <section className={styles.access} aria-labelledby="access-title">
            <Eyebrow>Accessible configuration</Eyebrow>
            <h2 id="access-title">Specific features, stated plainly.</h2>
            <p>{stay.accessibility}</p>
            <TextLink href="/accessibility">Review full accessibility information</TextLink>
          </section>
        ) : null}

        <section className={styles.rates} aria-labelledby="rates-title">
          <div>
            <Eyebrow>All-in nightly accommodation rates</Eyebrow>
            <h2 id="rates-title">The season sets the nightly rate.</h2>
          </div>
          <dl>
            <div><dt>Green Season</dt><dd><strong>{formatPeso(stay.rates.green)}</strong><span>1 Jun–31 Oct</span></dd></div>
            <div><dt>High Season</dt><dd><strong>{formatPeso(stay.rates.high)}</strong><span>1 Nov–19 Dec · 6 Jan–31 May</span></dd></div>
            <div><dt>Festive Season</dt><dd><strong>{formatPeso(stay.rates.festive)}</strong><span>20 Dec–5 Jan</span></dd></div>
          </dl>
          <p>Each stay night is priced by the season containing that night. Optional services and any applicable child supplement are separate.</p>
          <TextLink href="/plan-your-stay" inverse>See the static planning preview</TextLink>
        </section>

        <nav className={styles.detailNav} aria-label="Accommodation navigation">
          <TextLink href="/stays">All accommodations</TextLink>
          <TextLink href="/policies">Rates and policies</TextLink>
        </nav>
      </main>
    </SiteShell>
  );
}
