import { describe, expect, it } from "vitest";
import { addCalendarDays, cancellationBoundary, enumerateStayNights, formatDate, isRefundableOn, nightsBetween, parseDateOnly, seasonForDate, validateStayDates } from "./dates";

describe("date-only calendar behavior", () => {
  it("parses real ISO calendar dates and rejects malformed or impossible dates", () => {
    expect(parseDateOnly("2026-10-12")).toEqual({ year: 2026, month: 10, day: 12 });
    expect(parseDateOnly("2026-02-29")).toBeNull();
    expect(parseDateOnly("2024-02-29")).toEqual({ year: 2024, month: 2, day: 29 });
    expect(parseDateOnly("12-10-2026")).toBeNull();
  });

  it("enumerates stay nights without including checkout", () => {
    expect(enumerateStayNights("2026-10-30", "2026-11-02")).toEqual(["2026-10-30", "2026-10-31", "2026-11-01"]);
    expect(nightsBetween("2026-10-12", "2026-10-16")).toBe(4);
  });

  it("formats guest-facing dates in the approved unambiguous order", () => {
    expect(formatDate("2026-10-12")).toBe("12 Oct 2026");
    expect(formatDate("2026-11-02")).toBe("2 Nov 2026");
  });

  it.each([
    ["2026-05-31", "high"], ["2026-06-01", "green"], ["2026-10-31", "green"],
    ["2026-11-01", "high"], ["2026-12-19", "high"], ["2026-12-20", "festive"],
    ["2026-12-31", "festive"], ["2027-01-01", "festive"], ["2027-01-05", "festive"], ["2027-01-06", "high"],
  ] as const)("resolves %s as %s season", (date, season) => expect(seasonForDate(date)).toBe(season));

  it("enforces minimum, Festive overlay, and maximum stay boundaries", () => {
    expect(validateStayDates("2026-10-12", "2026-10-13")).toMatchObject({ valid: false, code: "MINIMUM_STAY", required: 2 });
    expect(validateStayDates("2026-10-12", "2026-10-14")).toMatchObject({ valid: true });
    expect(validateStayDates("2026-12-19", "2026-12-22")).toMatchObject({ valid: false, code: "FESTIVE_MINIMUM", required: 5 });
    expect(validateStayDates("2026-12-19", "2026-12-24")).toMatchObject({ valid: true });
    expect(validateStayDates("2026-10-01", "2026-10-15")).toMatchObject({ valid: true });
    expect(validateStayDates("2026-10-01", "2026-10-16")).toMatchObject({ valid: false, code: "STAY_TOO_LONG" });
    expect(validateStayDates("2026-10-12", "2026-10-12")).toMatchObject({ valid: false, code: "CHECKOUT_NOT_AFTER_CHECKIN" });
  });

  it("subtracts 14 calendar days across normal, month, year, and leap-year boundaries", () => {
    expect(cancellationBoundary("2026-10-12")).toBe("2026-09-28");
    expect(cancellationBoundary("2026-03-05")).toBe("2026-02-19");
    expect(cancellationBoundary("2027-01-08")).toBe("2026-12-25");
    expect(addCalendarDays("2024-03-10", -14)).toBe("2024-02-25");
    expect(isRefundableOn("2026-09-28", "2026-10-12")).toBe(true);
    expect(isRefundableOn("2026-09-29", "2026-10-12")).toBe(false);
  });
});
