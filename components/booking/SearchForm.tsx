"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatDate, nightsBetween, parseDateOnly, seasonForDate, toDateOnly } from "@/domain/booking/dates";
import type { SearchCriteria } from "@/domain/booking/types";
import styles from "./booking.module.css";

export type SearchFields = Record<keyof SearchCriteria, string>;

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
] as const;

type YearMonth = { year: number; month: number }; // month: 1..12

function addMonths(ym: YearMonth, delta: number): YearMonth {
  const zeroBased = ym.year * 12 + (ym.month - 1) + delta;
  return { year: Math.floor(zeroBased / 12), month: (zeroBased % 12) + 1 };
}

function initialMonth(checkIn: string): YearMonth {
  const parsed = parseDateOnly(checkIn);
  if (parsed) return { year: parsed.year, month: parsed.month };
  return { year: 2027, month: 1 };
}

function buildMonthCells(ym: YearMonth): Array<{ iso: string; day: number; season: "green" | "high" | "festive" } | null> {
  const firstWeekday = new Date(Date.UTC(ym.year, ym.month - 1, 1)).getUTCDay();
  const totalDays = new Date(Date.UTC(ym.year, ym.month, 0)).getUTCDate();
  const cells: Array<{ iso: string; day: number; season: "green" | "high" | "festive" } | null> = [];
  for (let i = 0; i < firstWeekday; i += 1) cells.push(null);
  for (let day = 1; day <= totalDays; day += 1) {
    const iso = toDateOnly({ year: ym.year, month: ym.month, day });
    cells.push({ iso, day, season: seasonForDate(iso) });
  }
  return cells;
}

function fullDateLabel(iso: string) {
  const parsed = parseDateOnly(iso);
  if (!parsed) return iso;
  return `${parsed.day} ${MONTH_NAMES[parsed.month - 1]} ${parsed.year}`;
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="3.2" width="12" height="10.8" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
      <path d="M5 1.8V4.2M11 1.8V4.2M2 6.6H14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function StepperField({
  label,
  hint,
  value,
  min,
  max,
  ariaDescribedBy,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  ariaDescribedBy?: string;
  onChange: (next: number) => void;
}) {
  const lower = label.toLowerCase();
  return (
    <div className={styles.stepperField} role="group" aria-label={label} aria-describedby={ariaDescribedBy}>
      <div className={styles.stepperMeta}>
        <span className={styles.stepperLabel}>{label}</span>
        <small className={styles.stepperHint}>{hint}</small>
      </div>
      <div className={styles.stepperControl}>
        <button
          type="button"
          className={styles.stepperBtn}
          aria-label={`Decrease ${lower}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          −
        </button>
        <span className={styles.stepperValue} aria-live="polite">{value}</span>
        <button
          type="button"
          className={styles.stepperBtn}
          aria-label={`Increase ${lower}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          +
        </button>
      </div>
    </div>
  );
}

export function SearchForm({ fields, onChange, onSubmit, errors = [], submitLabel = "Search stays" }: {
  fields: SearchFields;
  onChange: (next: SearchFields) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  errors?: string[];
  submitLabel?: string;
}) {
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const pickerWrapRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selecting, setSelecting] = useState<"checkIn" | "checkOut">("checkIn");
  const [viewMonth, setViewMonth] = useState<YearMonth>(() => initialMonth(fields.checkIn));
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);

  useEffect(() => {
    if (errors.length > 0) errorSummaryRef.current?.focus();
  }, [errors]);

  useEffect(() => {
    if (!calendarOpen) return;
    requestAnimationFrame(() => calendarRef.current?.scrollIntoView({ block: "nearest" }));
    const onPointerDown = (event: MouseEvent) => {
      if (pickerWrapRef.current && !pickerWrapRef.current.contains(event.target as Node)) {
        setCalendarOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCalendarOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [calendarOpen]);

  const update = (key: keyof SearchCriteria, value: string) => onChange({ ...fields, [key]: value });

  const openPicker = (target: "checkIn" | "checkOut") => {
    setSelecting(target);
    if (!calendarOpen) {
      setViewMonth(initialMonth(fields.checkIn));
    }
    setCalendarOpen(true);
  };

  const handleDaySelect = (iso: string) => {
    if (selecting === "checkIn" || !fields.checkIn) {
      const nextOut = fields.checkOut && fields.checkOut > iso ? fields.checkOut : "";
      onChange({ ...fields, checkIn: iso, checkOut: nextOut });
      setSelecting("checkOut");
      return;
    }
    if (iso <= fields.checkIn) {
      onChange({ ...fields, checkIn: iso, checkOut: "" });
      setSelecting("checkOut");
      return;
    }
    onChange({ ...fields, checkOut: iso });
    setHoveredDate(null);
    setCalendarOpen(false);
    setSelecting("checkIn");
  };

  const hasValidRange = Boolean(
    parseDateOnly(fields.checkIn) &&
    parseDateOnly(fields.checkOut) &&
    fields.checkOut > fields.checkIn,
  );
  const selectedNights = hasValidRange ? nightsBetween(fields.checkIn, fields.checkOut) : 0;

  const rangeStart = fields.checkIn;
  const rangeEnd = fields.checkOut || (selecting === "checkOut" && hoveredDate && hoveredDate > fields.checkIn ? hoveredDate : "");

  const months = [viewMonth, addMonths(viewMonth, 1)];
  const adultsVal = Math.min(8, Math.max(1, Number.parseInt(fields.adults, 10) || 2));
  const childrenVal = Math.min(8, Math.max(0, Number.parseInt(fields.children, 10) || 0));
  const infantsVal = Math.min(4, Math.max(0, Number.parseInt(fields.infants, 10) || 0));

  return (
    <form className={styles.searchForm} onSubmit={onSubmit} noValidate aria-describedby={errors.length ? "search-errors" : "search-age-guidance"}>
      {errors.length > 0 ? (
        <div ref={errorSummaryRef} className={styles.errorSummary} id="search-errors" role="alert" tabIndex={-1}>
          <h3>Review the stay details</h3>
          <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
        </div>
      ) : null}

      <div className={styles.searchFieldsCustom}>
        <div className={styles.datePickerWrap} ref={pickerWrapRef}>
          <div className={styles.dateTriggers}>
            <button
              type="button"
              className={`${styles.dateTrigger} ${calendarOpen && selecting === "checkIn" ? styles.dateTriggerActive : ""}`}
              aria-expanded={calendarOpen}
              aria-haspopup="dialog"
              onClick={() => openPicker("checkIn")}
            >
              <span className={styles.dateTriggerLabel}>Check-in</span>
              <span className={styles.dateTriggerValue}>
                <CalendarIcon />
                <span className={fields.checkIn ? styles.dateSelectedText : styles.datePlaceholder}>
                  {parseDateOnly(fields.checkIn) ? formatDate(fields.checkIn) : "Select date"}
                </span>
              </span>
            </button>

            <button
              type="button"
              className={`${styles.dateTrigger} ${calendarOpen && selecting === "checkOut" ? styles.dateTriggerActive : ""}`}
              aria-expanded={calendarOpen}
              aria-haspopup="dialog"
              onClick={() => openPicker("checkOut")}
            >
              <span className={styles.dateTriggerLabel}>Check-out</span>
              <span className={styles.dateTriggerValue}>
                <CalendarIcon />
                <span className={fields.checkOut ? styles.dateSelectedText : styles.datePlaceholder}>
                  {parseDateOnly(fields.checkOut) ? formatDate(fields.checkOut) : "Select date"}
                </span>
              </span>
            </button>
          </div>

          {selectedNights > 0 ? (
            <span className={styles.nightPill} aria-live="polite">
              {selectedNights} {selectedNights === 1 ? "night" : "nights"}
            </span>
          ) : null}

          {calendarOpen ? (
            <div ref={calendarRef} className={styles.calendarPopover} role="dialog" aria-label="Select check-in and check-out dates">
              <div className={styles.calendarTopbar}>
                <button
                  type="button"
                  className={styles.calendarNavBtn}
                  aria-label="Previous month"
                  onClick={() => setViewMonth(addMonths(viewMonth, -1))}
                >
                  ‹
                </button>
                <span className={styles.calendarPrompt}>
                  {selecting === "checkIn" ? "Choose check-in date" : "Choose check-out date"}
                </span>
                <button
                  type="button"
                  className={styles.calendarNavBtn}
                  aria-label="Next month"
                  onClick={() => setViewMonth(addMonths(viewMonth, 1))}
                >
                  ›
                </button>
              </div>

              <div className={styles.calendarMonths}>
                {months.map((ym, monthIdx) => {
                  const cells = buildMonthCells(ym);
                  return (
                    <div
                      key={`${ym.year}-${ym.month}`}
                      className={`${styles.calendarMonth} ${monthIdx === 1 ? styles.calendarMonthSecondary : ""}`}
                    >
                      <h4 className={styles.calendarMonthTitle}>
                        {MONTH_NAMES[ym.month - 1]} {ym.year}
                      </h4>
                      <div className={styles.calendarWeekdays} aria-hidden="true">
                        {WEEKDAYS.map((day) => <span key={day}>{day}</span>)}
                      </div>
                      <div className={styles.calendarGrid}>
                        {cells.map((cell, cellIdx) => {
                          if (!cell) return <span key={`empty-${cellIdx}`} className={styles.calendarEmpty} />;
                          const isStart = Boolean(rangeStart && cell.iso === rangeStart);
                          const isEnd = Boolean(rangeEnd && cell.iso === rangeEnd);
                          const isSelected = isStart || isEnd;
                          const inRange = Boolean(rangeStart && rangeEnd && cell.iso > rangeStart && cell.iso < rangeEnd);
                          return (
                            <button
                              key={cell.iso}
                              type="button"
                              className={styles.calendarDay}
                              aria-label={fullDateLabel(cell.iso)}
                              aria-pressed={isSelected}
                              data-selected={isSelected ? "true" : undefined}
                              data-range-start={isStart ? "true" : undefined}
                              data-range-end={isEnd ? "true" : undefined}
                              data-in-range={inRange ? "true" : undefined}
                              data-season={cell.season}
                              onMouseEnter={() => {
                                if (selecting === "checkOut" && fields.checkIn) setHoveredDate(cell.iso);
                              }}
                              onClick={() => handleDaySelect(cell.iso)}
                            >
                              {cell.day}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={styles.calendarFooter}>
                <span className={styles.seasonKey}>
                  <i data-season="green" />Green (Jun–Oct)
                  <i data-season="high" />High (Nov–May)
                  <i data-season="festive" />Festive (Dec 20–Jan 5)
                </span>
                <button
                  type="button"
                  className={styles.calendarCloseBtn}
                  onClick={() => setCalendarOpen(false)}
                >
                  Done
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <div className={styles.steppersRow}>
          <StepperField
            label="Adults"
            hint="13+"
            value={adultsVal}
            min={1}
            max={8}
            onChange={(next) => update("adults", String(next))}
          />
          <StepperField
            label="Children"
            hint="3–12"
            value={childrenVal}
            min={0}
            max={8}
            ariaDescribedBy="search-age-guidance"
            onChange={(next) => update("children", String(next))}
          />
          <StepperField
            label="Infants"
            hint="0–2"
            value={infantsVal}
            min={0}
            max={4}
            ariaDescribedBy="search-age-guidance"
            onChange={(next) => update("infants", String(next))}
          />
        </div>
      </div>

      <div className={styles.searchFooter}>
        <p className={styles.guidance} id="search-age-guidance">Children are ages 3–12. Infants are ages 0–2 and count toward physical occupancy.</p>
        <button className={styles.primaryAction} type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
