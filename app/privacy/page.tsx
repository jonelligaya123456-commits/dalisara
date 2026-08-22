import type { Metadata } from "next";
import { PageIntro } from "@/components/Primitives";
import { SiteShell } from "@/components/SiteShell";
import shared from "../editorial-pages.module.css";

export const metadata: Metadata = { title: "Privacy", description: "The actual data behavior of this static Dalisara portfolio implementation." };

export default function PrivacyPage() {
  return <SiteShell><main id="main-content">
    <PageIntro eyebrow="Actual implementation behavior · Phase 5" title="A privacy statement about what this build really does." lead="This is not a fictional hotel privacy policy. It describes the local portfolio simulation and avoids promises about vendors, retention, deletion, or hosting that do not exist." tone="quiet" />
    <div className={shared.readingSections}>
      <section><h2>Only the minimum guest details are requested.</h2><p>The simulated guest-details step asks for a lead guest full name and email address, with an optional phone number. It does not request payment data, passport or government identifiers, passwords, health information, addresses, dietary details, accessibility requests, celebration details, or open special-request text.</p></section>
      <section><h2>Guest details remain transient.</h2><p>Guest name, email, and phone values exist only in the current in-memory form and journey state. The application does not intentionally place them in URLs, <code>sessionStorage</code>, <code>localStorage</code>, cookies, logs, analytics, Fixtures, or external requests. They are cleared after restart or simulated completion and are not restored after refresh.</p></section>
      <section><h2>A non-sensitive draft may remain for this browser session.</h2><p>The application uses versioned <code>sessionStorage</code> for dates, adult/child/infant counts, selected accommodation, selected rate plan, and the earliest safe journey step. Invalid, unsupported, or stale drafts fail closed and are discarded. The draft is cleared on restart and simulated completion.</p></section>
      <section><h2>Shareable search criteria use the URL.</h2><p>Check-in, check-out, and adult, child, and infant age-band counts may appear in the URL. Names, email addresses, phone numbers, exact child ages, free text, and other guest personal information do not.</p></section>
      <section><h2>No application data is sent to an operating service.</h2><p>The booking simulation does not submit data to a hotel, email service, CRM, analytics service, reservation system, payment provider, database, or public application API. It makes no fake availability, reservation, payment, or contact request.</p></section>
      <section><h2>No tracking or external content service is enabled.</h2><p>There is no analytics, advertising, monitoring, chat, CMS, external map, remote font request, or third-party client script. Fonts and representative imagery are held within this project.</p></section>
      <section><h2>Browser-managed features remain browser-managed.</h2><p>The application does not claim control over information a visitor chooses to save through browser-native autofill, password-manager, history, or device features.</p></section>
      <section><h2>Hosting behavior is not yet defined.</h2><p>This repository has not been deployed or published, and no host has been selected. A future host could process ordinary request data such as IP addresses or request logs; that behavior must be reviewed and this statement updated before publication.</p></section>
      <section><h2>Separate project disclosure</h2><p>Privacy explains actual data behavior. The <a href="/project-note">Project Note</a> separately explains why Dalisara, its availability, and its booking journey are fictional and simulated.</p></section>
    </div>
  </main></SiteShell>;
}
