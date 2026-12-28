import { mediaAssets } from "@/content/media";
import { HomeTransition } from "./HomeTransition";
import { HomeZoneAtlas } from "./HomeZoneAtlas";
import styles from "./HomeSignature.module.css";

export function HomeSignature() {
  return (
    <section className={styles.signature} aria-labelledby="home-signature-title">
      <header className={styles.heading}>
        <p>From inland arrival to western sea</p>
        <h2 id="home-signature-title">The property becomes the view.</h2>
        <span>Follow the coast by degrees. The spatial passage adds depth; the complete orientation remains available in the interactive atlas below.</span>
      </header>

      <HomeTransition
        approach={mediaAssets.arrivalThreshold}
        grove={mediaAssets.groveWalk}
        horizon={mediaAssets.horizon}
      />

      <HomeZoneAtlas />
    </section>
  );
}
