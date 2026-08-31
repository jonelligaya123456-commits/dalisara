"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import styles from "./ContactSimulation.module.css";

type FieldErrors = Partial<Record<"fullName" | "email" | "topic" | "message", string>>;

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function ContactSimulation() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [complete, setComplete] = useState(false);
  const hydrated = useSyncExternalStore(() => () => undefined, () => true, () => false);
  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const topicRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const formHeadingRef = useRef<HTMLHeadingElement>(null);
  const completionHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (complete) completionHeadingRef.current?.focus();
  }, [complete]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fullName = fullNameRef.current?.value.trim() ?? "";
    const email = emailRef.current?.value.trim() ?? "";
    const topic = topicRef.current?.value ?? "";
    const message = messageRef.current?.value ?? "";
    const nextErrors: FieldErrors = {};

    if (fullName.length < 2) nextErrors.fullName = "Enter your full name.";
    if (!validateEmail(email)) nextErrors.email = "Enter a valid email address.";
    if (!topic) nextErrors.topic = "Choose a planning topic.";
    if (message.length > 500) nextErrors.message = "Keep the planning note to 500 characters or fewer.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }

    event.currentTarget.reset();
    setComplete(true);
  }

  function resetDemonstration() {
    setErrors({});
    setComplete(false);
    requestAnimationFrame(() => formHeadingRef.current?.focus());
  }

  if (complete) {
    return (
      <section className={styles.complete} aria-labelledby="contact-complete-title">
        <p>Demonstration complete</p>
        <h2 id="contact-complete-title" ref={completionHeadingRef} tabIndex={-1}>Your planning note stayed in this browser.</h2>
        <p>No message was sent or saved. No reservations team received these details, and no reply or confirmation email will follow.</p>
        <button type="button" onClick={resetDemonstration}>Start the demonstration again</button>
      </section>
    );
  }

  return (
    <section className={styles.formSection} aria-labelledby="contact-form-title">
      <header>
        <p>Local assistance demonstration</p>
        <h2 id="contact-form-title" ref={formHeadingRef} tabIndex={-1}>Prepare a planning question.</h2>
        <p>Use synthetic details only. Required fields are marked <span aria-hidden="true">*</span><span className="visually-hidden">required</span>.</p>
      </header>

      <form onSubmit={handleSubmit} noValidate>
        {Object.keys(errors).length > 0 ? (
          <div className={styles.errorSummary} role="alert" tabIndex={-1} ref={errorSummaryRef}>
            <strong>Check the highlighted fields.</strong>
            <ul>{Object.values(errors).map((error) => <li key={error}>{error}</li>)}</ul>
          </div>
        ) : null}

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="contact-full-name">Full name <span aria-hidden="true">*</span></label>
            <input id="contact-full-name" ref={fullNameRef} type="text" autoComplete="name" required aria-invalid={errors.fullName ? "true" : undefined} aria-describedby={errors.fullName ? "contact-full-name-error" : undefined} />
            {errors.fullName ? <p id="contact-full-name-error" className={styles.fieldError}>{errors.fullName}</p> : null}
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-email">Email <span aria-hidden="true">*</span></label>
            <input id="contact-email" ref={emailRef} type="email" inputMode="email" autoComplete="email" required aria-invalid={errors.email ? "true" : undefined} aria-describedby={errors.email ? "contact-email-error" : undefined} />
            {errors.email ? <p id="contact-email-error" className={styles.fieldError}>{errors.email}</p> : null}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-topic">Planning topic <span aria-hidden="true">*</span></label>
          <select id="contact-topic" ref={topicRef} defaultValue="" required aria-invalid={errors.topic ? "true" : undefined} aria-describedby={errors.topic ? "contact-topic-error" : undefined}>
            <option value="" disabled>Choose one</option>
            <option value="several-stays">Several accommodations or more than 14 nights</option>
            <option value="access">Accessibility or transfer requirements</option>
            <option value="stay-planning">Stay planning</option>
          </select>
          {errors.topic ? <p id="contact-topic-error" className={styles.fieldError}>{errors.topic}</p> : null}
        </div>

        <div className={styles.field}>
          <div className={styles.labelLine}><label htmlFor="contact-message">Planning note</label><span>Optional · 500 characters</span></div>
          <textarea id="contact-message" ref={messageRef} rows={5} maxLength={500} aria-invalid={errors.message ? "true" : undefined} aria-describedby={`contact-message-hint contact-boundary${errors.message ? " contact-message-error" : ""}`} />
          <p id="contact-message-hint" className={styles.hint}>Do not enter payment, passport, health, or other sensitive information.</p>
          {errors.message ? <p id="contact-message-error" className={styles.fieldError}>{errors.message}</p> : null}
        </div>

        <aside className={styles.boundary} id="contact-boundary">
          <strong>Before continuing</strong>
          <p>This is a portfolio concept. Continuing only changes this page locally; no message will be sent to an operating resort or external service.</p>
        </aside>

        <button className={styles.submit} type="submit" disabled={!hydrated}>Complete local demonstration</button>
        {!hydrated ? <p className={styles.hint}>The local demonstration becomes available when page interaction is ready.</p> : null}
      </form>
    </section>
  );
}
