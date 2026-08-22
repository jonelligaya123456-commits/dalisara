import { MAXIMUM_STAY_NIGHTS } from "./canon";
import type { DateReasonCode, Season } from "./types";

export type PlainDate = { year: number; month: number; day: number };

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const DAY_MS = 86_400_000;

function daysInMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function parseDateOnly(value: string): PlainDate | null {
  const match = ISO_DATE.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2200 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

export function toDateOnly(value: PlainDate) {
  return `${String(value.year).padStart(4, "0")}-${String(value.month).padStart(2, "0")}-${String(value.day).padStart(2, "0")}`;
}

function epochDay(value: PlainDate) {
  return Date.UTC(value.year, value.month - 1, value.day) / DAY_MS;
}

export function compareDateOnly(left: string, right: string) {
  const a = parseDateOnly(left);
  const b = parseDateOnly(right);
  if (!a || !b) throw new Error("Invalid date-only value");
  return Math.sign(epochDay(a) - epochDay(b));
}

export function addCalendarDays(value: string, amount: number) {
  const parsed = parseDateOnly(value);
  if (!parsed) throw new Error("Invalid date-only value");
  const date = new Date((epochDay(parsed) + amount) * DAY_MS);
  return toDateOnly({ year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() });
}

export function nightsBetween(checkIn: string, checkOut: string) {
  const start = parseDateOnly(checkIn);
  const end = parseDateOnly(checkOut);
  if (!start || !end) throw new Error("Invalid date-only range");
  return epochDay(end) - epochDay(start);
}

export function enumerateStayNights(checkIn: string, checkOut: string) {
  const nights = nightsBetween(checkIn, checkOut);
  if (nights <= 0) return [];
  return Array.from({ length: nights }, (_, index) => addCalendarDays(checkIn, index));
}

export function seasonForDate(value: string): Season {
  const parsed = parseDateOnly(value);
  if (!parsed) throw new Error("Invalid date-only value");
  const ordinal = parsed.month * 100 + parsed.day;
  if (ordinal >= 1220 || ordinal <= 105) return "festive";
  if (ordinal >= 601 && ordinal <= 1031) return "green";
  return "high";
}

export function minimumNightsForCheckIn(checkIn: string) {
  const season = seasonForDate(checkIn);
  return season === "green" ? 2 : season === "high" ? 3 : 5;
}

export function validateStayDates(checkIn: string, checkOut: string): { valid: true; nights: string[] } | { valid: false; code: DateReasonCode; required?: number; actual: number } {
  const count = nightsBetween(checkIn, checkOut);
  if (count <= 0) return { valid: false, code: "CHECKOUT_NOT_AFTER_CHECKIN", actual: count };
  if (count > MAXIMUM_STAY_NIGHTS) return { valid: false, code: "STAY_TOO_LONG", actual: count, required: MAXIMUM_STAY_NIGHTS };
  const nights = enumerateStayNights(checkIn, checkOut);
  if (nights.some((night) => seasonForDate(night) === "festive") && count < 5) {
    return { valid: false, code: "FESTIVE_MINIMUM", actual: count, required: 5 };
  }
  const minimum = minimumNightsForCheckIn(checkIn);
  if (count < minimum) return { valid: false, code: "MINIMUM_STAY", actual: count, required: minimum };
  return { valid: true, nights };
}

export function cancellationBoundary(checkIn: string) {
  return addCalendarDays(checkIn, -14);
}

export function isRefundableOn(requestDate: string, checkIn: string) {
  return compareDateOnly(requestDate, cancellationBoundary(checkIn)) <= 0;
}

export function formatDate(value: string) {
  const parsed = parseDateOnly(value);
  if (!parsed) return value;
  const month = new Intl.DateTimeFormat("en-PH", { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day)));
  return `${parsed.day} ${month} ${parsed.year}`;
}
