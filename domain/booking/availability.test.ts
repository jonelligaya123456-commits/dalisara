import { describe, expect, it } from "vitest";
import { accommodationCanon } from "./canon";
import { availabilityFixture, getAvailability } from "./availability";

const couple = { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 };

describe("deterministic availability Fixture", () => {
  it("returns identical results for identical inputs and stays under canonical inventory", () => {
    const first = getAvailability(couple);
    expect(getAvailability(couple)).toEqual(first);
    for (const result of first) expect(result.remaining).toBeLessThanOrEqual(accommodationCanon[result.accommodationId].inventory);
  });

  it("keeps occupancy and fixture unavailability distinct", () => {
    const results = getAvailability({ checkIn: "2026-11-10", checkOut: "2026-11-13", adults: 2, children: 1, infants: 0 });
    expect(results.find((item) => item.accommodationId === "shore-pavilion")).toMatchObject({ eligible: true, available: false, reasonCode: "FIXTURE_UNAVAILABLE" });
    expect(results.find((item) => item.accommodationId === "pool-villa")).toMatchObject({ eligible: false, reasonCode: "ADULTS_ONLY" });
  });

  it("pins a stable documented no-results scenario", () => {
    const results = getAvailability({ ...availabilityFixture.documentedNoResultsStay, adults: 2, children: 0, infants: 0 });
    expect(results.every((item) => !item.available)).toBe(true);
    expect(results.every((item) => item.reasonCode === "FIXTURE_UNAVAILABLE")).toBe(true);
  });
});
