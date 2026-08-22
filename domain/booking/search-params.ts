import { parseDateOnly } from "./dates";
import type { SearchCriteria } from "./types";

const allowedSearchKeys = new Set(["checkIn", "checkOut", "adults", "children", "infants"]);

type CountResult = { ok: true; value: number } | { ok: false; error: string };

function parseCount(value: string | undefined, label: string, minimum: number, maximum: number): CountResult {
  if (value === undefined || !/^\d+$/.test(value)) return { ok: false, error: `${label} must be a whole number.` };
  const count = Number(value);
  if (count < minimum) return { ok: false, error: `${label} must be at least ${minimum}.` };
  if (count > maximum) return { ok: false, error: `${label} is above the supported search limit.` };
  return { ok: true, value: count };
}

export function parseSearchEntries(entries: Array<[string, string]>):
  | { kind: "empty" }
  | { kind: "valid"; criteria: SearchCriteria }
  | { kind: "invalid"; errors: string[] } {
  if (entries.length === 0) return { kind: "empty" };
  const unsupported = entries.filter(([key]) => !allowedSearchKeys.has(key)).map(([key]) => `Unsupported search parameter: ${key}.`);
  const duplicates = entries.filter(([key], index) => entries.findIndex(([candidate]) => candidate === key) !== index).map(([key]) => `Search parameter appears more than once: ${key}.`);
  const record = Object.fromEntries(entries);
  const checkIn = record.checkIn ?? "";
  const checkOut = record.checkOut ?? "";
  const adults = parseCount(record.adults, "Adults", 1, 8);
  const children = parseCount(record.children, "Children", 0, 8);
  const infants = parseCount(record.infants, "Infants", 0, 4);
  const errors = [
    ...unsupported,
    ...duplicates,
    ...(parseDateOnly(checkIn) ? [] : ["Check-in must be a valid ISO calendar date."]),
    ...(parseDateOnly(checkOut) ? [] : ["Check-out must be a valid ISO calendar date."]),
    ...(!adults.ok ? [adults.error] : []),
    ...(!children.ok ? [children.error] : []),
    ...(!infants.ok ? [infants.error] : []),
  ];
  if (errors.length) return { kind: "invalid", errors: [...new Set(errors)] };
  if (!adults.ok || !children.ok || !infants.ok) return { kind: "invalid", errors: ["Enter valid guest counts."] };
  return {
    kind: "valid",
    criteria: {
      checkIn,
      checkOut,
      adults: adults.value,
      children: children.value,
      infants: infants.value,
    },
  };
}
