"use client";

import Link from "next/link";
import { accommodationResultCopy } from "@/content/accommodation-result-copy";
import { getAvailability } from "@/domain/booking/availability";
import { accommodationCanon } from "@/domain/booking/canon";
import { formatDate, validateStayDates } from "@/domain/booking/dates";
import { calculateBookingPrice, formatPeso } from "@/domain/booking/pricing";
import type { AccommodationId, SearchCriteria } from "@/domain/booking/types";
import { partyLabel } from "./search-helpers";
import styles from "./booking.module.css";

function dateErrorMessage(code: string, required?: number) {
  if (code === "CHECKOUT_NOT_AFTER_CHECKIN") return "Check-out must be after check-in.";
  if (code === "STAY_TOO_LONG") return "The simulated online journey supports stays of up to 14 nights.";
  if (code === "FESTIVE_MINIMUM") return "Any stay containing a Festive night requires at least five nights.";
  return `This check-in season requires at least ${required} nights.`;
}

export function AvailabilityResults({
  criteria,
  onSelect,
  resetHref = "/stays",
  headingTag = "h3",
  showStageEyebrow = true,
}: {
  criteria: SearchCriteria;
  onSelect: (accommodationId: AccommodationId) => void;
  resetHref?: string;
  headingTag?: "h2" | "h3";
  showStageEyebrow?: boolean;
}) {
  const dateValidation = validateStayDates(criteria.checkIn, criteria.checkOut);

  if (!dateValidation.valid) {
    return (
      <div className={styles.statePanel} role="alert">
        <h3>The dates need another look.</h3>
        <p>{dateErrorMessage(dateValidation.code, dateValidation.required)}</p>
        <p>Change the dates above and search again.</p>
      </div>
    );
  }

  const availability = getAvailability(criteria);
  const availableCount = availability.filter((item) => item.available).length;
  const totalParty = criteria.adults + criteria.children + criteria.infants;
  const noEligibleCategory = availability.length > 0 && availability.every((item) => !item.eligible);
  const Heading = headingTag;

  return (
    <div className={styles.results} aria-labelledby="results-title">
      <header className={styles.resultsHeader}>
        <div>
          {showStageEyebrow ? <p>Stage 02 of 06 · Selection</p> : null}
          <Heading id="results-title">{availableCount} accommodation {availableCount === 1 ? "type" : "types"} available</Heading>
          <span>Compare the full stay price, capacity, and spatial character before choosing one accommodation.</span>
        </div>
        <dl>
          <div><dt>Dates</dt><dd className={styles.nowrapDate}>{formatDate(criteria.checkIn)} – {formatDate(criteria.checkOut)}</dd></div>
          <div><dt>Guests</dt><dd>{partyLabel(criteria)}</dd></div>
          <div><dt>Nights</dt><dd>{dateValidation.nights.length}</dd></div>
        </dl>
      </header>
      <p className={styles.liveStatus} aria-live="polite">{availableCount} accommodation {availableCount === 1 ? "type is" : "types are"} available for the committed search.</p>
      {availableCount === 0 ? (
        <div className={styles.statePanel}>
          <h3>{noEligibleCategory || totalParty > 6 ? "No single accommodation fits this party." : "No accommodation types are available for these dates."}</h3>
          <p>{noEligibleCategory || totalParty > 6 ? "One simulated reservation covers one accommodation. Change the guest counts or use Contact & Reservations for multi-accommodation assistance." : "No accommodation type is available in this local demonstration for the selected dates. Change the dates to continue."}</p>
          <Link href={noEligibleCategory || totalParty > 6 ? "/contact" : resetHref}>{noEligibleCategory || totalParty > 6 ? "Contact & Reservations" : "Reset the search"}</Link>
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
              {result.available ? <div className={styles.resultAction}><span>Choose this accommodation</span><button type="button" onClick={() => onSelect(result.accommodationId)}>Select {canon.name}</button></div> : <p className={styles.reason}><strong>{result.eligible ? "Not available" : "Not eligible"}</strong><span>{result.reason}</span></p>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
