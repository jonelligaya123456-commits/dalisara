import type { Metadata } from "next";
import Link from "next/link";
import { faqGroups } from "@/content/policies";
import { SiteShell } from "@/components/SiteShell";
import utility from "../utility-pages.module.css";
import styles from "./faq.module.css";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Clear answers about planning, rates, seasons, families, access, and conditions for the fictional Dalisara stay experience.",
};

function groupId(title: string) {
  return `faq-${title.toLowerCase().replaceAll(" ", "-")}`;
}

export default function FaqPage() {
  return (
    <SiteShell>
      <main id="main-content">
        <header className={utility.compactIntro}>
          <p className={utility.kicker}>Questions, directly answered</p>
          <div><h1>Find the fact you need.</h1></div>
          <p className={utility.lead}>Open a question for a concise answer. Detailed conditions remain available in the <Link className={utility.textLink} href="/policies" prefetch={false}>stay policies</Link>.</p>
        </header>

        <div className={styles.directory}>
          <nav aria-label="FAQ categories">
            <p>Browse by topic</p>
            <ul>{faqGroups.map((group, index) => <li key={group.title}><a href={`#${groupId(group.title)}`}><span>{String(index + 1).padStart(2, "0")}</span>{group.title}</a></li>)}</ul>
          </nav>

          <div className={styles.groups}>
            {faqGroups.map((group, groupIndex) => (
              <section id={groupId(group.title)} key={group.title} aria-labelledby={`${groupId(group.title)}-title`}>
                <header><span>{String(groupIndex + 1).padStart(2, "0")}</span><h2 id={`${groupId(group.title)}-title`}>{group.title}</h2></header>
                <div className={styles.questions}>
                  {group.items.map((item) => (
                    <details key={item.question}>
                      <summary><span>{item.question}</span></summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
