"use client";

/* eslint-disable react-hooks/set-state-in-effect -- session restoration is an intentional post-hydration external-store boundary. */

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { accommodationResultCopy } from "@/content/accommodation-result-copy";
import { getAvailability } from "@/domain/booking/availability";
import { formatDate, validateStayDates } from "@/domain/booking/dates";
import { accommodationCanon } from "@/domain/booking/canon";
import { calculateBookingPrice, formatPeso } from "@/domain/booking/pricing";
import { createSessionDraft, parseSessionDraft, reconcileSessionDraft, SESSION_KEY } from "@/domain/booking/session";
import { parseSearchEntries } from "@/domain/booking/search-params";
import type { AccommodationId, SearchCriteria } from "@/domain/booking/types";
import { SearchForm, type SearchFields } from "./SearchForm";
import { blankSearch, criteriaToFields, criteriaToQuery, partyLabel } from "./search-helpers";
import styles from "./booking.module.css";

function dateErrorMessage(code: string, required?: number) {
  if (code === "CHECKOUT_NOT_AFTER_CHECKIN") return "Check-out must be after check-in.";
  if (code === "STAY_TOO_LONG") return "The simulated online journey supports stays of up to 14 nights.";
  if (code === "FESTIVE_MINIMUM") return "Any stay containing a Festive night requires at least five nights.";
  return `This check-in season requires at least ${required} nights.`;
}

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
      setErrors(result.kind === "invalid" ? result.errors : ["Enter stay dates and guest counts."]);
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

  const dateValidation = criteria ? validateStayDates(criteria.checkIn, criteria.checkOut) : null;
  const availability = criteria && dateValidation?.valid ? getAvailability(criteria) : [];
  const availableCount = availability.filter((item) => item.available).length;
  const totalParty = criteria ? criteria.adults + criteria.children + criteria.infants : 0;
  const noEligibleCategory = availability.length > 0 && availability.every((item) => !item.eligible);

  return (
    <section className={styles.searchSection} aria-labelledby="stay-search-title">
      <header className={styles.sectionHeading}>
        <p>Stage 01 of 06 · Availability simulation</p>
        <h2 id="stay-search-title">Find the shape of your stay.</h2>
        <span>Search criteria are shareable. Availability is a deterministic local demonstration—not real resort inventory.</span>
      </header>
      <SearchForm fields={fields} onChange={setFields} onSubmit={submit} errors={errors} />
      <p className={styles.liveStatus} aria-live="polite">{status}</p>

      {criteria && dateValidation && !dateValidation.valid ? (
        <div className={styles.statePanel} role="alert">
          <h3>The dates need another look.</h3>
          <p>{dateErrorMessage(dateValidation.code, dateValidation.required)}</p>
          <p>Change the dates above and search again.</p>
        </div>
      ) : null}

      {criteria && dateValidation?.valid ? (
        <div className={styles.results} aria-labelledby="results-title">
          <header className={styles.resultsHeader}>
            <div><p>Stage 02 of 06 · Selection</p><h3 id="results-title">{availableCount} accommodation {availableCount === 1 ? "type" : "types"} available</h3><span>Compare the full stay price, capacity, and spatial character before choosing one accommodation.</span></div>
            <dl><div><dt>Dates</dt><dd>{formatDate(criteria.checkIn)} – {formatDate(criteria.checkOut)}</dd></div><div><dt>Guests</dt><dd>{partyLabel(criteria)}</dd></div><div><dt>Nights</dt><dd>{dateValidation.nights.length}</dd></div></dl>
          </header>
          <p className={styles.liveStatus} aria-live="polite">{availableCount} accommodation {availableCount === 1 ? "type is" : "types are"} available for the committed search.</p>
          {availableCount === 0 ? (
            <div className={styles.statePanel}>
              <h3>{noEligibleCategory || totalParty > 6 ? "No single accommodation fits this party." : "No accommodation types are available for these dates."}</h3>
              <p>{noEligibleCategory || totalParty > 6 ? "One simulated reservation covers one accommodation. Change the guest counts or use Contact & Reservations for multi-accommodation assistance." : "No accommodation type is available in this local demonstration for the selected dates. Change the dates to continue."}</p>
              <Link href={noEligibleCategory || totalParty > 6 ? "/contact" : "/stays"}>{noEligibleCategory || totalParty > 6 ? "Contact & Reservations" : "Reset the search"}</Link>
            </div>
          ) : null}
          <ol className={styles.resultList}>
            {availability.map((result) => {
              const canon = accommodationCanon[result.accommodationId];
              const stay = accommodationResultCopy[result.accommodationId];
              const searchedPrice = result.available ? calculateBookingPrice(result.accommodationId, criteria, "flexible") : null;
              const searchedNightlyRates = searchedPrice ? [...new Set(searchedPrice.nightly.map((night) => night.rate))] : [];
              return (
                <li key={result.accommodationId} className={result.available ? styles.availableResult : styles.unavailableResult}>
                  <div className={styles.resultIntro}><p>{stay.location}</p><h4>{canon.name}</h4><span>{stay.summary}</span><Link href={`/stays/${result.accommodationId}`}>View accommodation details</Link></div>
                  <div className={styles.resultDetails}>
                    {searchedPrice ? <div className={styles.searchedPrice}>
                      <p><strong>{formatPeso(searchedPrice.accommodationSubtotal)}</strong> accommodation for {searchedPrice.nights} nights</p>
                      <span>{searchedNightlyRates.length === 1 ? `${formatPeso(searchedNightlyRates[0])} / night` : "Nightly rates vary by season across this stay."}</span>
                      <small>Before rate-plan discounts and optional transfers.</small>
                      {searchedPrice.childSupplement > 0 ? <small><strong>Occupancy supplement for this party: {formatPeso(searchedPrice.childSupplement)}.</strong> Added during configuration.</small> : null}
                    </div> : null}
                    <dl><div><dt>Capacity</dt><dd>{stay.maximumOccupancy}</dd></div><div><dt>Seasonal nightly rates</dt><dd>{formatPeso(canon.rates.green)} Green / {formatPeso(canon.rates.high)} High / {formatPeso(canon.rates.festive)} Festive</dd></div></dl>
                  </div>
                  {result.available ? <div className={styles.resultAction}><span>Choose this accommodation</span><button type="button" onClick={() => selectStay(result.accommodationId)}>Select {canon.name}</button></div> : <p className={styles.reason}><strong>{result.eligible ? "Not available" : "Not eligible"}</strong><span>{result.reason}</span></p>}
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}
    </section>
  );
}
