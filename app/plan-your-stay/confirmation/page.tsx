import type { Metadata } from "next";
import { PageIntro, TextLink, TruthNotice } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = { title: "Confirmation unavailable", description: "A safe recovery page for the local Dalisara booking simulation." };

export default function DirectConfirmationPage() {
  return <SiteShell active="/plan-your-stay"><main id="main-content">
    <PageIntro eyebrow="Simulated confirmation" title="There is no active completed stay." lead="Confirmation exists only immediately after a completed local simulation. It is not persisted and cannot be opened as a booking record." tone="quiet" />
    <div className="reading-shell"><TruthNotice>No reservation was found because Dalisara creates no real or persistent booking record.</TruthNotice><p><TextLink href="/stays">Start planning a stay</TextLink></p></div>
  </main></SiteShell>;
}
