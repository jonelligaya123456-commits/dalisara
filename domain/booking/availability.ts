import { accommodationCanon } from "./canon";
import { validateStayDates } from "./dates";
import { occupancyReason, validateOccupancy } from "./occupancy";
import { accommodationIds, type AccommodationId, type AvailabilityReasonCode, type SearchCriteria } from "./types";

const defaultRemaining: Record<AccommodationId, number> = {
  "grove-pavilion": 3,
  "shore-pavilion": 4,
  "pool-villa": 2,
  "family-pool-villa": 2,
  "dalisara-house": 1,
};

const noResultsDates = ["2026-09-01", "2026-09-02", "2026-09-03"] as const;

const availabilityByNight: Record<string, Partial<Record<AccommodationId, number>>> = {
  ...Object.fromEntries(noResultsDates.map((date) => [date, Object.fromEntries(accommodationIds.map((id) => [id, 0]))])),
  "2026-11-10": { "shore-pavilion": 0 },
  "2026-11-11": { "shore-pavilion": 0 },
};

export const availabilityFixture = {
  version: "DAL-AVAIL-1",
  documentedNoResultsStay: { checkIn: "2026-09-01", checkOut: "2026-09-04" },
  categoryUnavailableStay: { checkIn: "2026-11-10", checkOut: "2026-11-13", accommodationId: "shore-pavilion" as const },
};

export type AccommodationAvailability = {
  accommodationId: AccommodationId;
  eligible: boolean;
  available: boolean;
  remaining: number;
  reasonCode?: AvailabilityReasonCode;
  reason?: string;
};

function dateReason(code: AvailabilityReasonCode, required?: number) {
  if (code === "CHECKOUT_NOT_AFTER_CHECKIN") return "Check-out must be after check-in.";
  if (code === "STAY_TOO_LONG") return "The simulated online journey supports stays of up to 14 nights.";
  if (code === "FESTIVE_MINIMUM") return "Any stay containing a Festive night requires at least five nights.";
  if (code === "MINIMUM_STAY") return `This check-in season requires at least ${required} nights.`;
  return "The stay dates are not eligible.";
}

export function getAvailability(criteria: SearchCriteria): AccommodationAvailability[] {
  const dates = validateStayDates(criteria.checkIn, criteria.checkOut);
  if (!dates.valid) {
    return accommodationIds.map((accommodationId) => ({
      accommodationId, eligible: false, available: false, remaining: 0,
      reasonCode: dates.code, reason: dateReason(dates.code, dates.required),
    }));
  }

  return accommodationIds.map((accommodationId) => {
    const occupancy = validateOccupancy(accommodationId, criteria);
    if (!occupancy.eligible) {
      return { accommodationId, eligible: false, available: false, remaining: 0, reasonCode: occupancy.code, reason: occupancyReason(occupancy.code) };
    }
    const remaining = Math.min(
      accommodationCanon[accommodationId].inventory,
      ...dates.nights.map((night) => availabilityByNight[night]?.[accommodationId] ?? defaultRemaining[accommodationId]),
    );
    if (remaining === 0) {
      return { accommodationId, eligible: true, available: false, remaining, reasonCode: "FIXTURE_UNAVAILABLE" as const, reason: "Not available for these dates in the deterministic simulation." };
    }
    return { accommodationId, eligible: true, available: true, remaining };
  });
}

export function isAccommodationAvailable(accommodationId: AccommodationId, criteria: SearchCriteria) {
  return getAvailability(criteria).find((result) => result.accommodationId === accommodationId)?.available === true;
}
