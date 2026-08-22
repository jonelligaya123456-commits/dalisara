import { accommodationCanon } from "@/domain/booking/canon";
import type { AccommodationId } from "@/domain/booking/types";

function maximumOccupancy(id: AccommodationId) {
  const stay = accommodationCanon[id];
  if (id === "pool-villa") return `${stay.physicalMaximum} guests total; adults only`;
  if (id === "family-pool-villa" || id === "dalisara-house") {
    return `${stay.physicalMaximum} guests total; maximum ${stay.maximumAdults} adults; up to ${stay.maximumChildren} children subject to bedding`;
  }
  return `${stay.physicalMaximum} guests total; maximum ${stay.maximumAdults} adults and ${stay.maximumChildren} child`;
}

export const accommodationResultCopy = {
  "grove-pavilion": {
    location: "Grove Quarter",
    summary: "Deeper shade, planted privacy, and a covered terrace made for quiet hours in the Grove.",
    maximumOccupancy: maximumOccupancy("grove-pavilion"),
  },
  "shore-pavilion": {
    location: "Shore Line",
    summary: "A sheltered outdoor room and the closest connection to the coast without a private pool.",
    maximumOccupancy: maximumOccupancy("shore-pavilion"),
  },
  "pool-villa": {
    location: "Pool Villa Garden",
    summary: "An adults-only one-bedroom villa with a private plunge pool and stronger garden separation.",
    maximumOccupancy: maximumOccupancy("pool-villa"),
  },
  "family-pool-villa": {
    location: "Family Garden",
    summary: "Two proper bedrooms, shared living space, and a private family pool within planted separation.",
    maximumOccupancy: maximumOccupancy("family-pool-villa"),
  },
  "dalisara-house": {
    location: "Outer coastal anchors",
    summary: "The widest shared living space, two private bedroom suites, and a long-stay veranda for up to six guests.",
    maximumOccupancy: maximumOccupancy("dalisara-house"),
  },
} as const satisfies Record<AccommodationId, { location: string; summary: string; maximumOccupancy: string }>;
