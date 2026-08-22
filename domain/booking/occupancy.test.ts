import { describe, expect, it } from "vitest";
import { validateOccupancy } from "./occupancy";

describe("occupancy eligibility", () => {
  it.each([
    ["grove-pavilion", { adults: 2, children: 0, infants: 0 }],
    ["grove-pavilion", { adults: 2, children: 1, infants: 0 }],
    ["shore-pavilion", { adults: 2, children: 0, infants: 1 }],
    ["pool-villa", { adults: 2, children: 0, infants: 0 }],
    ["family-pool-villa", { adults: 2, children: 3, infants: 0 }],
    ["family-pool-villa", { adults: 4, children: 1, infants: 0 }],
    ["dalisara-house", { adults: 2, children: 4, infants: 0 }],
    ["dalisara-house", { adults: 4, children: 2, infants: 0 }],
  ] as const)("accepts a canonical %s party", (stay, party) => expect(validateOccupancy(stay, party)).toEqual({ eligible: true }));

  it("keeps infants inside physical capacity without a child supplement role", () => {
    expect(validateOccupancy("grove-pavilion", { adults: 2, children: 0, infants: 1 })).toEqual({ eligible: true });
    expect(validateOccupancy("grove-pavilion", { adults: 2, children: 1, infants: 1 })).toMatchObject({ eligible: false, code: "OCCUPANCY_LIMIT" });
  });

  it.each([
    ["pool-villa", { adults: 2, children: 1, infants: 0 }, "ADULTS_ONLY"],
    ["pool-villa", { adults: 2, children: 0, infants: 1 }, "ADULTS_ONLY"],
    ["family-pool-villa", { adults: 2, children: 4, infants: 0 }, "CHILD_LIMIT"],
    ["family-pool-villa", { adults: 5, children: 0, infants: 0 }, "ADULT_LIMIT"],
    ["dalisara-house", { adults: 1, children: 5, infants: 0 }, "CHILD_LIMIT"],
    ["dalisara-house", { adults: 5, children: 1, infants: 0 }, "ADULT_LIMIT"],
    ["dalisara-house", { adults: 0, children: 1, infants: 0 }, "NO_ADULT"],
  ] as const)("rejects invalid %s party with %s", (stay, party, code) => {
    expect(validateOccupancy(stay, party)).toMatchObject({ eligible: false, code });
  });
});
