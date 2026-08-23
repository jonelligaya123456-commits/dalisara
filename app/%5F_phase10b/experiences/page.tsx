import type { Metadata } from "next";
import { ExperienceRhythm, type RhythmPhase } from "@/components/phase10b/experiences/ExperienceRhythm";
import { experiences } from "@/content/hospitality";
import { mediaAssets } from "@/content/media";
import styles from "./experiences.module.css";

export const metadata: Metadata = {
  title: "Experiences rhythm prototype",
  description: "A local Phase 10B prototype testing Dalisara's temporal hospitality rhythm.",
  robots: { index: false, follow: false },
};

type ExperienceName = (typeof experiences)[number]["name"];
type MediaKey = keyof typeof mediaAssets;

type PhaseDefinition = {
  id: RhythmPhase["id"];
  label: string;
  shortLabel: string;
  title: string;
  introduction: string;
  mediaKey: MediaKey;
  mediaDisclosure: string;
  experienceNames: readonly ExperienceName[];
};

const phaseDefinitions: readonly PhaseDefinition[] = [
  {
    id: "first-light",
    label: "First light",
    shortLabel: "First light",
    title: "Begin close to the water.",
    introduction: "The first phase is specific because the experience itself is specific: quiet movement near shore when conditions permit.",
    mediaKey: "paddle",
    mediaDisclosure: "Approved generated atmosphere for First Light Paddle; fictional and non-documentary.",
    experienceNames: ["First Light Paddle"],
  },
  {
    id: "morning",
    label: "Morning",
    shortLabel: "Morning",
    title: "Let suitable water decide.",
    introduction: "Reef Morning keeps its practical conditions beside the visual rhythm. The coast is context, not a promise of a particular site or sighting.",
    mediaKey: "destinationCoast",
    mediaDisclosure: "Approved generated coastal context used as an atmospheric proxy, not a literal Reef Morning record.",
    experienceNames: ["Reef Morning"],
  },
  {
    id: "open-day",
    label: "Open day",
    shortLabel: "Open day",
    title: "Choose water or land.",
    introduction: "The middle of the sequence becomes more useful and more information-rich: one private boat day or a slow conditions-led cycle.",
    mediaKey: "horizon",
    mediaDisclosure: "Approved fictional Dalisara atmosphere used to test open-day rhythm; it does not document either experience.",
    experienceNames: ["Island Day", "Long Beach Cycle"],
  },
  {
    id: "sheltered-interval",
    label: "Sheltered interval",
    shortLabel: "Sheltered",
    title: "Bring the day to the table.",
    introduction: "A smaller, warmer chapter interrupts the environmental scale without turning hospitality into a campaign image.",
    mediaKey: "dining",
    mediaDisclosure: "Approved generated Shore Kitchen atmosphere used as a proxy for the hosted kitchen session.",
    experienceNames: ["Dalisara Kitchen Session"],
  },
  {
    id: "leave-it-open",
    label: "Leave it open",
    shortLabel: "Leave it open",
    title: "Not every hour needs a time.",
    introduction: "The sequence ends by retaining flexibility. Shore Picnic remains responsive to weather, tide, and the suitable setting available.",
    mediaKey: "rain",
    mediaDisclosure: "Approved generated weather atmosphere used to test a flexible closing phase, not a record of Shore Picnic.",
    experienceNames: ["Shore Picnic"],
  },
] as const;

function requireExperience(name: ExperienceName) {
  const experience = experiences.find((candidate) => candidate.name === name);
  if (!experience) throw new Error(`Missing canonical Dalisara experience: ${name}`);
  return experience;
}

const rhythmPhases: RhythmPhase[] = phaseDefinitions.map((phase) => {
  const media = mediaAssets[phase.mediaKey];
  return {
    id: phase.id,
    label: phase.label,
    shortLabel: phase.shortLabel,
    title: phase.title,
    introduction: phase.introduction,
    media: {
      id: media.id,
      src: media.src,
      alt: media.alt,
      disclosure: phase.mediaDisclosure,
    },
    experiences: phase.experienceNames.map((name) => {
      const experience = requireExperience(name);
      return {
        name: experience.name,
        duration: experience.duration,
        kind: experience.kind,
        detail: experience.detail,
        condition: experience.condition,
      };
    }),
  };
});

export default function Phase10BExperiencesPage() {
  return (
    <main className={styles.page} id="main-content">
      <header className={styles.arrival}>
        <div className={styles.arrivalIndex} aria-hidden="true">
          <span>T2</span>
          <span>Rhythm</span>
        </div>
        <div className={styles.arrivalCopy}>
          <p className={styles.mode}>Experiences · broad phases, not a timetable</p>
          <h1>A day shaped by conditions.</h1>
          <p className={styles.lead}>Six experiences move between early water, an open day, the kitchen, and an unfixed hour near shore. Time provides orientation without pretending to publish an operating schedule.</p>
        </div>
        <p className={styles.truth}>This local prototype uses approved fictional or non-documentary project imagery to test temporal art direction. Proxy images are identified, and no exact activity time is implied.</p>
        <div className={styles.arrivalLight} aria-hidden="true" />
      </header>

      <ExperienceRhythm phases={rhythmPhases} />

      <aside className={styles.boundary} aria-label="Experience planning boundary">
        <p>Conditions remain part of every choice.</p>
        <p>Marine and shore experiences depend on weather, safety, water conditions, and operator availability. Wildlife sightings are never guaranteed.</p>
      </aside>
    </main>
  );
}
