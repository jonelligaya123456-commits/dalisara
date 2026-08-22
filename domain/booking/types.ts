export const accommodationIds = [
  "grove-pavilion",
  "shore-pavilion",
  "pool-villa",
  "family-pool-villa",
  "dalisara-house",
] as const;

export type AccommodationId = (typeof accommodationIds)[number];
export type Season = "green" | "high" | "festive";
export type RatePlanId = "flexible" | "advance-purchase" | "stay-longer";
export const transferAddOnIds = ["none", "puerto-princesa-private", "san-vicente-pickup"] as const;
export type TransferAddOnId = (typeof transferAddOnIds)[number];

export type Party = {
  adults: number;
  children: number;
  infants: number;
};

export type SearchCriteria = Party & {
  checkIn: string;
  checkOut: string;
};

export type EligibilityReasonCode =
  | "ADULT_LIMIT"
  | "ADULTS_ONLY"
  | "CHILD_LIMIT"
  | "INFANT_LIMIT"
  | "NO_ADULT"
  | "OCCUPANCY_LIMIT"
  | "UNSUPPORTED_BEDDING";

export type DateReasonCode =
  | "CHECKOUT_NOT_AFTER_CHECKIN"
  | "FESTIVE_MINIMUM"
  | "MINIMUM_STAY"
  | "STAY_TOO_LONG";

export type AvailabilityReasonCode = EligibilityReasonCode | DateReasonCode | "FIXTURE_UNAVAILABLE";

export type JourneyStep = "configure" | "guest-details" | "review";

export type GuestDetails = {
  fullName: string;
  email: string;
  phone?: string;
};
