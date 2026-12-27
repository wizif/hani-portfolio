"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

interface PageLoaderProps {
  portraitSrc: string | null;
}

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function PageLoader({ portraitSrc }: PageLoaderProps) {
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
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setPhase("exiting");
      }
    };

    frameId = window.requestAnimationFrame(tick);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1620);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";
  const formatted = String(progress).padStart(2, "0");
  const strokeOffset = CIRCUMFERENCE * (1 - progress / 100);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      style={{
        transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)",
      }}
      className={`fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#f8faf9]/96 px-6 text-slate-900 backdrop-blur-xl transition-transform duration-700 ${
        isExiting ? "pointer-events-none -translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Soft neutral-mint ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-emerald-200/35 blur-3xl sm:h-80 sm:w-80"
      />

      {/* Inner Content */}
      <div
        className={`relative flex flex-col items-center transition-all duration-400 ${
          isExiting ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Portrait Avatar with SVG Circular Progress Ring */}
        <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <span
            aria-hidden="true"
            className="animate-loader-orbit absolute inset-0 rounded-full border border-dashed border-slate-300"
          />

          <svg
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 120 120"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="rgba(15, 23, 42, 0.08)"
              strokeWidth="3.5"
            />
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="url(#loaderRingGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeOffset}
            />
            <defs>
              <linearGradient id="loaderRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#065f46" />
                <stop offset="100%" stopColor="#14b8a6" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative h-21 w-21 overflow-hidden rounded-full border-2 border-white bg-slate-900 shadow-lg shadow-slate-900/15 sm:h-24 sm:w-24">
            {portraitSrc ? (
              <Image
                src={portraitSrc}
                alt="Hanish portrait"
                fill
                priority
                sizes="96px"
                className="object-cover object-top"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center font-display text-2xl font-extrabold text-white">
                H
              </span>
            )}
          </div>
        </div>

        {/* Name + Counter */}
        <div className="mt-5 flex flex-col items-center text-center">
          <p className="font-display text-xl font-extrabold tracking-[0.26em] text-slate-950 uppercase sm:text-2xl">
            HANISH
          </p>
          <p className="mt-1 font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase sm:text-xs">
            Environmental Associate · ZLD Lab
          </p>

          <div className="mt-3.5 flex items-center gap-3">
            <span className="h-[2.5px] w-20 overflow-hidden rounded-full bg-slate-200 sm:w-24">
              <span
                style={{ transform: `scaleX(${progress / 100})` }}
                className="block h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-800 to-teal-500"
              />
            </span>
            <span className="w-10 text-right font-mono text-xs font-bold text-emerald-900 tabular-nums sm:text-sm">
              {formatted}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
