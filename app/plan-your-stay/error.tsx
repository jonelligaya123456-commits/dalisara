"use client";

import { SESSION_KEY } from "@/domain/booking/session";
import { useRouter } from "next/navigation";

export default function PlanError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();
  function restart() {
    sessionStorage.removeItem(SESSION_KEY);
    reset();
    router.push("/stays");
  }
  return <main id="main-content" className="reading-shell"><h1>Stay planning needs a fresh start.</h1><p>The local simulation could not continue safely. No reservation, payment, or message was created.</p><button type="button" onClick={restart}>Restart stay planning</button></main>;
}
