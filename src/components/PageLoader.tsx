"use client";

import React, { useEffect, useState } from "react";

export function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const immediate = window.setTimeout(() => setPhase("done"), 0);
      return () => window.clearTimeout(immediate);
    }

    const start = performance.now();
    const duration = 900;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic for snappy, natural progress
      const eased = 1 - Math.pow(1 - t, 3);
      const nextVal = Math.round(eased * 100);
      setProgress(nextVal);

      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setPhase("exiting");
      }
    };

    frameId = window.requestAnimationFrame(tick);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1680);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";
  const formatted = String(progress).padStart(2, "0");

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      style={{
        transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)",
      }}
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#061813] px-6 text-white transition-transform duration-700 ${
        isExiting ? "pointer-events-none -translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Subtle emerald atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl sm:h-96 sm:w-96"
      />

      {/* Inner Content */}
      <div
        className={`relative flex flex-col items-center transition-all duration-400 ${
          isExiting ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Liquid-Fill ZLD Orb */}
        <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-emerald-400/60 bg-[#0b261e] shadow-[0_0_45px_rgba(16,185,129,0.28),inset_0_0_24px_rgba(0,0,0,0.45)] sm:h-28 sm:w-28">
          {/* Rising rotating liquid wave */}
          <span
            aria-hidden="true"
            className="animate-loader-fill absolute -left-[75%] aspect-square w-[250%] rounded-[42%] bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-300 opacity-90"
          />
          <span
            aria-hidden="true"
            className="animate-loader-fill-slow absolute -left-[75%] aspect-square w-[250%] rounded-[39%] bg-teal-400/45"
          />

          {/* Rising micro-bubbles */}
          <span
            aria-hidden="true"
            className="animate-bubble-rise absolute bottom-2 left-1/3 h-2 w-2 rounded-full bg-white/70"
          />
          <span
            aria-hidden="true"
            style={{ animationDelay: "0.35s" }}
            className="animate-bubble-rise absolute bottom-3 right-1/3 h-1.5 w-1.5 rounded-full bg-emerald-100/75"
          />

          {/* Crisp centered monogram */}
          <span className="relative z-10 flex h-full w-full items-center justify-center font-display text-3xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-4xl">
            H
          </span>
        </div>

        {/* Name + Percentage Readout */}
        <div className="mt-6 flex flex-col items-center text-center">
          <p className="font-display text-xl font-extrabold tracking-[0.28em] text-white uppercase sm:text-2xl">
            HANISH
          </p>
          <p className="mt-1 font-mono text-[11px] font-medium tracking-widest text-emerald-300/85 uppercase sm:text-xs">
            Environmental Sciences · ZLD Lab
          </p>

          <div className="mt-4 flex items-center gap-3">
            <span className="h-[2px] w-16 overflow-hidden rounded-full bg-white/15 sm:w-24">
              <span
                style={{ transform: `scaleX(${progress / 100})` }}
                className="block h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-400 to-teal-300"
              />
            </span>
            <span className="w-11 text-right font-mono text-sm font-bold text-emerald-300 tabular-nums">
              {formatted}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
