import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { BookingJourney } from "@/components/booking/BookingJourney";
import { PageIntro, TruthNotice } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import styles from "./plan.module.css";

export const metadata: Metadata = { title: "Plan a stay", description: "Review the shape of a Dalisara stay, including dates, guests, accommodation, rates, and policies." };

export default function PlanYourStayPage() {
  return <SiteShell active="/plan-your-stay"><main id="main-content">
    <PageIntro eyebrow="Plan your stay" title="From a clear choice to one complete review." lead="Configure one accommodation, enter the minimum guest details, reconcile every price component, and complete a local simulated confirmation." tone="quiet" />
    <div className={styles.notice}><TruthNotice>Dalisara is a fictional resort concept. This booking experience is a portfolio simulation and does not create a real reservation or charge a payment method.</TruthNotice></div>
    <Suspense fallback={<div className={styles.fallback}><h2>Stay planning</h2><p>Your selected stay will appear here after the local booking state is restored.</p><Link href="/stays">Return to stay search</Link></div>}><BookingJourney /></Suspense>
  </main></SiteShell>;
}
