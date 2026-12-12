"use client";

import type { MouseEvent } from "react";

function handleJourneyClick(event: MouseEvent<HTMLAnchorElement>) {
  const profileSection = document.getElementById("profile");

  if (!profileSection) return;

  event.preventDefault();
  profileSection.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });
  window.history.replaceState(null, "", "#profile");
}

export default function ContinueArrow() {
  return (
    <a
      href="#profile"
      className="continue-arrow"
      onClick={handleJourneyClick}
      aria-label="Enter Journey and view the profile section"
    >
      <span className="continue-arrow__label">Enter Journey</span>
      <svg
        className="continue-arrow__icon"
        width="30"
        height="21"
        viewBox="0 0 10 7"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path fill="var(--navy)" d="M0 0h10v3H8v2H6v2H4V5H2V3H0z" />
        <path fill="var(--gold)" d="M1 1h8v1H7v2H6v1H4V4H3V2H1z" />
      </svg>
    </a>
  );
}
