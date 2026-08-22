import Link from "next/link";
import type { ReactNode } from "react";
import { brand, navigation, utilityNavigation } from "@/content/brand";
import styles from "./SiteShell.module.css";

type SiteShellProps = {
  children: ReactNode;
  active?: string;
};

function NavItems({ active, compact = false }: { active?: string; compact?: boolean }) {
  return (
    <ul className={compact ? styles.compactNavList : styles.navList}>
      {navigation.map((item) => (
        <li key={item.href}>
          <Link href={item.href} prefetch={false} aria-current={active === item.href ? "page" : undefined}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SiteShell({ children, active }: SiteShellProps) {
  return (
    <>
      <a className={styles.skipLink} href="#main-content">Skip to main content</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.wordmark} href="/" prefetch={false} aria-label="Dalisara home">
            <span>{brand.name}</span>
          </Link>
          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <NavItems active={active} />
          </nav>
          <Link className={styles.planLink} href="/plan-your-stay" prefetch={false} aria-current={active === "/plan-your-stay" ? "page" : undefined}>
            Plan a stay
          </Link>
          <details className={styles.mobileNav}>
            <summary>Menu</summary>
            <div className={styles.mobilePanel}>
              <nav aria-label="Mobile navigation">
                <NavItems active={active} compact />
              </nav>
              <Link className={styles.mobilePlan} href="/plan-your-stay" prefetch={false}>Plan a stay</Link>
            </div>
          </details>
        </div>
      </header>
      {children}
      <footer className={styles.footer}>
        <div className={styles.footerLead}>
          <p className={styles.footerWordmark}>{brand.name}</p>
          <p>{brand.line}</p>
        </div>
        <nav aria-label="Planning and information">
          <ul className={styles.footerLinks}>
            {utilityNavigation.map((item) => (
              <li key={item.href}><Link href={item.href} prefetch={false}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Project information">
          <ul className={styles.footerLinks}>
            <li><Link href="/privacy" prefetch={false}>Privacy</Link></li>
            <li><Link href="/project-note" prefetch={false}>Project note</Link></li>
          </ul>
        </nav>
        <p className={styles.footerBoundary}>A fictional resort concept and portfolio simulation. No reservation, payment, or hotel enquiry is created.</p>
      </footer>
    </>
  );
}
