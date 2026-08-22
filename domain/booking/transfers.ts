import { totalGuests } from "./occupancy";
import type { Party, TransferAddOnId } from "./types";

export type TransferAddOn = {
  id: TransferAddOnId;
  name: string;
  route: string;
  priceCopy: string;
};

export const transferAddOns: Record<TransferAddOnId, TransferAddOn> = {
  none: {
    id: "none",
    name: "No transfer",
    route: "I will arrange arrival independently.",
    priceCopy: "₱0",
  },
  "puerto-princesa-private": {
    id: "puerto-princesa-private",
    name: "Puerto Princesa private transfer",
    route: "One way · one private vehicle for 1–8 guests",
    priceCopy: "₱9,500 for 1–4 guests · ₱13,500 for 5–8 guests",
  },
  "san-vicente-pickup": {
    id: "san-vicente-pickup",
    name: "San Vicente pickup",
    route: "One way · one vehicle",
    priceCopy: "₱2,500 per vehicle",
  },
};

export function calculateTransferPrice(transferAddOnId: TransferAddOnId, party: Party) {
  if (transferAddOnId === "none") return 0;
  if (transferAddOnId === "san-vicente-pickup") return 2500;
  const guests = totalGuests(party);
  if (guests < 1 || guests > 8) throw new Error("TRANSFER_PARTY_OUT_OF_RANGE");
  return guests <= 4 ? 9500 : 13500;
}
