import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Primitives.module.css";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className={styles.eyebrow} data-eyebrow>{children}</p>;
}

export function TextLink({ href, children, inverse = false }: { href: string; children: ReactNode; inverse?: boolean }) {
  return <Link className={inverse ? styles.inverseLink : styles.textLink} href={href} prefetch={false}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function ActionLink({ href, children, inverse = false }: { href: string; children: ReactNode; inverse?: boolean }) {
  return <Link className={inverse ? styles.secondaryAction : styles.primaryAction} href={href} prefetch={false}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function PageIntro({ eyebrow, title, lead, align = "left", tone = "editorial" }: { eyebrow: string; title: string; lead: string; align?: "left" | "offset"; tone?: "editorial" | "quiet" }) {
  return (
    <header className={`${styles.pageIntro} ${align === "offset" ? styles.offset : ""} ${tone === "quiet" ? styles.quiet : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      <p>{lead}</p>
    </header>
  );
}

export function FactList({ items }: { items: Array<{ label: string; value: string }> }) {
  return (
    <dl className={styles.factList}>
      {items.map((item) => (
        <div key={`${item.label}-${item.value}`}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TruthNotice({ children }: { children: ReactNode }) {
  return <aside className={styles.truthNotice} aria-label="Project boundary"><span>Project note</span><p>{children}</p></aside>;
}
