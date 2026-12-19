import type { Metadata } from "next";
import Link from "next/link";

const policyUrl = "https://app-logger.com/my-budget/privacy";

export const metadata: Metadata = {
  title: "My Budgeter Privacy Policy",
  description: "How My Budgeter handles your budget data, device permissions, backups, and privacy requests.",
  alternates: { canonical: policyUrl },
  openGraph: {
    title: "My Budgeter Privacy Policy",
    description: "How My Budgeter handles your information.",
    url: policyUrl,
    type: "website",
  },
};

const sections = [
  ["records", "Information stored on your device"],
  ["sharing", "Network requests and sharing"],
  ["permissions", "Notifications and App Lock"],
  ["backups", "Exports and backups"],
  ["deletion", "Retention and deletion"],
  ["website", "Visiting this page"],
  ["contact", "Contact and updates"],
] as const;

export default function MyBudgetPrivacyPolicy() {
  return (
    <main className="privacy-page">
      <header className="legal-header">
        <Link className="brand" href="/my-budget/privacy">My Budgeter</Link>
      </header>

      <section className="legal-hero">
        <div className="legal-hero-inner">
          <h1>My Budgeter Privacy Policy</h1>
          <p>This policy explains how My Budgeter handles your information when you plan budgets, record transactions, and track recurring bills.</p>
          <div className="legal-meta">
            <span><b>Effective date</b> <time dateTime="2026-12-17">December 17, 2026</time></span>
            <span><b>Developer</b> Jeffrey Abaniel</span>
          </div>
        </div>
      </section>

      <div className="legal-layout">
        <aside className="legal-toc" aria-label="On this page">
          <span>On this page</span>
          <nav>
            {sections.map(([id, title]) => <a href={`#${id}`} key={id}>{title}</a>)}
          </nav>
        </aside>

        <article className="legal-content">
          <section id="records">
            <h2>Information stored on your device</h2>
            <p>
              My Budgeter creates a local profile with a randomly generated identifier.
              You can use its budgeting features offline without registering an online account.
              The app stores the budget accounts, income and expenses, dates, remarks,
              categories, tags, recurring bills, and payment records you enter. It also stores
              preferences such as your currency and budget cycle.
            </p>
            <p>
              My Budgeter uses these records to calculate balances, show reports, organize
              transactions, and schedule reminders you enable.
            </p>
          </section>

          <section id="sharing">
            <h2>Network requests and sharing</h2>
            <p>
              My Budgeter does not upload your budget records to a developer-operated
              server or sync them across devices. The app does not sell your budget records
              or share them for advertising. On supported platforms, the app may request
              maintenance notices. That request carries standard network information, such
              as your IP address, and does not include your budget records.
            </p>
            <p>
              If you email the developer, we use your email address and the information
              you send to respond to your inquiry.
            </p>
          </section>

          <section id="permissions">
            <h2>Notifications and App Lock</h2>
            <p>
              If you grant notification permission, My Budgeter can schedule local bill
              reminders and spending alerts. You can turn them off in app settings or
              device settings. Your device may show notification details on the lock
              screen according to your system settings.
            </p>
            <p>
              If you enable App Lock, verification data for your passcode and recovery
              code is stored in your device’s secure storage. If you enable biometric
              unlock, your operating system performs the check and tells the app whether
              it succeeded. My Budgeter does not receive your fingerprint or facial
              recognition data. App Lock controls access to the app and does not encrypt
              the budget database or exported files.
            </p>
          </section>

          <section id="backups">
            <h2>Exports and backups</h2>
            <p>
              You can save a JSON backup or export transactions to a CSV file. These
              files contain unencrypted financial records. Choose where to save them
              and who can access them. If you save or share them through another service,
              that service handles the copy under its own privacy terms.
            </p>
            <p>
              Restoring a backup replaces the current records and creates a local
              recovery copy. App Lock credentials are excluded from My Budgeter’s export
              and from Android’s system backup and device transfer. Other app data may
              be included in Android’s backup or device transfer, depending on your
              settings and device.
            </p>
          </section>

          <section id="deletion">
            <h2>Retention and deletion</h2>
            <p>
              My Budgeter keeps local records until you delete or replace them. You can
              delete individual records in the app. To remove all local app data on
              Android, clear the app’s storage in your device settings or uninstall it.
              Delete any exported files and system backup copies separately if you also
              want to remove those copies.
            </p>
          </section>

          <section id="website">
            <h2>Visiting this page</h2>
            <p>
              This page is hosted on app-logger.com. Visiting it sends standard web
              request information to the site. If website diagnostics are enabled, the
              site may record page views, interactions, browser details, and errors as
              described in the <Link href="/privacy">App Logger Privacy Policy</Link>.
              Reading this page does not send your My Budgeter records to the website.
            </p>
          </section>

          <section id="contact">
            <h2>Contact and updates</h2>
            <p>
              For privacy questions or requests about My Budgeter, email Jeffrey Abaniel
              at <a href="mailto:jifflisotomier@gmail.com">jifflisotomier@gmail.com</a>.
              Please leave financial records, passcodes, and recovery codes out of
              your message.
            </p>
            <p>For help with the app, visit <Link href="/my-budget/support">My Budgeter Support</Link>.</p>
            <p>We will post policy updates here and revise the effective date above.</p>
          </section>
        </article>
      </div>
    </main>
  );
}
