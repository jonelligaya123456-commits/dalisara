import type { SearchCriteria } from "@/domain/booking/types";

export const blankSearch: Record<keyof SearchCriteria, string> = {
  checkIn: "",
  checkOut: "",
  adults: "2",
  children: "0",
  infants: "0",
};

export function criteriaToFields(criteria: SearchCriteria): Record<keyof SearchCriteria, string> {
  return {
    checkIn: criteria.checkIn,
    checkOut: criteria.checkOut,
    adults: String(criteria.adults),
    children: String(criteria.children),
    infants: String(criteria.infants),
  };
}

export function criteriaToQuery(criteria: SearchCriteria) {
  return new URLSearchParams({
    checkIn: criteria.checkIn,
    checkOut: criteria.checkOut,
    adults: String(criteria.adults),
    children: String(criteria.children),
    infants: String(criteria.infants),
  }).toString();
}

export function partyLabel(criteria: SearchCriteria) {
  const parts = [`${criteria.adults} ${criteria.adults === 1 ? "adult" : "adults"}`];
  if (criteria.children) parts.push(`${criteria.children} ${criteria.children === 1 ? "child" : "children"}`);
  if (criteria.infants) parts.push(`${criteria.infants} ${criteria.infants === 1 ? "infant" : "infants"}`);
  return parts.join(", ");
}
