"use client";

import { useSyncExternalStore } from "react";

function isNight() {
  return document.documentElement.dataset.theme === "night";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function toggleTheme() {
  const theme = isNight() ? "day" : "night";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {
    // The toggle still works when the browser blocks local storage.
  }
}

export default function ThemeToggle() {
  const night = useSyncExternalStore(subscribe, isNight, () => false);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Night mode"
      aria-pressed={night}
      title={night ? "Switch to day mode" : "Switch to night mode"}
      onClick={toggleTheme}
    />
  );
}
