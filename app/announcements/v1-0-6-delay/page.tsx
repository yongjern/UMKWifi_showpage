import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CampusTap v1.0.6 Release Update",
  description: "An update about the CampusTap v1.0.6 Microsoft Edge Add-ons release.",
};

export default function VersionDelayAnnouncement() {
  return (
    <main className="site-shell policy-shell">
      <header className="site-header">
        <Link className="brand" href="/" aria-label="CampusTap home">
          <span className="brand-mark">
            <Image src="/logo.png" alt="" width={68} height={68} priority />
          </span>
          <span className="brand-copy">
            <small>ONE CAMPUS, ONE CONNECTION.</small>
            <strong>CampusTap</strong>
          </span>
        </Link>
        <Link className="policy-back-link" href="/">
          <span aria-hidden="true">←</span> BACK TO HOME
        </Link>
      </header>

      <div className="signal-divider" aria-hidden="true" />

      <article className="policy-document announcement-document" aria-labelledby="announcement-title">
        <header>
          <p className="eyebrow">ANNOUNCEMENT / RELEASE UPDATE</p>
          <h1 id="announcement-title">CampusTap v1.0.6 store release delayed</h1>
          <p className="policy-lede">
            The Microsoft Edge Add-ons release of CampusTap v1.0.6 has been delayed while
            we resolve a policy-listing issue.
          </p>
          <ul className="policy-meta">
            <li><strong>Published:</strong> 8 November 2026</li>
            <li><strong>Affected release:</strong> v1.0.6</li>
            <li><strong>Status:</strong> Store update declined; resubmission planned</li>
          </ul>
        </header>

        <hr />

        <section>
          <h2>What happened?</h2>
          <p>
            While updating our website, we did not clearly publish the policy information
            for CampusTap. Because the store listing did not meet Microsoft’s policy
            requirements, the v1.0.6 update was declined.
          </p>
        </section>

        <section>
          <h2>Your privacy remains unchanged</h2>
          <p>
            CampusTap does not upload, download, or share your personal or computer data.
            Your saved password remains on your device in the extension’s local browser
            storage and is used only to provide the extension’s connection features.
          </p>
          <p>
            For complete details, read the <Link href="/privacy">CampusTap Privacy Policy</Link>.
          </p>
        </section>

        <section>
          <h2>What happens next?</h2>
          <p>
            We are updating the required policy information and will fix the submission
            as soon as possible. The Microsoft store version will remain delayed until
            the revised release is reviewed and approved.
          </p>
        </section>

        <section>
          <h2>Get v1.0.6 from GitHub</h2>
          <p>
            Users who want the newest version can visit the project releases
            and open the <strong>Releases</strong> section to download v1.0.6.
          </p>
          <a
            className="announcement-action"
            href="https://github.com/yongjern/UMKWifi/releases"
            target="_blank"
            rel="noreferrer"
          >
            VIEW V1.0.6 RELEASES <span aria-hidden="true">↗</span>
          </a>
        </section>

        <blockquote>
          Thank you for your patience. We will publish another update when v1.0.6 is
          available through Microsoft Edge Add-ons.
        </blockquote>
      </article>

      <footer className="site-footer policy-footer">
        <span>CAMPUSTAP / CAMPUS WI-FI</span>
        <Link href="/privacy">PRIVACY POLICY</Link>
        <div className="project-disclaimer">
          <strong>PROJECT DISCLAIMER</strong>
          <p>
            CampusTap is an independent student-made project, not an official UMK
            project or service. It connects to UMK’s Wi-Fi network.
          </p>
        </div>
      </footer>
    </main>
  );
}
