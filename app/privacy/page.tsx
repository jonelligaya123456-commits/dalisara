import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import utility from "../utility-pages.module.css";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy and data behavior",
  description: "A factual account of what the Dalisara portfolio simulation holds in the page, browser session, URL, and network—and what it does not send.",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <main id="main-content">
        <header className={utility.compactIntro}>
          <p className={utility.kicker}>Actual data behavior</p>
          <div><h1>What stays on the page, in the browser, and out of the network.</h1></div>
          <p className={utility.lead}>This statement describes this portfolio experience as it actually works. It does not invent hotel systems, legal promises, vendors, or retention practices.</p>
        </header>

        <section className={styles.snapshot} aria-labelledby="privacy-snapshot-title">
          <h2 id="privacy-snapshot-title">The short version</h2>
          <dl>
            <div><dt>Contact details</dt><dd>Local form controls only</dd></div>
            <div><dt>Booking guest details</dt><dd>Current journey memory only</dd></div>
            <div><dt>Planning draft</dt><dd>Non-sensitive browser session data</dd></div>
            <div><dt>Entered personal data sent</dt><dd>None</dd></div>
          </dl>
        </section>

        <div className={styles.ledger}>
          <section aria-labelledby="privacy-contact-title">
            <span>01</span>
            <div><h2 id="privacy-contact-title">Contact demonstration</h2><p>The Contact route asks for a name, email, planning topic, and optional note only to demonstrate local form behavior. Values remain in the current page controls, are reset before the completion state, and are not sent, saved, logged, added to the URL, or written to browser storage.</p></div>
          </section>
          <section aria-labelledby="privacy-guest-title">
            <span>02</span>
            <div><h2 id="privacy-guest-title">Booking guest details</h2><p>The booking simulation asks for a lead guest name and email, with an optional phone number. These values exist only in current journey memory. They are not restored after refresh and are cleared on restart or simulated completion.</p><p>Payment data, passports, government identifiers, passwords, addresses, dietary details, access requests, celebration details, and open booking notes are not requested.</p></div>
          </section>
          <section aria-labelledby="privacy-session-title">
            <span>03</span>
            <div><h2 id="privacy-session-title">Browser-session draft</h2><p>A versioned <code>sessionStorage</code> draft may hold dates, adult/child/infant counts, the selected accommodation, rate plan, transfer choice, and earliest safe journey step. It does not hold names, email addresses, or phone numbers. Invalid, stale, or unsupported drafts are discarded, and the draft is cleared on restart and simulated completion.</p><p>The application does not use <code>localStorage</code> for visitor or journey data.</p></div>
          </section>
          <section aria-labelledby="privacy-url-title">
            <span>04</span>
            <div><h2 id="privacy-url-title">Shareable search URL</h2><p>Check-in, check-out, and adult, child, and infant age-band counts may appear in the URL so a stay search can be shared or revisited. Names, emails, phone numbers, exact child ages, contact fields, and guest free text do not enter the URL.</p></div>
          </section>
          <section aria-labelledby="privacy-network-title">
            <span>05</span>
            <div><h2 id="privacy-network-title">Network and hosting</h2><p>No contact or booking field is submitted to a hotel, reservation system, email service, CRM, payment provider, database, analytics service, or public application endpoint. There is no real availability, reservation, payment, or enquiry request.</p><p>Like any hosted website, the public portfolio is delivered through hosting infrastructure that receives ordinary web requests. This page does not claim control over the host&apos;s operational request data or promise a retention period that has not been established here.</p></div>
          </section>
          <section aria-labelledby="privacy-services-title">
            <span>06</span>
            <div><h2 id="privacy-services-title">Tracking and external services</h2><p>No analytics, advertising, external error reporting, chat, CMS, external map, remote font, third-party form service, or third-party client script is enabled. Fonts and imagery used by the experience are held within the project.</p></div>
          </section>
          <section aria-labelledby="privacy-browser-title">
            <span>07</span>
            <div><h2 id="privacy-browser-title">Browser-managed features</h2><p>Information a visitor chooses to retain through browser history, autofill, a password manager, screenshots, or device features remains controlled by that browser or device, not by Dalisara.</p></div>
          </section>
        </div>

        <aside className={styles.related}>
          <div><strong>A separate responsibility</strong><p>Privacy explains data behavior. The Project Note explains why the property, availability, and booking consequences are fictional.</p></div>
          <Link href="/project-note" prefetch={false}>Read the Project Note <span aria-hidden="true">↗</span></Link>
        </aside>
      </main>
    </SiteShell>
  );
}
