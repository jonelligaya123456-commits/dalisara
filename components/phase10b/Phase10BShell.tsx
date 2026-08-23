import Link from "next/link";
import type { ReactNode } from "react";
import { brand } from "@/content/brand";
import { Phase10BNav } from "./Phase10BNav";
import styles from "./Phase10BShell.module.css";

export function Phase10BShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href="#main-content">
        Skip to prototype content
      </a>
      <header className={styles.header} data-phase10b-review-shell>
        <div className={styles.headerInner}>
          <Link
            className={styles.wordmark}
            href="/__phase10b/home"
            prefetch={false}
            aria-label="Dalisara Phase 10B Home prototype"
          >
            <span>{brand.name}</span>
            <small>Phase 10B · Local review</small>
          </Link>
          <Phase10BNav />
        </div>
      </header>
      {children}
      <footer className={styles.footer}>
        <div>
          <p className={styles.footerMark}>{brand.name}</p>
          <p>One resort. Four experience modes.</p>
        </div>
        <p>
          Private local prototype · fictional resort concept · no live inventory,
          reservation, payment, or enquiry is created.
        </p>
      </footer>
    </div>
  );
}
