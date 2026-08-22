"use client";

import { useEffect, useRef, type FormEvent } from "react";
import type { SearchCriteria } from "@/domain/booking/types";
import styles from "./booking.module.css";

export type SearchFields = Record<keyof SearchCriteria, string>;

export function SearchForm({ fields, onChange, onSubmit, errors = [], submitLabel = "Search stays" }: {
  fields: SearchFields;
  onChange: (next: SearchFields) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  errors?: string[];
  submitLabel?: string;
}) {
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (errors.length > 0) errorSummaryRef.current?.focus();
  }, [errors]);

  const update = (key: keyof SearchCriteria, value: string) => onChange({ ...fields, [key]: value });
  return (
    <form className={styles.searchForm} onSubmit={onSubmit} noValidate aria-describedby={errors.length ? "search-errors" : "search-age-guidance"}>
      {errors.length > 0 ? (
        <div ref={errorSummaryRef} className={styles.errorSummary} id="search-errors" role="alert" tabIndex={-1}>
          <h3>Review the stay details</h3>
          <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
        </div>
      ) : null}
      <div className={styles.searchFields}>
        <label><span>Check-in</span><input name="checkIn" type="date" required value={fields.checkIn} onChange={(event) => update("checkIn", event.target.value)} aria-invalid={errors.length > 0 || undefined} /></label>
        <label><span>Check-out</span><input name="checkOut" type="date" required value={fields.checkOut} onChange={(event) => update("checkOut", event.target.value)} aria-invalid={errors.length > 0 || undefined} /></label>
        <label><span>Adults</span><input name="adults" type="number" inputMode="numeric" min="1" max="8" step="1" required value={fields.adults} onChange={(event) => update("adults", event.target.value)} /></label>
        <label><span>Children</span><input name="children" type="number" inputMode="numeric" min="0" max="8" step="1" required value={fields.children} onChange={(event) => update("children", event.target.value)} aria-describedby="search-age-guidance" /></label>
        <label><span>Infants</span><input name="infants" type="number" inputMode="numeric" min="0" max="4" step="1" required value={fields.infants} onChange={(event) => update("infants", event.target.value)} aria-describedby="search-age-guidance" /></label>
      </div>
      <p className={styles.guidance} id="search-age-guidance">Children are ages 3–12. Infants are ages 0–2 and count toward physical occupancy.</p>
      <button className={styles.primaryAction} type="submit">{submitLabel}</button>
    </form>
  );
}
