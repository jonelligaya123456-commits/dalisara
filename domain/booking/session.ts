import { isAccommodationAvailable } from "./availability";
import { isRatePlanEligible } from "./pricing";
import { accommodationIds, transferAddOnIds, type AccommodationId, type JourneyStep, type RatePlanId, type SearchCriteria, type TransferAddOnId } from "./types";
import { enumerateStayNights, parseDateOnly } from "./dates";

export const SESSION_KEY = "dalisara.booking-draft";
export const SESSION_VERSION = 2;

export type SessionDraft = {
  version: typeof SESSION_VERSION;
  search: SearchCriteria;
  selectedAccommodation: AccommodationId | null;
  selectedRatePlan: RatePlanId | null;
  selectedTransfer: TransferAddOnId;
  step: JourneyStep;
};

const ratePlanIds: RatePlanId[] = ["flexible", "advance-purchase", "stay-longer"];
const journeySteps: JourneyStep[] = ["configure", "guest-details", "review"];
const exactKeys = (value: Record<string, unknown>, keys: string[]) => Object.keys(value).length === keys.length && keys.every((key) => key in value);
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const isIntegerInRange = (value: unknown, minimum: number, maximum: number): value is number => Number.isInteger(value) && Number(value) >= minimum && Number(value) <= maximum;

function isStoredSearch(value: unknown): value is SearchCriteria {
  return isRecord(value)
    && exactKeys(value, ["checkIn", "checkOut", "adults", "children", "infants"])
    && typeof value.checkIn === "string" && parseDateOnly(value.checkIn) !== null
    && typeof value.checkOut === "string" && parseDateOnly(value.checkOut) !== null
    && isIntegerInRange(value.adults, 1, 8)
    && isIntegerInRange(value.children, 0, 8)
    && isIntegerInRange(value.infants, 0, 4);
}

function isSessionDraft(value: unknown): value is SessionDraft {
  return isRecord(value)
    && exactKeys(value, ["version", "search", "selectedAccommodation", "selectedRatePlan", "selectedTransfer", "step"])
    && value.version === SESSION_VERSION
    && isStoredSearch(value.search)
    && (value.selectedAccommodation === null || accommodationIds.includes(value.selectedAccommodation as AccommodationId))
    && (value.selectedRatePlan === null || ratePlanIds.includes(value.selectedRatePlan as RatePlanId))
    && transferAddOnIds.includes(value.selectedTransfer as TransferAddOnId)
    && journeySteps.includes(value.step as JourneyStep);
}

export function parseSessionDraft(raw: string | null): { valid: true; draft: SessionDraft } | { valid: false } {
  if (!raw) return { valid: false };
  try {
    const parsed: unknown = JSON.parse(raw);
    return isSessionDraft(parsed) ? { valid: true, draft: parsed } : { valid: false };
  } catch {
    return { valid: false };
  }
}

export function reconcileSessionDraft(draft: SessionDraft, authoritativeSearch: SearchCriteria): {
  search: SearchCriteria;
  selectedAccommodation: AccommodationId | null;
  selectedRatePlan: RatePlanId | null;
  selectedTransfer: TransferAddOnId;
  step: JourneyStep;
  invalidationMessage?: string;
  guestRefreshMessage?: string;
} {
  let selectedAccommodation = draft.selectedAccommodation;
  let selectedRatePlan = draft.selectedRatePlan;
  let invalidationMessage: string | undefined;
  if (selectedAccommodation && !isAccommodationAvailable(selectedAccommodation, authoritativeSearch)) {
    selectedAccommodation = null;
    selectedRatePlan = null;
    invalidationMessage = "Your earlier accommodation choice no longer fits the current dates, party, or simulated availability. Please choose another stay.";
  }
  const nights = enumerateStayNights(authoritativeSearch.checkIn, authoritativeSearch.checkOut).length;
  if (selectedRatePlan && !isRatePlanEligible(selectedRatePlan, nights)) {
    selectedRatePlan = null;
    invalidationMessage = "Your earlier rate plan is no longer eligible for this stay and has been cleared.";
  }
  const restoredReview = draft.step === "review";
  return {
    search: authoritativeSearch,
    selectedAccommodation,
    selectedRatePlan,
    selectedTransfer: draft.selectedTransfer,
    step: selectedAccommodation ? (restoredReview ? "guest-details" : draft.step) : "configure",
    invalidationMessage,
    guestRefreshMessage: restoredReview ? "Personal details are not stored. Please enter them again before review." : undefined,
  };
}

export function createSessionDraft(input: {
  search: SearchCriteria;
  selectedAccommodation: AccommodationId | null;
  selectedRatePlan: RatePlanId | null;
  selectedTransfer: TransferAddOnId;
  step: JourneyStep;
}): SessionDraft {
  return { version: SESSION_VERSION, ...input };
}
