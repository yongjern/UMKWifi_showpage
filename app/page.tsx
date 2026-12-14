import Image from "next/image";
import Link from "next/link";
import { LiveClock } from "@/components/live-clock";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

const edgeAddonsUrl = "https://microsoftedge.microsoft.com/addons/detail/lkjcepgdfpepncnfogkelnmmhefnmnjc";

const campusTests = [
  { name: "UMK Kampus Kota", status: "TESTED & PASSED", version: "VER 1.0.2" },
  { name: "UMK Kolej Kediaman Sri Kemumin", status: "TESTED & PASSED", version: "VER 1.0.3" },
  { name: "UMK Kolej Kediaman Taman Bendahara", status: "TESTED & PASSED", version: "VER 1.0.5.1" },
  { name: "UMK Kampus Bachok", status: "NEED TESTER" },
];

export default function Home() {
  return (
    <main className="site-shell waiting-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="CampusTap home">
          <span className="brand-mark">
            <Image src="/logo.png" alt="" width={68} height={68} priority />
          </span>
          <span className="brand-copy">
            <small>ONE CAMPUS, ONE CONNECTION.</small>
            <strong>CampusTap</strong>
          </span>
        </a>
        <LiveClock />
        <nav className="utility-nav home-nav" aria-label="Support">
          <a href="https://forms.gle/CyLdGdAy2PzAqxx8A">Bug Tracker Forms <ArrowIcon /></a>
        </nav>
      </header>
      <div className="signal-divider" aria-hidden="true" />
      <section className="hero waiting-hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span>CAMPUS WI-FI EXTENSION</span></p>
          <h1 id="hero-title">CampusTap<br /><em>for Microsoft Edge.</em></h1>
          <p className="hero-lede">
            A browser extension for connecting to UMK Wi-Fi through Microsoft Edge.
          </p>
          <div className="hero-actions">
            <a
              className="primary-action"
              href={edgeAddonsUrl}
              target="_blank"
              rel="noreferrer"
            >
              GET CAMPUSTAP FOR EDGE <ArrowIcon />
            </a>
          </div>
          <p className="waiting-status"><i aria-hidden="true" /> AVAILABLE ON MICROSOFT EDGE ADD-ONS</p>
        </div>
      </section>

      <section className="readiness" aria-labelledby="coverage-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CAMPUS TESTING</p>
            <h2 id="coverage-title">Supported campus locations</h2>
          </div>
          <p>Current CampusTap testing status by UMK location.</p>
        </div>
        <div className="status-grid">
          {campusTests.map((campus, index) => (
            <article
              className={`status-card ${campus.version ? "complete" : "active"}`}
              key={campus.name}
            >
              <span className="status-index">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <small>LOCATION {String(index + 1).padStart(2, "0")}</small>
                <h3>{campus.name}</h3>
                <p>{campus.version ?? "Testing is still needed at this campus."}</p>
              </div>
              <strong>{campus.status}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="access-section setup-guide" aria-labelledby="setup-title">
        <div className="access-intro">
          <p className="eyebrow">QUICK START / MICROSOFT EDGE</p>
          <h2 id="setup-title">Use CampusTap</h2>
        </div>
        <ol className="setup-steps">
          <li>Open <a href={edgeAddonsUrl}>CampusTap on Microsoft Edge Add-ons</a> in Edge, select <strong>Get</strong>, then confirm with <strong>Add extension</strong>.</li>
          <li>Connect your device to UMK Wi-Fi.</li>
          <li>In Edge, open the <strong>Extensions</strong> menu, select <strong>CampusTap</strong>, and follow the prompts.</li>
        </ol>
      </section>
      <footer className="site-footer waiting-footer">
        <span>CAMPUSTAP / CAMPUS WI-FI</span>
        <div className="footer-links">
          <Link href="/privacy">PRIVACY POLICY</Link>
          <strong>AVAILABLE NOW</strong>
        </div>
        <div className="project-disclaimer">
          <strong>PROJECT DISCLAIMER</strong>
          <p>
            CampusTap is an independent student-made project and is not an official UMK
            project or service. It connects to UMK’s Wi-Fi network.
          </p>
        </div>
      </footer>
    </main>
  );
}
