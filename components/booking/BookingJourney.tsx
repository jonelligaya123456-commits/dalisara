"use client";

/* eslint-disable react-hooks/set-state-in-effect -- session restoration is an intentional post-hydration external-store boundary. */

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { accommodations } from "@/content/accommodations";
import { ratePlans } from "@/domain/booking/canon";
import { formatDate } from "@/domain/booking/dates";
import { calculateBookingPrice, formatPeso, isRatePlanEligible } from "@/domain/booking/pricing";
import { guestDetailsSchema, parseSearchEntries } from "@/domain/booking/schemas";
import { createSessionDraft, parseSessionDraft, reconcileSessionDraft, SESSION_KEY } from "@/domain/booking/session";
import { calculateTransferPrice, transferAddOns } from "@/domain/booking/transfers";
import { transferAddOnIds, type AccommodationId, type GuestDetails, type JourneyStep, type RatePlanId, type SearchCriteria, type TransferAddOnId } from "@/domain/booking/types";
import { AvailabilityResults } from "./AvailabilityResults";
import { SearchForm, type SearchFields } from "./SearchForm";
import { blankSearch, criteriaToFields, criteriaToQuery, partyLabel } from "./search-helpers";
import styles from "./booking.module.css";

type Confirmation = {
  reference: string;
  accommodationId: AccommodationId;
  ratePlanId: RatePlanId;
  transferAddOnId: TransferAddOnId;
  criteria: SearchCriteria;
};

const emptyGuest: GuestDetails = { fullName: "", email: "", phone: "" };
const steps = ["Availability", "Selection", "Configure", "Guest details", "Review", "Confirmation"] as const;

function stepIndex(step: JourneyStep | "confirmation") {
  return step === "configure" ? 2 : step === "guest-details" ? 3 : step === "review" ? 4 : 5;
}

export function BookingJourney() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const parsedSearch = useMemo(() => parseSearchEntries(Array.from(searchParams.entries())), [searchParams]);
  const [initialized, setInitialized] = useState(false);
  const [criteria, setCriteria] = useState<SearchCriteria | null>(null);
  const [searchFields, setSearchFields] = useState<SearchFields>({ ...blankSearch });
  const [searchErrors, setSearchErrors] = useState<string[]>([]);
  const [selectedAccommodation, setSelectedAccommodation] = useState<AccommodationId | null>(null);
  const [ratePlanId, setRatePlanId] = useState<RatePlanId>("flexible");
  const [transferAddOnId, setTransferAddOnId] = useState<TransferAddOnId>("none");
  const [step, setStep] = useState<JourneyStep | "confirmation">("configure");
  const [guest, setGuest] = useState<GuestDetails>({ ...emptyGuest });
  const [guestErrors, setGuestErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (parsedSearch.kind !== "valid") {
      setCriteria(null);
      setSelectedAccommodation(null);
      setSearchErrors(parsedSearch.kind === "invalid" ? parsedSearch.errors : []);
      setInitialized(true);
      return;
    }
    setCriteria(parsedSearch.criteria);
    setSearchFields(criteriaToFields(parsedSearch.criteria));
    setSearchErrors([]);
    const raw = sessionStorage.getItem(SESSION_KEY);
    const stored = parseSessionDraft(raw);
    if (!stored.valid) {
      if (raw) {
        sessionStorage.removeItem(SESSION_KEY);
        setStatus("An invalid saved draft was safely discarded. Choose an accommodation below.");
      }
      setInitialized(true);
      return;
    }
    const restored = reconcileSessionDraft(stored.draft, parsedSearch.criteria);
    setSelectedAccommodation(restored.selectedAccommodation);
    setRatePlanId(restored.selectedRatePlan ?? "flexible");
    setTransferAddOnId(restored.selectedTransfer);
    setStep(restored.step);
    setStatus(restored.invalidationMessage ?? restored.guestRefreshMessage ?? (restored.selectedAccommodation ? "Your non-sensitive stay-planning draft was restored for this browser session." : ""));
    setInitialized(true);
  }, [parsedSearch]);

  useEffect(() => {
    if (!initialized || !criteria || !selectedAccommodation || step === "confirmation") return;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(createSessionDraft({
      search: criteria,
      selectedAccommodation,
      selectedRatePlan: ratePlanId,
      selectedTransfer: transferAddOnId,
      step,
    })));
  }, [criteria, initialized, ratePlanId, selectedAccommodation, step, transferAddOnId]);

  useEffect(() => {
    if (initialized && selectedAccommodation) headingRef.current?.focus();
  }, [initialized, selectedAccommodation, step]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = parseSearchEntries(Object.entries(searchFields));
    if (result.kind !== "valid") {
      setSearchErrors(result.kind === "invalid" ? result.errors : ["Select check-in and check-out dates to check availability."]);
      return;
    }
    setSearchErrors([]);
    setSelectedAccommodation(null);
    setStatus("");
    router.push(`/plan-your-stay?${criteriaToQuery(result.criteria)}`, { scroll: false });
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
    setSelectedAccommodation(accommodationId);
    setRatePlanId("flexible");
    setTransferAddOnId("none");
    setStep("configure");
    setStatus("");
  }

  if (!initialized) {
    return (
      <div className={`${styles.statePanel} ${styles.preparingState}`}>
        <h2>Preparing your stay details.</h2>
        <p>The route remains meaningful while the local draft is checked.</p>
      </div>
    );
  }

  const activeStepIndex =
    parsedSearch.kind !== "valid" || !criteria
      ? 0
      : !selectedAccommodation
        ? 1
        : stepIndex(step);

  const stepNav = (
    <nav className={styles.stepNav} aria-label="Stay-planning progress">
      <ol>
        {steps.map((label, index) => (
          <li
            key={label}
            className={index < activeStepIndex ? styles.completedStep : undefined}
            aria-current={index === activeStepIndex ? "step" : undefined}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{label}</strong>
          </li>
        ))}
      </ol>
    </nav>
  );

  // Stage 01 directly inside /plan-your-stay — no dead-end alert when clicking "Plan a stay" directly.
  if (parsedSearch.kind !== "valid" || !criteria) {
    return (
      <div className={styles.journey}>
        {stepNav}
        <p className={styles.liveStatus} aria-live="polite">{status}</p>
        <section className={styles.journeyStep} data-step="availability" aria-labelledby="availability-inline-title">
          <header>
            <p>Availability</p>
            <h2 id="availability-inline-title">Begin with dates and guests.</h2>
            <span>Select your dates in the coastal calendar below to compare all five accommodation tiers before configuring your stay.</span>
          </header>
          <SearchForm
            fields={searchFields}
            onChange={setSearchFields}
            onSubmit={submitSearch}
            errors={searchErrors}
            submitLabel="Check availability"
          />
        </section>
      </div>
    );
  }

  // Stage 02 directly inside /plan-your-stay when dates are set but no stay is selected yet.
  if (!selectedAccommodation) {
    return (
      <div className={styles.journey}>
        {stepNav}
        <p className={styles.liveStatus} aria-live="polite">{status}</p>
        <section className={styles.journeyStep} data-step="selection" aria-labelledby="selection-inline-title">
          <header>
            <p>Selection</p>
            <h2 id="selection-inline-title">Choose an accommodation before configuration.</h2>
            <span>{status || "Your dates and guest counts are ready. Adjust them below or select an available stay to continue."}</span>
          </header>
          <SearchForm
            fields={searchFields}
            onChange={setSearchFields}
            onSubmit={submitSearch}
            errors={searchErrors}
            submitLabel="Update dates & guests"
          />
          <AvailabilityResults
            criteria={criteria}
            onSelect={selectStay}
            resetHref="/plan-your-stay"
            showStageEyebrow={false}
          />
        </section>
      </div>
    );
  }

  const stay = accommodations.find((item) => item.slug === selectedAccommodation)!;
  const pricing = calculateBookingPrice(selectedAccommodation, criteria, ratePlanId, transferAddOnId);

  function continueFromConfigure() {
    if (!isRatePlanEligible(ratePlanId, pricing.nights)) {
      setStatus("Stay Longer requires at least five nights. Choose another rate plan or edit the dates.");
      return;
    }
    if (pricing.status === "policy-gap") {
      setStatus(pricing.policyGap);
      return;
    }
    setStatus("");
    setStep("guest-details");
  }

  function submitGuest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = guestDetailsSchema.safeParse(guest);
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) nextErrors[String(issue.path[0])] ??= issue.message;
      setGuestErrors(nextErrors);
      requestAnimationFrame(() => errorRef.current?.focus());
      return;
    }
    setGuest(result.data);
    setGuestErrors({});
    setStep("review");
  }

  function confirmSimulation() {
    if (!selectedAccommodation || !criteria) return;
    const bytes = new Uint32Array(2);
    crypto.getRandomValues(bytes);
    const reference = `DAL-SIM-${bytes[0].toString(36).toUpperCase()}${bytes[1].toString(36).toUpperCase()}`;
    setConfirmation({ reference, accommodationId: selectedAccommodation, ratePlanId, transferAddOnId, criteria });
    setCopiedRef(false);
    setGuest({ ...emptyGuest });
    sessionStorage.removeItem(SESSION_KEY);
    setStep("confirmation");
    setStatus("The local simulation is complete. No reservation or payment was created.");
  }

  async function copyReference(reference: string) {
    try {
      await navigator.clipboard.writeText(reference);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2600);
    } catch {
      setCopiedRef(false);
      setStatus("Clipboard access was unavailable. Select the reference code above to copy it manually.");
    }
  }

  function restart() {
    sessionStorage.removeItem(SESSION_KEY);
    setGuest({ ...emptyGuest });
    setSelectedAccommodation(null);
    router.push("/stays");
  }

  const confirmedPricing = confirmation
    ? calculateBookingPrice(confirmation.accommodationId, confirmation.criteria, confirmation.ratePlanId, confirmation.transferAddOnId)
    : null;

  return (
    <div className={styles.journey}>
      {stepNav}
      <p className={styles.liveStatus} aria-live="polite">{status}</p>

      {step === "configure" ? (
        <section className={styles.journeyStep} data-step="configure" aria-labelledby="configure-title">
          <header><p>Configure</p><h2 id="configure-title" ref={headingRef} tabIndex={-1}>Set the terms of this stay.</h2><span>Flexible is selected initially because it is the least restrictive rate. Choose a different plan deliberately.</span></header>
          <div className={styles.twoColumn}>
            <div>
              <fieldset className={styles.ratePlans}>
                <legend>Rate plan</legend>
                {(Object.keys(ratePlans) as RatePlanId[]).map((id) => {
                  const plan = ratePlans[id];
                  const eligible = isRatePlanEligible(id, pricing.nights);
                  return <label key={id} className={ratePlanId === id ? styles.selectedOption : ""}><input type="radio" name="ratePlan" value={id} checked={ratePlanId === id} disabled={!eligible} onChange={() => setRatePlanId(id)} /><span><strong>{plan.name}</strong><small>{plan.policy}</small>{!eligible ? <em>Requires at least five nights.</em> : null}</span></label>;
                })}
              </fieldset>
              <fieldset className={styles.transferPlans}>
                <legend>One-way arrival transfer</legend>
                <p>No paid transfer is selected by default. Choose one only if it fits this simulated arrival.</p>
                {transferAddOnIds.map((id) => {
                  const transfer = transferAddOns[id];
                  return <label key={id} className={transferAddOnId === id ? styles.selectedOption : ""}><input type="radio" name="transferAddOn" value={id} checked={transferAddOnId === id} onChange={() => setTransferAddOnId(id)} /><span><strong>{transfer.name}</strong><small>{transfer.route}</small><em>{id === "puerto-princesa-private" ? `${formatPeso(calculateTransferPrice(id, criteria))} for this party · ${transfer.priceCopy}` : transfer.priceCopy}</em></span></label>;
                })}
              </fieldset>
              <div className={styles.editLinks}>
                <Link href={`/stays?${criteriaToQuery(criteria)}`}>Change dates or guests</Link>
                <button type="button" onClick={() => setSelectedAccommodation(null)}>Choose another accommodation</button>
              </div>
            </div>
            <BookingSummary accommodationId={selectedAccommodation} stayName={stay.name} criteria={criteria} ratePlanId={ratePlanId} transferAddOnId={transferAddOnId} />
          </div>
          <button className={styles.primaryAction} type="button" onClick={continueFromConfigure} aria-describedby={pricing.status === "policy-gap" ? "payment-policy-gap" : undefined}>Continue to guest details</button>
        </section>
      ) : null}

      {step === "guest-details" ? (
        <section className={styles.journeyStep} data-step="guest-details" aria-labelledby="guest-title">
          <header><p>Guest details</p><h2 id="guest-title" ref={headingRef} tabIndex={-1}>Who is leading the stay?</h2><span>Dalisara is a fictional resort concept. These details remain only in memory, are not sent to a hotel, and are not restored after refresh.</span></header>
          <div className={styles.twoColumn}>
            <form className={styles.guestForm} onSubmit={submitGuest} noValidate>
              {Object.keys(guestErrors).length ? <div ref={errorRef} className={styles.errorSummary} role="alert" tabIndex={-1}><h3>Review the guest details</h3><ul>{Object.values(guestErrors).map((error) => <li key={error}>{error}</li>)}</ul></div> : null}
              <div className={styles.fieldGroup}><label><span>Lead guest full name <small>Required</small></span><input type="text" name="fullName" autoComplete="name" required value={guest.fullName} onChange={(event) => setGuest({ ...guest, fullName: event.target.value })} aria-invalid={Boolean(guestErrors.fullName) || undefined} aria-describedby={guestErrors.fullName ? "full-name-error" : undefined} /></label>{guestErrors.fullName ? <p id="full-name-error" className={styles.fieldError}>{guestErrors.fullName}</p> : null}</div>
              <div className={styles.fieldGroup}><label><span>Email <small>Required</small></span><input type="email" name="email" autoComplete="email" required value={guest.email} onChange={(event) => setGuest({ ...guest, email: event.target.value })} aria-invalid={Boolean(guestErrors.email) || undefined} aria-describedby={guestErrors.email ? "email-error" : undefined} /></label>{guestErrors.email ? <p id="email-error" className={styles.fieldError}>{guestErrors.email}</p> : null}</div>
              <div className={styles.fieldGroup}><label><span>Phone <small>Optional</small></span><input type="tel" name="phone" autoComplete="tel" value={guest.phone ?? ""} onChange={(event) => setGuest({ ...guest, phone: event.target.value })} aria-invalid={Boolean(guestErrors.phone) || undefined} aria-describedby={guestErrors.phone ? "phone-error" : "phone-guidance"} /></label><p id="phone-guidance" className={styles.guidance}>Include an international calling code if you provide a number.</p>{guestErrors.phone ? <p id="phone-error" className={styles.fieldError}>{guestErrors.phone}</p> : null}</div>
              <div className={styles.formActions}><button type="button" onClick={() => setStep("configure")}>Back to configuration</button><button className={styles.primaryAction} type="submit">Review this stay</button></div>
            </form>
            <BookingSummary accommodationId={selectedAccommodation} stayName={stay.name} criteria={criteria} ratePlanId={ratePlanId} transferAddOnId={transferAddOnId} />
          </div>
        </section>
      ) : null}

      {step === "review" ? (
        <section className={styles.journeyStep} data-step="review" aria-labelledby="review-title">
          <header><p>Review</p><h2 id="review-title" ref={headingRef} tabIndex={-1}>One clear view before simulation.</h2><span>This is a portfolio simulation. No reservation will be created and no payment will be processed.</span></header>
          <div className={styles.twoColumn}>
            <div className={styles.reviewDetails}>
              <section><h3>Lead guest</h3><dl><div><dt>Name</dt><dd>{guest.fullName}</dd></div><div><dt>Email</dt><dd>{guest.email}</dd></div>{guest.phone ? <div><dt>Phone</dt><dd>{guest.phone}</dd></div> : null}</dl><button type="button" onClick={() => setStep("guest-details")}>Edit guest details</button></section>
              <section><h3>Stay choices</h3><p>{stay.name} · {ratePlans[ratePlanId].name}</p><dl><div><dt>Arrival transfer</dt><dd>{transferAddOns[transferAddOnId].name} · {transferAddOnId === "none" ? formatPeso(0) : `${formatPeso(pricing.transfer)} one way`}</dd></div></dl><div className={styles.editLinks}><button type="button" onClick={() => setStep("configure")}>Edit rate plan or transfer</button><Link href={`/stays?${criteriaToQuery(criteria)}`}>Edit dates, guests, or stay</Link></div></section>
              <aside className={styles.simulationNotice} id="simulation-boundary"><strong>Simulation boundary</strong><p>No operating inventory is queried, no reservation is created, no guest information is transmitted, and no payment method is requested or charged.</p></aside>
            </div>
            <BookingSummary accommodationId={selectedAccommodation} stayName={stay.name} criteria={criteria} ratePlanId={ratePlanId} transferAddOnId={transferAddOnId} />
          </div>
          <div className={styles.consequentialAction}><p>Completing this step creates only an ephemeral local reference. It does not contact a resort or process payment.</p><button className={styles.primaryAction} type="button" onClick={confirmSimulation} aria-describedby="simulation-boundary">Complete simulated booking</button></div>
        </section>
      ) : null}

      {step === "confirmation" && confirmation && confirmedPricing ? (
        <section className={`${styles.journeyStep} ${styles.confirmation}`} data-step="confirmation" aria-labelledby="confirmation-title">
          <header>
            <p>Simulated confirmation</p>
            <h2 id="confirmation-title" ref={headingRef} tabIndex={-1}>The stay has been shaped—not reserved.</h2>
            <span>Local simulation reference: <strong>{confirmation.reference}</strong>. It is ephemeral, contains no guest details, and is not stored.</span>
          </header>

          <div className={styles.confirmationGrid}>
            <BookingSummary
              accommodationId={confirmation.accommodationId}
              stayName={stay.name}
              criteria={confirmation.criteria}
              ratePlanId={confirmation.ratePlanId}
              transferAddOnId={confirmation.transferAddOnId}
            />

            <aside className={styles.confirmationAside} aria-label="Reference and arrival details">
              <div className={styles.referenceCard}>
                <p className={styles.cardEyebrow}>Simulated reference</p>
                <div className={styles.referenceRow}>
                  <code className={styles.referenceCode}>{confirmation.reference}</code>
                  <button
                    type="button"
                    className={styles.copyRefBtn}
                    onClick={() => copyReference(confirmation.reference)}
                  >
                    {copiedRef ? "Copied" : "Copy reference"}
                  </button>
                </div>
                <small>Ephemeral session code only. Contains no guest details and is not saved anywhere.</small>
              </div>

              <div className={styles.arrivalCard}>
                <p className={styles.cardEyebrow}>Arrival &amp; transfer summary</p>
                <h3>{transferAddOns[confirmation.transferAddOnId].name}</h3>
                <p>{transferAddOns[confirmation.transferAddOnId].route}</p>
                <dl>
                  <div><dt>Primary gateway</dt><dd>Puerto Princesa (approx. 2.5–4 hr overland)</dd></div>
                  <div><dt>Arrival sequence</dt><dd>Screened court → Grove → Shore Line</dd></div>
                  <div><dt>Check-in / Check-out</dt><dd>3:00 PM / 12:00 PM (Asia/Manila)</dd></div>
                  {confirmedPricing.cancellationBoundary ? (
                    <div><dt>Cancellation boundary</dt><dd className={styles.nowrapDate}>{formatDate(confirmedPricing.cancellationBoundary)}</dd></div>
                  ) : null}
                </dl>
              </div>

              <div className={styles.confirmationBoundary}>
                <p className={styles.cardEyebrow}>What happens next</p>
                <strong>No reservation was created.<br />No payment was processed.</strong>
                <p>Your guest details and saved draft have been cleared from the application. The reference above is not an operating hotel confirmation.</p>
                <div className={styles.confirmationActions}>
                  <button className={styles.primaryAction} type="button" onClick={restart}>Start over</button>
                  <Link className={styles.secondaryLink} href="/getting-here">Explore Getting Here</Link>
                </div>
              </div>
            </aside>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function BookingSummary({ accommodationId, stayName, criteria, ratePlanId, transferAddOnId }: { accommodationId: AccommodationId; stayName: string; criteria: SearchCriteria; ratePlanId: RatePlanId; transferAddOnId: TransferAddOnId }) {
  const pricing = calculateBookingPrice(accommodationId, criteria, ratePlanId, transferAddOnId);
  return (
    <aside className={styles.bookingSummary} aria-label="Booking summary">
      <div className={styles.summaryHeading}><div><p>Booking summary</p><h3>{stayName}</h3></div><div className={styles.summaryTotal}><span>Current total</span><strong>{formatPeso(pricing.finalTotal)}</strong><small>Fictional, all selected items</small></div></div>
      <dl>
        <div><dt>Dates</dt><dd className={styles.summaryDates}>{formatDate(criteria.checkIn)} – {formatDate(criteria.checkOut)}</dd></div>
        <div><dt>Nights</dt><dd>{pricing.nights}</dd></div>
        <div><dt>Guests</dt><dd>{partyLabel(criteria)}</dd></div>
        <div><dt>Rate plan</dt><dd>{ratePlans[ratePlanId].name}</dd></div>
        <div><dt>Accommodation subtotal</dt><dd>{formatPeso(pricing.accommodationSubtotal)}</dd></div>
        <div><dt>Accommodation discount</dt><dd>{pricing.accommodationDiscount ? `−${formatPeso(pricing.accommodationDiscount)}` : formatPeso(0)}</dd></div>
        <div><dt>Child supplement</dt><dd>{formatPeso(pricing.childSupplement)}</dd></div>
        <div><dt>Arrival transfer</dt><dd>{transferAddOns[transferAddOnId].name}<br />{formatPeso(pricing.transfer)}{transferAddOnId === "none" ? "" : " one way"}</dd></div>
        <div className={styles.total}><dt>Final total</dt><dd>{formatPeso(pricing.finalTotal)}</dd></div>
        <div><dt>{ratePlanId === "advance-purchase" ? "Fictional prepayment" : "Fictional deposit"}</dt><dd>{pricing.dueNow === null ? "Decision required" : formatPeso(pricing.dueNow)}</dd></div>
        <div><dt>Remaining balance</dt><dd>{pricing.remainingBalance === null ? "Decision required" : formatPeso(pricing.remainingBalance)}</dd></div>
      </dl>
      {pricing.policyGap ? <p id="payment-policy-gap" className={styles.policyGap} role="alert">{pricing.policyGap}. The authoritative {formatPeso(pricing.finalTotal)} total is preserved, but this simulation will not invent or round the two whole-peso payment amounts. Choose Advance Purchase or remove the odd-peso add-on to continue.</p> : null}
      <p className={styles.policy}>{ratePlans[ratePlanId].policy}{pricing.cancellationBoundary ? ` Cancellation and balance boundary: ${formatDate(pricing.cancellationBoundary)}.` : ""}</p>
    </aside>
  );
}
