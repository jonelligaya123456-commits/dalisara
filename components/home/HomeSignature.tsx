import { mediaAssets } from "@/content/media";
import { HomeTransition } from "./HomeTransition";
import styles from "./HomeSignature.module.css";

const orientationZones = [
  ["A", "Arrival Grove", "Reception, guest lounge, transfer drop-off, and the primary buggy point."],
  ["B", "Grove Quarter", "Eight Grove Pavilions, quiet paths, and an accessible accommodation route."],
  ["C", "Family Garden", "Six Family Pool Villas with planted separation near the main pool and restaurant."],
  ["D", "Social Heart", "Shore Kitchen, Canopy Bar, Garden Table, Main Pool, and shaded seating."],
  ["E", "Shore Line", "Ten Shore Pavilions and pedestrian paths toward public beach access."],
  ["F", "Pool Villa Garden", "Six adults-only Pool Villas in the quieter north-western garden."],
  ["G", "Quiet North", "Wellness House, Movement Pavilion, fitness room, and quiet courtyard."],
  ["H", "Dalisara Houses", "Two separated outer coastal anchors for larger parties."],
  ["I", "Service Edge", "Screened non-public receiving, staff, housekeeping, waste, plant, and utility functions."],
] as const;

export function HomeSignature() {
  return (
    <section className={styles.signature} aria-labelledby="home-signature-title">
      <header className={styles.heading}>
        <p>From inland arrival to western sea</p>
        <h2 id="home-signature-title">The property becomes the view.</h2>
        <span>Follow the coast by degrees. The spatial passage adds depth; the complete orientation remains available in the reading order below.</span>
      </header>

      <HomeTransition
        approach={mediaAssets.arrivalThreshold}
        grove={mediaAssets.groveWalk}
        horizon={mediaAssets.horizon}
      />

      <div className={styles.orientation}>
        <header>
          <p>Property orientation</p>
          <h3>Nine zones, held in one coastal sequence.</h3>
          <span>Qualitative relationships only. This fictional diagram is not to scale and contains no real coordinates, parcel boundary, street address, or location pin.</span>
        </header>
        <ol>
          {orientationZones.map(([letter, name, description]) => (
            <li key={letter}>
              <span>{letter}</span>
              <div><strong>{name}</strong><small>{description}</small></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
