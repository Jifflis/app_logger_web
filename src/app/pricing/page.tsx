import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Pricing — App Logger",
  description: "Explore the App Logger Free plan, including daily log ingestion, retention, and the Flutter SDK.",
};

// The launch limits match the Free plan in the API's default plan catalog.
const freePlan = {
  dailyLogs: 25_000,
  retentionDays: 7,
};

export default function PricingPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className="brand" href="/" aria-label="App Logger home">
            <Image src="/app-logger-icon.png" alt="" width={36} height={36} />
            <span>App Logger</span>
          </Link>
          <nav aria-label="Pricing page navigation">
            <Link href="/docs">Documentation</Link>
            <a className="nav-cta" href="https://app.app-logger.com/">Sign in</a>
          </nav>
        </div>
      </header>

      <section className={styles.content} aria-labelledby="pricing-title">
        <div className={styles.intro}>
          <h1 id="pricing-title">Pricing</h1>
        </div>

        <article className={styles.plan} aria-labelledby="free-plan">
          <div className={styles.summary}>
            <h2 id="free-plan">Free</h2>
            <p className={styles.price}>$0</p>
            <a className="button button-primary" href="https://app.app-logger.com/">Open App Logger</a>
            <a className={styles.setup} href="https://pub.dev/packages/simple_app_logger" data-log-action="web_setup_flutter_sdk">Set up the Flutter SDK</a>
          </div>

          <div className={styles.details}>
            <dl className={styles.limits}>
              <div>
                <dt>Daily ingestion quota</dt>
                <dd>
                  <strong>{freePlan.dailyLogs.toLocaleString("en-US")} logs</strong>
                  <p>Accepted logs per project. The quota normally resets at midnight in the project’s time zone.</p>
                  <Link href="/docs#daily-quota-and-usage">How quota and usage work</Link>
                </dd>
              </div>
              <div>
                <dt>Log retention</dt>
                <dd>
                  <strong>{freePlan.retentionDays} days</strong>
                  <p>Measured from when the API receives a log. The retention sweeper removes expired logs.</p>
                  <Link href="/docs#log-retention-and-the-sweeper">How retention works</Link>
                </dd>
              </div>
            </dl>

            <h3>Included features</h3>
            <ul className={styles.features}>
              <li>Flutter SDK with offline queueing and automatic retries</li>
              <li>Info, warning, and error logs with device context</li>
              <li>Device activity, country, action, and error reports</li>
              <li>Custom fields and dashboard filters</li>
            </ul>
          </div>
        </article>
      </section>
    </main>
  );
}
