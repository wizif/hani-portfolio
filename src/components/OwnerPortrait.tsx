"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { DropletIcon, MapPinIcon, ShieldCheckIcon } from "./Icons";
import { profile } from "@/data/portfolio";

interface OwnerPortraitProps {
  portraitSrc: string | null;
}

export function OwnerPortrait({ portraitSrc }: OwnerPortraitProps) {
  return (
    <div className="w-full min-w-0">
      {/* Mobile-First Top Compact Profile Card (< sm) */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 24 }}
        className="flex items-center gap-3.5 rounded-2xl border border-emerald-950/10 bg-white p-3 shadow-md shadow-emerald-950/6 sm:hidden"
      >
        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-950 via-[#12372d] to-teal-900">
          {portraitSrc ? (
            <Image
              src={portraitSrc}
              alt={`Portrait of ${profile.name} — ${profile.role}`}
              fill
              priority
              sizes="80px"
              className="object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-emerald-100">
              <span className="font-display text-2xl font-bold">{profile.name[0]}</span>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            <span className="truncate">{profile.currentDesignation}</span>
          </div>
          <p className="mt-1.5 truncate font-display text-base font-bold text-slate-900">
            {profile.name} · {profile.role}
          </p>
          <p className="truncate text-xs font-medium text-emerald-800">
            {profile.currentOrg}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
            <MapPinIcon className="h-3 w-3 shrink-0 text-emerald-700" />
            <span className="truncate">{profile.workLocation} · Kangra, H.P.</span>
          </p>
        </div>
      </motion.div>

      {/* Tablet & Desktop Architectural Portrait Card (>= sm) */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 210, damping: 24, delay: 0.08 }}
        className="relative mx-auto hidden w-full max-w-[340px] sm:block lg:max-w-[380px]"
      >
        {/* Ambient backdrop glow */}
        <div
          className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 via-teal-400/15 to-amber-300/15 blur-2xl"
          aria-hidden="true"
        />

        <div className="group relative overflow-hidden rounded-[2rem] border border-emerald-950/12 bg-white p-3 shadow-xl shadow-emerald-950/8">
          <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-emerald-950 via-[#12372d] to-teal-900">
            {portraitSrc ? (
              <>
                <Image
                  src={portraitSrc}
                  alt={`Portrait of ${profile.name} — ${profile.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 340px, 380px"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-emerald-950/75 via-emerald-950/20 to-transparent"
                  aria-hidden="true"
                />
              </>
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
                <div className="relative mb-4 flex h-28 w-28 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-800/45 shadow-inner backdrop-blur-sm">
                  <span
                    className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-teal-300/40"
                    aria-hidden="true"
                  />
                  <svg
                    className="h-16 w-16 text-emerald-100/85"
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
                <span className="font-display text-lg font-semibold tracking-tight text-white">
                  {profile.name}
                </span>
                <span className="mt-1 text-xs font-medium tracking-wider text-emerald-200/90 uppercase">
                  {profile.currentDesignation}
                </span>
              </div>
            )}

            {/* In-frame status bar */}
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/15 bg-emerald-950/75 px-3.5 py-2.5 text-white backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-semibold tracking-wide text-emerald-200 uppercase">
                  {profile.currentDesignation}
                </p>
                <p className="truncate text-xs text-white/95">{profile.currentOrg}</p>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
                <DropletIcon className="h-4 w-4" />
              </span>
            </div>
          </div>

          {/* Below-image metadata footer inside card (never overlaps image) */}
          <div className="mt-2.5 flex items-center justify-between gap-2 px-1.5 pb-0.5 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <ShieldCheckIcon className="h-3.5 w-3.5 text-teal-700" />
              PCB &amp; ZLD Compliance
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <MapPinIcon className="h-3.5 w-3.5 text-emerald-700" />
              Derabassi · H.P.
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
