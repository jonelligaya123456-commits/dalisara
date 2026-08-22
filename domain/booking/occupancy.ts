import { accommodationCanon } from "./canon";
import type { AccommodationId, EligibilityReasonCode, Party } from "./types";

export type OccupancyResult = { eligible: true } | { eligible: false; code: EligibilityReasonCode };

export function totalGuests(party: Party) {
  return party.adults + party.children + party.infants;
}

export function validateOccupancy(accommodationId: AccommodationId, party: Party): OccupancyResult {
  const stay = accommodationCanon[accommodationId];
  const total = totalGuests(party);
  if (party.adults < 1) return { eligible: false, code: "NO_ADULT" };
  if (stay.adultsOnly && (party.children > 0 || party.infants > 0)) return { eligible: false, code: "ADULTS_ONLY" };
  if (party.adults > stay.maximumAdults) return { eligible: false, code: "ADULT_LIMIT" };
  if (party.children > stay.maximumChildren) return { eligible: false, code: "CHILD_LIMIT" };
  if (party.infants > stay.maximumInfants) return { eligible: false, code: "INFANT_LIMIT" };
  if (total > stay.physicalMaximum) return { eligible: false, code: "OCCUPANCY_LIMIT" };

  if (accommodationId === "dalisara-house" && party.infants === 0 && total === 6) {
    const supported = (party.adults === 4 && party.children === 2)
      || (party.adults === 3 && party.children === 3)
      || (party.adults === 2 && party.children === 4);
    if (!supported) return { eligible: false, code: "UNSUPPORTED_BEDDING" };
  }

  return { eligible: true };
}

export function occupancyReason(code: EligibilityReasonCode) {
  const messages: Record<EligibilityReasonCode, string> = {
    ADULT_LIMIT: "This accommodation does not support that many adults.",
    ADULTS_ONLY: "Pool Villa is adults only and cannot accommodate children or infants.",
    CHILD_LIMIT: "This accommodation does not support that many children within its approved bedding.",
    INFANT_LIMIT: "This accommodation does not support that infant configuration.",
    NO_ADULT: "At least one adult is required for this simulated stay.",
    OCCUPANCY_LIMIT: "This party exceeds the accommodation's physical capacity.",
    UNSUPPORTED_BEDDING: "The total may fit physically, but the approved beds do not support this adult and child combination.",
  };
  return messages[code];
}
