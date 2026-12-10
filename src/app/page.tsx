import Image from "next/image";
import Link from "next/link";
import ProductScreenshot from "./product-screenshot";

const sdkPackageUrl = "https://pub.dev/packages/simple_app_logger";

const ArrowIcon = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" /></svg>;
const CheckIcon = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10 3 3 7-7" /></svg>;

const featureIcons = {
  cloud: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a5 5 0 0 1-.6-9.96A7 7 0 0 1 20 10.5 3.75 3.75 0 0 1 19.25 18H7Z" /><path d="M12 11v5m-2-2 2 2 2-2" /></svg>,
  device: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M10 5h4m-3 13.5h2" /></svg>,
  chart: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m6 10V5m6 14v-7m4 7H2" /></svg>,
  shield: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 20 5v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5l8-3Z" /><path d="m9 12 2 2 4-5" /></svg>,
  team: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3.5 20v-1.5A4.5 4.5 0 0 1 8 14h2a4.5 4.5 0 0 1 4.5 4.5V20M16 5.5a3 3 0 0 1 0 5.5m1 3a4 4 0 0 1 3.5 4V20" /></svg>,
  filter: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16M7 12h10m-7 7h4" /><circle cx="8" cy="5" r="1.5" /><circle cx="15" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" /></svg>,
  globe: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9Z" /></svg>,
  action: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 3 14 8-6 2-3 6L5 3Z" /><path d="m14 14 4 4" /></svg>,
};

const features = [
  { icon: "cloud", title: "Offline-first delivery", text: "Logs stay safely queued on-device and sync automatically when connectivity returns." },
  { icon: "device", title: "Device-level context", text: "See platform, model, app version, language, custom fields, and persistent installation identity." },
  { icon: "globe", title: "Active devices by country", text: "Choose a period and instantly see how many devices were active—and how many are online—in every country." },
  { icon: "shield", title: "Scoped credentials", text: "Use project API keys and short-lived installation tokens with the minimum permissions needed." },
  { icon: "team", title: "Built for teams", text: "Organize work by project and invite owners, admins, members, or read-only viewers." },
  { icon: "action", title: "User action monitoring", text: "See which actions users perform and how many users completed each one, so adoption and issues are easy to monitor." },
] as const;

export default function Home() {
  return (
    <main>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="App Logger home"><Image src="/app-logger-icon.png" alt="" width={42} height={42} priority /><span>App Logger</span></a>
        <div className="nav-links"><a href="#product">Product</a><a href="#features">Features</a><a href="#developers">Developers</a><a href="/docs">Documentation</a><Link href="/pricing">Pricing</Link><a href="#security">Security</a></div>
        <div className="nav-actions">
          <a className="nav-sign-in" href="https://app.app-logger.com/">Sign in</a>
          <a className="nav-cta" href="#get-started">Get started <ArrowIcon /></a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-glow hero-glow-one" /><div className="hero-glow hero-glow-two" />
        <div className="hero-copy reveal">
          <div className="eyebrow"><span /> Observability built for Flutter teams</div>
          <h1>Know what your app is doing <em>in the wild.</em></h1>
          <p className="hero-lead">Collect reliable logs, understand real devices, and trace problems from first signal to full context—all in one focused workspace.</p>
          <div className="hero-actions"><a className="button button-primary" href={sdkPackageUrl} data-log-action="web_start_logging">Start logging <ArrowIcon /></a><a className="button button-secondary" href="#workflow">See how it works</a></div>
        </div>

        <div className="hero-visual">
          <ProductScreenshot screen="overview" />
        </div>
      </section>

      <section className="platform-strip" aria-label="Supported platforms"><span>Built for the full Flutter ecosystem</span><div><b>● Android</b><b>● iOS</b><b>◼ macOS</b><b>⊞ Windows</b><b>◆ Linux</b><b>◎ Web</b></div></section>

      <section className="section product-section" id="product">
        <div className="section-kicker">From signal to answer</div>
        <div className="section-heading split"><h2>Stop guessing.<br />Start seeing the story.</h2><p>App Logger connects what happened, where it happened, and who it affected—without turning your debugging workflow into another project.</p></div>
        <div className="story-grid">
          <article className="story-card story-card-dark">
            <h3>Capture logs through network interruptions</h3>
            <p>The Flutter SDK queues events locally and retries delivery when connectivity returns.</p>
            <a href="#workflow">See how delivery works <ArrowIcon /></a>
          </article>
          <article className="story-card">
            <h3>Find the device behind a log</h3>
            <p>Review the platform and app version, then follow the device’s activity timeline to see what happened.</p>
            <a href="#device-logs">See the Logs screen <ArrowIcon /></a>
          </article>
        </div>
      </section>

      <section className="logs-showcase" id="device-logs" aria-labelledby="logs-title">
        <div className="section">
          <div className="logs-showcase-heading">
            <h2 id="logs-title">Follow a device’s activity</h2>
            <p>Search by message or log ID, filter the timeline, and switch between table and card views.</p>
          </div>
          <ProductScreenshot screen="logs" />
        </div>
      </section>

      <section className="workflow-section" id="workflow"><div className="section workflow-inner">
        <div className="workflow-copy"><div className="section-kicker light">Designed for the real world</div><h2>Ship once.<br />Stay informed.</h2><p>App Logger works quietly in the background, doing the hard parts before your first user ever reports a problem.</p><ul><li><CheckIcon /><span><b>Persistent local queue</b>Capture events immediately, even while offline.</span></li><li><CheckIcon /><span><b>Automatic recovery</b>Retry safely with capped backoff when the network returns.</span></li><li><CheckIcon /><span><b>Bounded storage</b>Keep recent signals without consuming unlimited device space.</span></li></ul></div>
        <div className="flow-diagram"><div className="flow-node app-node"><span>01</span><div className="mini-phone"><i /><i /><i /></div><b>Your Flutter app</b><small>Records events locally</small></div><div className="flow-arrow"><i /><small>encrypted<br />delivery</small></div><div className="flow-node api-node"><span>02</span><div className="api-mark"><i /><i /><i /></div><b>App Logger API</b><small>Validates &amp; organizes</small></div><div className="flow-arrow"><i /><small>live<br />insights</small></div><div className="flow-node dash-node"><span>03</span><div className="mini-chart"><i /><i /><i /><i /></div><b>Your dashboard</b><small>Turns signals into answers</small></div></div>
      </div></section>

      <section className="section features-section" id="features"><div className="section-kicker">Everything in context</div><div className="section-heading"><h2>Observability without the overhead.</h2><p>A focused toolset for finding the devices, sessions, and events behind real-world app behavior.</p></div><div className="feature-grid">{features.map((feature) => <article key={feature.title}><div className="feature-icon">{featureIcons[feature.icon]}</div><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></section>

      <section className="developer-section" id="developers"><div className="section developer-inner">
        <div className="code-window"><div className="code-top"><div><i /><i /><i /></div><span>main.dart</span><small>Flutter</small></div><pre><code><span>await SimpleAppLogger.init(</span>{"\n"}<span>  key: </span><span className="string">&apos;your-project-api-key&apos;</span><span>,</span>{"\n"}<span>  captureUnhandledError: </span><span className="bool">true</span><span>,</span>{"\n"}<span>);</span>{"\n\n"}<span>await SimpleAppLogger.info(</span>{"\n"}<span className="string">  &apos;Checkout opened&apos;</span><span>,</span>{"\n"}<span>);</span>{"\n\n"}<span>await SimpleAppLogger.error(</span>{"\n"}<span className="string">  &apos;Payment request failed&apos;</span><span>,</span>{"\n"}<span>  action: </span><span className="string">&apos;payments&apos;</span><span>,</span>{"\n"}<span>);</span></code></pre><div className="code-status"><span><i /> Logger ready</span><small>Queued events sync automatically</small></div></div>
        <div className="developer-copy"><div className="section-kicker light">Developer friendly</div><h2>Three lines to your first signal.</h2><p>Add the Flutter package, initialize it with a scoped project key, and log the events that matter. App Logger handles queues, batches, retries, and device registration behind the scenes.</p><div className="install-command"><code>flutter pub add simple_app_logger</code><span>⌘</span></div><a href={sdkPackageUrl} data-log-action="web_view_flutter_sdk">View the SDK on pub.dev <ArrowIcon /></a></div>
      </div></section>

      <section className="security-section" id="security"><div className="section security-inner"><div><div className="section-kicker">Security by design</div><h2>Access stays scoped.<br />Your data stays yours.</h2></div><div className="security-list"><article><span>01</span><div><h3>Short-lived installation tokens</h3><p>Distributed apps exchange a restricted bootstrap credential for revocable, expiring installation access.</p></div></article><article><span>02</span><div><h3>Role-based project access</h3><p>Keep owners, admins, members, and viewers aligned with the access each person actually needs.</p></div></article><article><span>03</span><div><h3>Explicit API scopes</h3><p>Separate permissions for logs, devices, sessions, custom fields, push tokens, and more.</p></div></article></div></div></section>

      <section className="cta-section" id="get-started"><div className="cta-orbit one" /><div className="cta-orbit two" /><Image src="/app-logger-icon.png" alt="App Logger" width={82} height={82} /><div className="section-kicker light centered">Your app is already talking</div><h2>Start listening.</h2><p>Give your Flutter team a clearer view of every device, event, and issue in production.</p><div className="hero-actions"><a className="button button-white" href={sdkPackageUrl} data-log-action="web_get_flutter_sdk">Get the Flutter SDK <ArrowIcon /></a><a className="button button-ghost" href="#product">Explore the product</a></div></section>

      <footer><div className="footer-top"><a className="brand" href="#top"><Image src="/app-logger-icon.png" alt="" width={38} height={38} /><span>App Logger</span></a><p>Reliable app logs. Useful context. Faster answers.</p><a href="https://github.com/Jifflis/simple_app_logger" target="_blank" rel="noreferrer">GitHub ↗</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} App Logger · Created by Jeffrey Abaniel</span><div className="footer-links"><Link href="/pricing">Pricing</Link><a href="/docs">Documentation</a><a href="/support">Support</a><a href="mailto:jifflisotomier@gmail.com">jifflisotomier@gmail.com</a><a href="https://wa.me/639482845780">WhatsApp +639482845780</a><a href="/privacy">Privacy Policy</a></div></div></footer>
    </main>
  );
}
