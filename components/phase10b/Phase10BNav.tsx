"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Phase10BShell.module.css";

const reviewRoutes = [
  { href: "/__phase10b/home", label: "Home" },
  { href: "/__phase10b/stays", label: "Stays" },
  { href: "/__phase10b/experiences", label: "Experiences" },
  { href: "/__phase10b/shore-pavilion", label: "Shore Pavilion" },
] as const;

export function Phase10BNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.nav} aria-label="Phase 10B prototype review">
      <ul>
        {reviewRoutes.map((route) => (
          <li key={route.href}>
            <Link
              href={route.href}
              prefetch={false}
              aria-current={pathname === route.href ? "page" : undefined}
            >
              {route.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
