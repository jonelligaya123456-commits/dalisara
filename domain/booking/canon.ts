import type { AccommodationId, RatePlanId, Season } from "./types";

export type AccommodationCanon = {
  id: AccommodationId;
  name: string;
  inventory: number;
  standardOccupancy: number;
  physicalMaximum: number;
  maximumAdults: number;
  maximumChildren: number;
  maximumInfants: number;
  adultsOnly: boolean;
  rates: Record<Season, number>;
};

export const accommodationCanon: Record<AccommodationId, AccommodationCanon> = {
  "grove-pavilion": {
    id: "grove-pavilion", name: "Grove Pavilion", inventory: 8, standardOccupancy: 2,
    physicalMaximum: 3, maximumAdults: 2, maximumChildren: 1, maximumInfants: 1,
    adultsOnly: false, rates: { green: 25000, high: 30000, festive: 34000 },
  },
  "shore-pavilion": {
    id: "shore-pavilion", name: "Shore Pavilion", inventory: 10, standardOccupancy: 2,
    physicalMaximum: 3, maximumAdults: 2, maximumChildren: 1, maximumInfants: 1,
    adultsOnly: false, rates: { green: 32000, high: 38500, festive: 43500 },
  },
  "pool-villa": {
    id: "pool-villa", name: "Pool Villa", inventory: 6, standardOccupancy: 2,
    physicalMaximum: 2, maximumAdults: 2, maximumChildren: 0, maximumInfants: 0,
    adultsOnly: true, rates: { green: 43000, high: 51500, festive: 58000 },
  },
  "family-pool-villa": {
    id: "family-pool-villa", name: "Family Pool Villa", inventory: 6, standardOccupancy: 4,
    physicalMaximum: 5, maximumAdults: 4, maximumChildren: 3, maximumInfants: 1,
    adultsOnly: false, rates: { green: 57000, high: 68500, festive: 77000 },
  },
  "dalisara-house": {
    id: "dalisara-house", name: "Dalisara House", inventory: 2, standardOccupancy: 4,
    physicalMaximum: 6, maximumAdults: 4, maximumChildren: 4, maximumInfants: 1,
    adultsOnly: false, rates: { green: 78000, high: 93500, festive: 105000 },
  },
};

export const ratePlans: Record<RatePlanId, {
  id: RatePlanId;
  name: string;
  discountPercent: number;
  minimumNights: number;
  paymentPercent: 50 | 100;
  policy: string;
}> = {
  flexible: {
    id: "flexible", name: "Flexible", discountPercent: 0, minimumNights: 1,
    paymentPercent: 50, policy: "50% fictional deposit. Refundable on or before the 14-day boundary; the remaining balance is due on that date.",
  },
  "advance-purchase": {
    id: "advance-purchase", name: "Advance Purchase", discountPercent: 15, minimumNights: 1,
    paymentPercent: 100, policy: "15% accommodation discount. 100% fictional prepayment. Non-refundable; no changes.",
  },
  "stay-longer": {
    id: "stay-longer", name: "Stay Longer", discountPercent: 10, minimumNights: 5,
    paymentPercent: 50, policy: "Available for five nights or more. Flexible payment and cancellation terms apply.",
  },
};

export const CHILD_SUPPLEMENT_PHP = 2500;
export const MAXIMUM_STAY_NIGHTS = 14;
export const RESORT_TIME_ZONE = "Asia/Manila";
