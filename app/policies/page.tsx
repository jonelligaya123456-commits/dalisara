import type { Metadata } from "next";
import Link from "next/link";
import { policyGroups } from "@/content/policies";
import { SiteShell } from "@/components/SiteShell";
import utility from "../utility-pages.module.css";
import styles from "./policies.module.css";

export const metadata: Metadata = {
  title: "Stay policies",
  description: "Deterministic rates, seasons, occupancy, cancellation, transfer, and stay conditions for the fictional Dalisara booking simulation.",
};

export default function PoliciesPage() {
  return (
    <SiteShell>
      <main id="main-content">
        <header className={utility.intro}>
          <div>
            <p className={utility.kicker}>Rules before commitment</p>
            <h1>Stay terms, made readable.</h1>
          </div>
          <p>These are the deterministic conditions used by Dalisara&apos;s fictional booking journey. For short answers, begin with the <Link className={utility.textLink} href="/faq" prefetch={false}>frequently asked questions</Link>.</p>
        </header>

        <nav className={styles.index} aria-label="Policy sections">
          <p>Policy index</p>
          <ol>{policyGroups.map((group) => <li key={group.id}><a href={`#${group.id}`}><span>{group.number}</span>{group.title}</a></li>)}</ol>
        </nav>

        <div className={styles.policies}>
          {policyGroups.map((group) => (
            <section id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
              <header>
                <span>{group.number}</span>
                <div><h2 id={`${group.id}-title`}>{group.title}</h2><p>{group.summary}</p></div>
              </header>
              <dl>{group.terms.map((term) => <div key={term.label}><dt>{term.label}</dt><dd>{term.value}</dd></div>)}</dl>
              <ul>{group.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </section>
          ))}
        </div>

        <aside className={styles.simulationNote} aria-label="Payment simulation boundary">
          <strong>Portfolio boundary</strong>
          <p>All availability, deposits, balances, cancellations, credits, and refunds are simulated. No inventory is queried, no reservation is created, and no payment is processed.</p>
        </aside>
      </main>
    </SiteShell>
  );
}
