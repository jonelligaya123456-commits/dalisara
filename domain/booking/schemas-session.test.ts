import { describe, expect, it } from "vitest";
import { parseSearchEntries } from "./schemas";
import { createSessionDraft, parseSessionDraft, reconcileSessionDraft } from "./session";

const search = { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: 2, children: 0, infants: 0 };

describe("URL validation", () => {
  it("accepts the canonical direct URL values", () => {
    expect(parseSearchEntries(Object.entries({ checkIn: "2026-10-12", checkOut: "2026-10-16", adults: "2", children: "0", infants: "0" }))).toEqual({ kind: "valid", criteria: search });
  });

  it.each([
    { checkIn: "2026-02-30", checkOut: "2026-10-16", adults: "2", children: "0", infants: "0" },
    { checkIn: "2026/10/12", checkOut: "2026-10-16", adults: "2", children: "0", infants: "0" },
    { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: "-1", children: "0", infants: "0" },
    { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: "2.5", children: "0", infants: "0" },
    { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: "many", children: "0", infants: "0" },
    { checkIn: "2026-10-12", checkOut: "2026-10-16", adults: "99", children: "0", infants: "0" },
  ])("rejects malformed or excessive URL state", (input) => expect(parseSearchEntries(Object.entries(input))).toMatchObject({ kind: "invalid" }));

  it("rejects unsupported and duplicate parameters", () => {
    expect(parseSearchEntries([...Object.entries({ checkIn: "2026-10-12", checkOut: "2026-10-16", adults: "2", children: "0", infants: "0" }), ["filter", "pool"]])).toMatchObject({ kind: "invalid" });
    expect(parseSearchEntries([["adults", "2"], ["adults", "3"]])).toMatchObject({ kind: "invalid" });
  });
});

describe("versioned session draft", () => {
  const draft = createSessionDraft({ search, selectedAccommodation: "shore-pavilion", selectedRatePlan: "flexible", selectedTransfer: "none", step: "configure" });

  it("accepts the current valid version", () => expect(parseSessionDraft(JSON.stringify(draft))).toEqual({ valid: true, draft }));
  it.each(["{", JSON.stringify({ ...draft, version: 1 }), JSON.stringify({ ...draft, search: { ...search, adults: "2" } }), JSON.stringify({ ...draft, selectedAccommodation: "unknown" }), JSON.stringify({ ...draft, selectedTransfer: "unknown" })])("fails closed for malformed, unsupported, or unknown state", (raw) => expect(parseSessionDraft(raw)).toEqual({ valid: false }));

  it("restores the selected non-sensitive transfer add-on", () => {
    const transferDraft = { ...draft, selectedTransfer: "san-vicente-pickup" as const };
    expect(reconcileSessionDraft(transferDraft, search).selectedTransfer).toBe("san-vicente-pickup");
  });

  it("lets authoritative URL search invalidate a restored accommodation", () => {
    const changed = { ...search, adults: 2, children: 2 };
    expect(reconcileSessionDraft(draft, changed)).toMatchObject({ search: changed, selectedAccommodation: null, selectedRatePlan: null });
  });

  it("clears an impossible restored Stay Longer plan and returns review to guest details", () => {
    const restored = reconcileSessionDraft({ ...draft, selectedRatePlan: "stay-longer", step: "review" }, search);
    expect(restored).toMatchObject({ selectedAccommodation: "shore-pavilion", selectedRatePlan: null, step: "guest-details" });
    expect(restored.guestRefreshMessage).toContain("not stored");
  });
});
