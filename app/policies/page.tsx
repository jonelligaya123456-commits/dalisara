import type { Metadata } from "next";
import { faqGroups } from "@/content/policies";
import { PageIntro } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./policies.module.css";

export const metadata: Metadata = { title: "FAQ and policies", description: "Approved stay, rate, season, cancellation, family, access, and conditions information for fictional Dalisara." };

export default function PoliciesPage() {
  return <SiteShell><main id="main-content">
    <PageIntro eyebrow="Facts before commitment" title="Policies in normal-sized type." lead="Rates, occupancy, minimum stays, cancellation, access, and weather conditions remain visible from the start of planning." tone="quiet" />
    <div className={styles.groups}>{faqGroups.map((group) => <section key={group.title} aria-labelledby={`group-${group.title.toLowerCase().replaceAll(" ", "-")}`}><h2 id={`group-${group.title.toLowerCase().replaceAll(" ", "-")}`}>{group.title}</h2><div className={styles.questions}>{group.items.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>)}</div>
  </main></SiteShell>;
}
