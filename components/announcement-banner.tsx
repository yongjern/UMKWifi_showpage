"use client";

import Link from "next/link";
import { useState } from "react";

export function AnnouncementBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return null;
  }

  return (
    <aside className="announcement-banner" aria-label="Important announcement">
      <div className="announcement-banner-copy">
        <span>IMPORTANT UPDATE</span>
        <strong>CampusTap is available on Microsoft Edge Add-ons.</strong>
      </div>
      <Link
        href="https://microsoftedge.microsoft.com/addons/detail/lkjcepgdfpepncnfogkelnmmhefnmnjc"
        target="_blank"
        rel="noreferrer"
      >
        GET CAMPUSTAP FOR EDGE
      </Link>
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="Close announcement"
      >
        <span aria-hidden="true">×</span>
      </button>
    </aside>
  );
}
