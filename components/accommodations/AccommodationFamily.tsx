import type { Accommodation } from "@/content/types";
import { DalisaraHouse } from "./DalisaraHouse";
import { FamilyPoolVilla } from "./FamilyPoolVilla";
import { GrovePavilion } from "./GrovePavilion";
import { PoolVilla } from "./PoolVilla";

export function AccommodationFamily({ stay }: { stay: Accommodation }) {
  switch (stay.slug) {
    case "grove-pavilion":
      return <GrovePavilion stay={stay} />;
    case "pool-villa":
      return <PoolVilla stay={stay} />;
    case "family-pool-villa":
      return <FamilyPoolVilla stay={stay} />;
    case "dalisara-house":
      return <DalisaraHouse stay={stay} />;
    default:
      throw new Error(`Unsupported accommodation family route: ${stay.slug}`);
  }
}
