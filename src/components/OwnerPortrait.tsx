import Image from "next/image";
import React from "react";
import { DropletIcon, MapPinIcon, ShieldCheckIcon } from "./Icons";
import { profile } from "@/data/portfolio";

interface OwnerPortraitProps {
  portraitSrc: string | null;
}

export function OwnerPortrait({ portraitSrc }: OwnerPortraitProps) {
  return (
    <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[390px]">
      {/* Ambient backdrop glow */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[2.2rem] bg-gradient-to-br from-emerald-500/20 via-teal-400/15 to-amber-300/15 blur-2xl"
        aria-hidden="true"
      />

      {/* Main Architectural Frame */}
      <div className="group relative overflow-hidden rounded-[2rem] border border-emerald-950/12 bg-white p-3 shadow-xl shadow-emerald-950/8">
        <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-emerald-950 via-[#12372d] to-teal-900">
          {portraitSrc ? (
            <>
              <Image
                src={portraitSrc}
                alt={`Portrait of ${profile.name} — ${profile.role}`}
                fill
                priority
                sizes="(max-width: 768px) 88vw, 380px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-emerald-950/80 via-emerald-950/25 to-transparent"
                aria-hidden="true"
              />
            </>
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
              {/* Subtle geometric grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.45) 1px, transparent 0)",
                  backgroundSize: "22px 22px",
                }}
                aria-hidden="true"
              />

              {/* Clean Portrait Placeholder Silhouette */}
              <div className="relative mb-5 flex h-32 w-32 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-800/45 shadow-inner backdrop-blur-sm">
                <span
                  className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-teal-300/40"
                  aria-hidden="true"
                />
                <svg
                  className="h-20 w-20 text-emerald-100/85"
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="32" cy="22" r="11" stroke="currentColor" strokeWidth="2.4" />
                  <path
                    d="M12 54c1.8-9.8 9.6-16 20-16s18.2 6.2 20 16"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <span className="font-display text-xl font-semibold tracking-tight text-white">
                {profile.name}
              </span>
              <span className="mt-1 text-xs font-medium tracking-wider text-emerald-200/90 uppercase">
                {profile.currentDesignation}
              </span>
              <p className="mt-4 max-w-[230px] rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] leading-relaxed text-emerald-50/90 backdrop-blur-sm">
                Portrait ready: place your photo at{" "}
                <code className="font-mono text-emerald-200">public/images/hanish.jpg</code>
              </p>
            </div>
          )}

          {/* Bottom overlay badge inside frame */}
          <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-emerald-950/75 px-3.5 py-2.5 text-white backdrop-blur-md">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold tracking-wide text-emerald-200 uppercase">
                {profile.currentDesignation}
              </p>
              <p className="truncate text-xs text-white/90">{profile.currentOrg}</p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
              <DropletIcon className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>

      {/* Floating Accent Badges */}
      <div className="animate-float-slow pointer-events-none absolute -left-3 top-6 hidden items-center gap-2 rounded-2xl border border-emerald-950/10 bg-white/95 px-3.5 py-2 shadow-lg shadow-emerald-950/8 backdrop-blur-sm sm:flex">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
          <ShieldCheckIcon className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <p className="text-[11px] font-semibold text-slate-900">PCB Compliance</p>
          <p className="text-[10px] text-slate-500">Audits &amp; ZLD Lab</p>
        </div>
      </div>

      <div className="pointer-events-none absolute -right-2 bottom-20 hidden items-center gap-1.5 rounded-full border border-emerald-950/10 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-md backdrop-blur-sm sm:flex">
        <MapPinIcon className="h-3.5 w-3.5 text-emerald-700" />
        <span>Derabassi · H.P.</span>
      </div>
    </div>
  );
}
