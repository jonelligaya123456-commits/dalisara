"use client";

/* eslint-disable react-hooks/set-state-in-effect -- session restoration is an intentional post-hydration external-store boundary. */

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createSessionDraft, parseSessionDraft, reconcileSessionDraft, SESSION_KEY } from "@/domain/booking/session";
import { parseSearchEntries } from "@/domain/booking/search-params";
import type { AccommodationId, SearchCriteria } from "@/domain/booking/types";
import { AvailabilityResults } from "./AvailabilityResults";
import { SearchForm, type SearchFields } from "./SearchForm";
import { blankSearch, criteriaToFields, criteriaToQuery } from "./search-helpers";
import styles from "./booking.module.css";

export function StaySearchIsland() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const parsed = useMemo(() => parseSearchEntries(Array.from(searchParams.entries())), [searchParams]);
  const [fields, setFields] = useState<SearchFields>({ ...blankSearch });
  const [criteria, setCriteria] = useState<SearchCriteria | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const restoredOnce = useRef(false);

  useEffect(() => {
    if (parsed.kind === "valid") {
      setFields(criteriaToFields(parsed.criteria));
      setCriteria(parsed.criteria);
      setErrors([]);
      const stored = parseSessionDraft(sessionStorage.getItem(SESSION_KEY));
      if (stored.valid) {
        const reconciled = reconcileSessionDraft(stored.draft, parsed.criteria);
        if (reconciled.invalidationMessage) {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify(createSessionDraft({
            search: parsed.criteria,
            selectedAccommodation: reconciled.selectedAccommodation,
            selectedRatePlan: reconciled.selectedRatePlan,
            selectedTransfer: reconciled.selectedTransfer,
            step: reconciled.step,
          })));
          setStatus(reconciled.invalidationMessage);
        }
      }
      return;
    }
    if (parsed.kind === "invalid") {
      setCriteria(null);
      setErrors(parsed.errors);
      return;
    }
    if (!restoredOnce.current) {
      restoredOnce.current = true;
      const stored = parseSessionDraft(sessionStorage.getItem(SESSION_KEY));
      if (stored.valid) {
        setStatus("Your non-sensitive stay-planning draft was restored for this browser session.");
        router.replace(`/stays?${criteriaToQuery(stored.draft.search)}`, { scroll: false });
      } else if (sessionStorage.getItem(SESSION_KEY)) {
        sessionStorage.removeItem(SESSION_KEY);
        setStatus("An invalid saved draft was discarded. Start with fresh stay details.");
      }
    }
  }, [parsed, router]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = parseSearchEntries(Object.entries(fields));
    if (result.kind !== "valid") {
      setErrors(result.kind === "invalid" ? result.errors : ["Select check-in and check-out dates to search stays."]);
      setCriteria(null);
      return;
    }
    setErrors([]);
    router.push(`/stays?${criteriaToQuery(result.criteria)}`, { scroll: false });
  }

  function selectStay(accommodationId: AccommodationId) {
    if (!criteria) return;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(createSessionDraft({
      search: criteria,
      selectedAccommodation: accommodationId,
      selectedRatePlan: "flexible",
      selectedTransfer: "none",
      step: "configure",
    })));
    router.push(`/plan-your-stay?${criteriaToQuery(criteria)}`);
  }

  return (
    <section className={styles.searchSection} aria-labelledby="stay-search-title">
      <header className={styles.sectionHeading}>
        <p>Stage 01 of 06 · Availability simulation</p>
        <h2 id="stay-search-title">Find the shape of your stay.</h2>
        <span>Search criteria are shareable. Availability is a deterministic local demonstration—not real resort inventory.</span>
      </header>
      <SearchForm fields={fields} onChange={setFields} onSubmit={submit} errors={errors} />
      <p className={styles.liveStatus} aria-live="polite">{status}</p>
      {criteria ? <AvailabilityResults criteria={criteria} onSelect={selectStay} resetHref="/stays" /> : null}
    </section>
  );
}
