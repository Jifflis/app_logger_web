import type { Metadata } from "next";
import Link from "next/link";

const supportUrl = "https://app-logger.com/my-budget/support";
const supportEmail = "jifflisotomier@gmail.com";

export const metadata: Metadata = {
  title: "My Budgeter Support",
  description: "Get help with My Budgeter, including budget accounts, recurring bills, backups, and App Lock.",
  alternates: { canonical: supportUrl },
  openGraph: {
    title: "My Budgeter Support",
    description: "Get help with My Budgeter and contact the developer.",
    url: supportUrl,
    type: "website",
  },
};

export default function MyBudgetSupport() {
  return (
    <main className="privacy-page">
      <header className="legal-header">
        <Link className="brand" href="/my-budget/support">My Budgeter</Link>
      </header>

      <section className="legal-hero">
        <div className="legal-hero-inner">
          <h1>My Budgeter Support</h1>
          <p>Get help with budgets, transactions, recurring bills, and backups.</p>
        </div>
      </section>

      <div className="legal-layout">
        <aside className="legal-toc" aria-label="On this page">
          <span>On this page</span>
          <nav>
            <a href="#contact">Contact support</a>
            <a href="#help">Common questions</a>
            <a href="#privacy">Privacy policy</a>
          </nav>
        </aside>

        <article className="legal-content">
          <section id="contact">
            <h2>Contact support</h2>
            <p>
              Email Jeffrey Abaniel at{" "}
              <a href={`mailto:${supportEmail}?subject=My%20Budgeter%20Support`}>{supportEmail}</a>.
              Include your app version, device model, and what you were doing when you
              encountered the issue. Leave account balances, backup files, passcodes,
              and recovery codes out of your message.
            </p>
          </section>

          <section id="help">
            <h2>Common questions</h2>
            <h3>How do I choose an account type?</h3>
            <p>
              Use Regular for costs you plan for most budget cycles, such as groceries.
              Use Occasional for one-off or infrequent costs, such as a trip or repair.
              Regular accounts restart with their budget each cycle. Occasional accounts
              carry their remaining balance forward.
            </p>
            <h3>How do I see upcoming bills or get reminders?</h3>
            <p>
              Open Bills and select Upcoming to see the nearest due dates. Check the app’s
              notification settings and your device’s permission for My Budgeter if a
              reminder is missing.
            </p>
            <h3>How do I move my budget to another device?</h3>
            <p>
              Open Settings → Backup and restore. Export a backup on your first device,
              then open the backup on the new device from the same screen. Restoring
              replaces the local budget data on the destination device.
            </p>
            <h3>What if I forget my App Lock passcode?</h3>
            <p>
              Use the recovery code you saved when you enabled App Lock to reset your
              passcode. If you lose both codes, a previously exported backup can be
              restored in a fresh installation.
            </p>
            <p>For more help in the app, open Settings → My Budgeter guide.</p>
          </section>

          <section id="privacy">
            <h2>Privacy policy</h2>
            <p>
              Read the <Link href="/my-budget/privacy">My Budgeter Privacy Policy</Link>{" "}
              for details about local budget data, backups, and device permissions.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
