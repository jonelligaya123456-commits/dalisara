import { describe, expect, it } from "vitest";
import { accommodationCanon } from "./canon";
import { addCalendarDays, validateStayDates } from "./dates";
import { validateOccupancy } from "./occupancy";
import { accommodationIds, transferAddOnIds, type SearchCriteria } from "./types";
import { calculateBookingPrice, chargeableChildren, isRatePlanEligible } from "./pricing";

describe("authoritative pricing pipeline", () => {
  it("reconciles the canonical Shore Pavilion Green examples", () => {
    const criteria = { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 };
    expect(calculateBookingPrice("shore-pavilion", criteria, "flexible")).toMatchObject({
      nights: 4, accommodationSubtotal: 128000, accommodationDiscount: 0,
      finalTotal: 128000, dueNow: 64000, remainingBalance: 64000, cancellationBoundary: "2026-09-28",
    });
    expect(calculateBookingPrice("shore-pavilion", criteria, "advance-purchase")).toMatchObject({
      accommodationDiscount: 19200, finalTotal: 108800, dueNow: 108800, remainingBalance: 0,
    });
    expect(isRatePlanEligible("stay-longer", 4)).toBe(false);
  });

  it("prices each night across Green to High", () => {
    const result = calculateBookingPrice("shore-pavilion", { checkIn: "2026-10-30", checkOut: "2026-11-02", adults: 2, children: 0, infants: 0 }, "flexible");
    expect(result.nightly.map(({ season, rate }) => [season, rate])).toEqual([["green", 32000], ["green", 32000], ["high", 38500]]);
    expect(result.accommodationSubtotal).toBe(102500);
  });

  it("prices High to Festive and validates the five-night policy separately", () => {
    const result = calculateBookingPrice("shore-pavilion", { checkIn: "2026-12-19", checkOut: "2026-12-24", adults: 2, children: 0, infants: 0 }, "flexible");
    expect(result.accommodationSubtotal).toBe(212500);
    expect(result.nights).toBe(5);
  });

  it("reconciles the Family Pool Villa child supplement example", () => {
    const criteria = { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 3, infants: 0 };
    const result = calculateBookingPrice("family-pool-villa", criteria, "flexible");
    expect(result).toMatchObject({ accommodationSubtotal: 228000, chargeableChildren: 1, childSupplement: 10000, finalTotal: 238000, dueNow: 119000, remainingBalance: 119000 });
  });

  it("does not charge infants and never discounts the child supplement", () => {
    expect(chargeableChildren("grove-pavilion", { checkIn: "2026-10-12", checkOut: "2026-10-14", adults: 2, children: 0, infants: 1 })).toBe(0);
    const result = calculateBookingPrice("family-pool-villa", { checkIn: "2026-10-12", checkOut: "2026-10-17", adults: 2, children: 3, infants: 0 }, "stay-longer");
    expect(result.childSupplement).toBe(12500);
    expect(result.accommodationDiscount).toBe(28500);
    expect(result.finalTotal).toBe(269000);
  });

  it("prices approved one-way transfers after accommodation discounts and supplements", () => {
    const couple = { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 };
    expect(calculateBookingPrice("shore-pavilion", couple, "advance-purchase", "puerto-princesa-private")).toMatchObject({
      accommodationSubtotal: 128000,
      accommodationDiscount: 19200,
      transfer: 9500,
      finalTotal: 118300,
      dueNow: 118300,
      remainingBalance: 0,
    });
    expect(calculateBookingPrice("shore-pavilion", couple, "advance-purchase", "san-vicente-pickup")).toMatchObject({ transfer: 2500, finalTotal: 111300 });
    expect(calculateBookingPrice("dalisara-house", { ...couple, adults: 4, children: 1 }, "advance-purchase", "puerto-princesa-private").transfer).toBe(13500);
  });

  it("reconciles the canonical ₱137,500 Flexible total without a policy gap", () => {
    const result = calculateBookingPrice("shore-pavilion", { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 }, "flexible", "puerto-princesa-private");
    expect(result.finalTotal % 2).toBe(0);
    expect(result).toMatchObject({
      accommodationSubtotal: 128000,
      transfer: 9500,
      finalTotal: 137500,
      status: "reconciled",
      dueNow: 68750,
      remainingBalance: 68750,
      policyGap: null,
    });
    expect(result.dueNow! + result.remainingBalance!).toBe(result.finalTotal);
    expect(result.dueNow! + result.remainingBalance!).toBe(137500);
  });

  it("proves the finite canonical Flexible and Stay Longer whole-peso invariant", () => {
    const singleSeasonWindows = [
      { checkIn: "2026-10-01", minimum: 2 },
      { checkIn: "2026-11-01", minimum: 3 },
      { checkIn: "2026-12-20", minimum: 5 },
    ];
    const transitionWindows = [
      { checkIn: "2026-10-30", checkOut: "2026-11-05" },
      { checkIn: "2026-12-19", checkOut: "2026-12-24" },
      { checkIn: "2027-01-03", checkOut: "2027-01-08" },
      { checkIn: "2027-05-30", checkOut: "2027-06-04" },
    ];
    const dateRanges = [
      ...singleSeasonWindows.flatMap(({ checkIn, minimum }) =>
        Array.from({ length: 15 - minimum }, (_, index) => ({
          checkIn,
          checkOut: addCalendarDays(checkIn, minimum + index),
        }))),
      ...transitionWindows,
    ];
    const parties = Array.from({ length: 4 }, (_, adults) => adults + 1).flatMap((adults) =>
      Array.from({ length: 5 }, (_, children) => children).flatMap((children) =>
        [0, 1].map((infants) => ({ adults, children, infants }))));

    const coveredRates = new Set<string>();
    const coveredNightCounts = new Set<number>();
    const coveredSeasonShapes = new Set<string>();
    const coveredChargeableChildren = new Set<number>();
    const coveredTransferPrices = new Set<number>();
    const coveredPlans = new Set<string>();
    const nonDivisible: string[] = [];
    let canonicalCases = 0;

    for (const range of dateRanges) {
      const dateValidation = validateStayDates(range.checkIn, range.checkOut);
      if (!dateValidation.valid) throw new Error(`Invalid invariant range: ${range.checkIn} to ${range.checkOut}`);
      for (const accommodationId of accommodationIds) {
        for (const party of parties) {
          if (!validateOccupancy(accommodationId, party).eligible) continue;
          const criteria: SearchCriteria = { ...range, ...party };
          const plans = dateValidation.nights.length >= 5 ? ["flexible", "stay-longer"] as const : ["flexible"] as const;
          for (const plan of plans) {
            for (const transfer of transferAddOnIds) {
              const result = calculateBookingPrice(accommodationId, criteria, plan, transfer);
              canonicalCases += 1;
              coveredNightCounts.add(result.nights);
              coveredSeasonShapes.add([...new Set(result.nightly.map((night) => night.season))].join(","));
              coveredChargeableChildren.add(result.chargeableChildren);
              coveredTransferPrices.add(result.transfer);
              coveredPlans.add(plan);
              for (const night of result.nightly) coveredRates.add(`${accommodationId}:${night.season}:${night.rate}`);
              if (result.finalTotal % 2 !== 0) {
                nonDivisible.push(`${accommodationId}|${range.checkIn}|${range.checkOut}|${party.adults}-${party.children}-${party.infants}|${plan}|${transfer}|${result.finalTotal}`);
                continue;
              }
              expect(result.status).toBe("reconciled");
              expect(result.dueNow).toBe(result.finalTotal / 2);
              expect(result.remainingBalance).toBe(result.finalTotal / 2);
              expect(result.dueNow! + result.remainingBalance!).toBe(result.finalTotal);
            }
          }
        }
      }
    }

    const expectedRates = new Set(accommodationIds.flatMap((accommodationId) =>
      (Object.entries(accommodationCanon[accommodationId].rates)).map(([season, rate]) => `${accommodationId}:${season}:${rate}`)));
    expect(canonicalCases).toBeGreaterThan(0);
    expect(nonDivisible, `Non-divisible canonical final totals: ${nonDivisible.join("\n")}`).toEqual([]);
    expect(coveredRates).toEqual(expectedRates);
    expect([...coveredNightCounts].sort((a, b) => a - b)).toEqual(Array.from({ length: 13 }, (_, index) => index + 2));
    expect(coveredSeasonShapes).toEqual(new Set(["green", "high", "festive", "green,high", "high,festive", "festive,high", "high,green"]));
    expect([...coveredChargeableChildren].sort((a, b) => a - b)).toEqual([0, 1, 2]);
    expect([...coveredTransferPrices].sort((a, b) => a - b)).toEqual([0, 2500, 9500, 13500]);
    expect(coveredPlans).toEqual(new Set(["flexible", "stay-longer"]));
  });
});
