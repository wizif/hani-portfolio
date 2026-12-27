"use client";

import React, { useEffect, useState } from "react";

export function PageLoader() {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const immediate = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(immediate);
    }

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 850);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1300);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#e7f4ec] via-[#f4faf6] to-[#dff0e7] px-6 transition-all duration-450 ease-out ${
        isExiting
          ? "pointer-events-none -translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl sm:h-80 sm:w-80"
      />

      {/* Responsive Orbital Emblem */}
      <div className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
        <span
          aria-hidden="true"
          className="animate-pulse-ring absolute inset-0 rounded-full border border-emerald-600/35"
        />
        <span
          aria-hidden="true"
          className="animate-loader-spin absolute inset-0 rounded-full border-[2.5px] border-emerald-900/12 border-t-emerald-700 border-r-teal-500"
        />
        <span
          aria-hidden="true"
          className="animate-loader-spin-reverse absolute inset-2 rounded-full border-[1.5px] border-dashed border-teal-600/35"
        />

        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-900 to-teal-700 text-white shadow-lg shadow-emerald-950/20 sm:h-14 sm:w-14">
          <span className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
            H
          </span>
        </div>
      </div>

      {/* Brand Text */}
      <div className="relative mt-5 text-center">
        <p className="font-display text-lg font-extrabold tracking-[0.22em] text-emerald-950 uppercase sm:text-xl">
          HANISH
        </p>
        <p className="mt-1 font-mono text-[11px] font-semibold tracking-wider text-emerald-800/80 uppercase sm:text-xs">
          Environmental Sciences · ZLD Lab
        </p>
      </div>

      {/* Smooth GPU Progress Bar */}
      <div className="relative mt-5 h-1.5 w-44 overflow-hidden rounded-full bg-emerald-950/12 sm:w-56">
        <div className="animate-loader-bar h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-800 via-teal-500 to-emerald-400" />
      </div>
    </div>
  );
}
