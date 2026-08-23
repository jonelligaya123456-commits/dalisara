import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Phase10BShell } from "@/components/phase10b/Phase10BShell";

export const metadata: Metadata = {
  title: {
    default: "Phase 10B unified experience prototype",
    template: "%s — Dalisara Phase 10B",
  },
  description:
    "A private local Dalisara prototype comparing four coordinated discovery experience modes.",
  robots: { index: false, follow: false },
};

export default function Phase10BLayout({ children }: { children: ReactNode }) {
  return <Phase10BShell>{children}</Phase10BShell>;
}
