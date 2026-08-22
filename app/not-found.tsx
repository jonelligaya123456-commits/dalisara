import { TextLink } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./not-found.module.css";

export default function NotFound() {
  return <SiteShell><main id="main-content" className={styles.notFound}><p>404 · Beyond the path</p><h1>This part of the coast is not on the map.</h1><div><p>The page may have moved, or the route may never have belonged to the fictional Dalisara property.</p><TextLink href="/">Return to Dalisara</TextLink><TextLink href="/stays">Browse stays</TextLink></div></main></SiteShell>;
}
