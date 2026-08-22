import { accommodationCanon, CHILD_SUPPLEMENT_PHP, ratePlans } from "./canon";
import { cancellationBoundary, enumerateStayNights, seasonForDate } from "./dates";
import { totalGuests, validateOccupancy } from "./occupancy";
import { calculateTransferPrice } from "./transfers";
import type { AccommodationId, RatePlanId, SearchCriteria, TransferAddOnId } from "./types";

export const ODD_PESO_SPLIT_POLICY_GAP = "PRICING POLICY DECISION REQUIRED - ODD-PESO 50/50 SPLIT";

function exactPercent(value: number, percent: number) {
  const numerator = value * percent;
  if (numerator % 100 !== 0) throw new Error("PRICING_POLICY_GAP: percentage does not reconcile in whole pesos");
  return numerator / 100;
}

function calculatePaymentAmounts(value: number, paymentPercent: 50 | 100) {
  if (paymentPercent === 100) return { status: "reconciled" as const, dueNow: value, remainingBalance: 0, policyGap: null };
  if (value % 2 !== 0) return { status: "policy-gap" as const, dueNow: null, remainingBalance: null, policyGap: ODD_PESO_SPLIT_POLICY_GAP };
  return { status: "reconciled" as const, dueNow: value / 2, remainingBalance: value / 2, policyGap: null };
}

export function chargeableChildren(accommodationId: AccommodationId, criteria: SearchCriteria) {
  const stay = accommodationCanon[accommodationId];
  return Math.min(criteria.children, Math.max(0, totalGuests(criteria) - stay.standardOccupancy));
}

export function isRatePlanEligible(ratePlanId: RatePlanId, nights: number) {
  return nights >= ratePlans[ratePlanId].minimumNights;
}

export function calculateBookingPrice(accommodationId: AccommodationId, criteria: SearchCriteria, ratePlanId: RatePlanId, transferAddOnId: TransferAddOnId = "none") {
  const occupancy = validateOccupancy(accommodationId, criteria);
  if (!occupancy.eligible) throw new Error(`Ineligible occupancy: ${occupancy.code}`);
  const stayNights = enumerateStayNights(criteria.checkIn, criteria.checkOut);
  if (!isRatePlanEligible(ratePlanId, stayNights.length)) throw new Error("RATE_PLAN_NOT_ELIGIBLE");
  const stay = accommodationCanon[accommodationId];
  const nightly = stayNights.map((date) => {
    const season = seasonForDate(date);
    return { date, season, rate: stay.rates[season] };
  });
  const accommodationSubtotal = nightly.reduce((total, night) => total + night.rate, 0);
  const accommodationDiscount = exactPercent(accommodationSubtotal, ratePlans[ratePlanId].discountPercent);
  const discountedAccommodationSubtotal = accommodationSubtotal - accommodationDiscount;
  const chargedChildren = chargeableChildren(accommodationId, criteria);
  const childSupplement = chargedChildren * CHILD_SUPPLEMENT_PHP * stayNights.length;
  const transfer = calculateTransferPrice(transferAddOnId, criteria);
  const addOns = transfer;
  const finalTotal = discountedAccommodationSubtotal + childSupplement + transfer;
  const payment = calculatePaymentAmounts(finalTotal, ratePlans[ratePlanId].paymentPercent);
  return {
    nightly,
    nights: stayNights.length,
    accommodationSubtotal,
    accommodationDiscount,
    discountedAccommodationSubtotal,
    chargeableChildren: chargedChildren,
    childSupplement,
    transferAddOnId,
    transfer,
    addOns,
    finalTotal,
    ...payment,
    cancellationBoundary: ratePlanId === "advance-purchase" ? null : cancellationBoundary(criteria.checkIn),
  };
}

export function formatPeso(value: number) {
  return new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(value);
}
