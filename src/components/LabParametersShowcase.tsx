"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { DropletIcon, FlaskIcon, ShieldCheckIcon } from "./Icons";
import { BidirectionalReveal, SpotlightCard } from "./MotionPrimitives";
import { labParameters, skills, type LabParameter, type SkillItem } from "@/data/portfolio";

type SkillFilter = "All" | SkillItem["category"];

const filters: SkillFilter[] = [
  "All",
  "Wastewater & ZLD",
  "Compliance & Audits",
  "Safety & Operations",
];

const categoryDotColor: Record<LabParameter["category"], string> = {
  "Organic Load": "bg-amber-500",
  "Solids & Clarity": "bg-cyan-500",
  "Biological Control": "bg-emerald-500",
  "Chemical Balance": "bg-teal-500",
};

const skillCategoryAccent: Record<
  SkillItem["category"],
  { borderTop: string; badgeBg: string; badgeText: string; iconBg: string }
> = {
  "Wastewater & ZLD": {
    borderTop: "border-t-emerald-600",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-900",
    iconBg: "bg-emerald-100 text-emerald-800",
  },
  "Compliance & Audits": {
    borderTop: "border-t-teal-600",
    badgeBg: "bg-teal-50",
    badgeText: "text-teal-900",
    iconBg: "bg-teal-100 text-teal-800",
  },
  "Safety & Operations": {
    borderTop: "border-t-amber-500",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-900",
    iconBg: "bg-amber-100 text-amber-800",
  },
};

export function LabParametersShowcase() {
  const [selectedParam, setSelectedParam] = useState<LabParameter>(labParameters[0]);
  const [activeFilter, setActiveFilter] = useState<SkillFilter>("All");
  const benchRef = useRef<HTMLDivElement | null>(null);

  const visibleSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  useEffect(() => {
    const el = benchRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".lab-param-tile",
        { autoAlpha: 0, y: 24, scale: 0.92 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.055,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            end: "bottom 40px",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    }, benchRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Interactive Wastewater Lab Parameters Matrix */}
      <div
        ref={benchRef}
        className="overflow-hidden rounded-2xl border border-emerald-950/12 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-7"
      >
        <div className="flex flex-col justify-between gap-2.5 border-b border-slate-100 pb-4 md:flex-row md:items-end">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">
              <FlaskIcon className="h-3.5 w-3.5" />
              ZLD Analytical Bench
            </div>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Daily Wastewater &amp; Effluent Parameters
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              Select any parameter to inspect its analytical purpose across ZLD, Multiple
              Effect Evaporator (MEE), and biological treatment stages.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-900">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" />
            8 Routine Assays
          </span>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-12 lg:gap-6">
          {/* Parameter Selector Pills with GSAP Stagger */}
          <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-7">
            {labParameters.map((param) => {
              const isSelected = param.code === selectedParam.code;
              return (
                <motion.button
                  key={param.code}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSelectedParam(param)}
                  className={`lab-param-tile relative isolate flex min-w-0 cursor-pointer flex-col items-start justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? "border-emerald-900 text-white shadow-md shadow-emerald-900/20"
                      : "border-slate-200 bg-gradient-to-br from-white to-slate-50/90 text-slate-800 shadow-2xs hover:border-emerald-400 hover:from-emerald-50/60 hover:to-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeLabParamBg"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 z-0 bg-gradient-to-br from-emerald-900 to-[#0f392f]"
                    />
                  )}

                  <div className="relative z-10 flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-mono text-base font-extrabold tracking-tight ${
                        isSelected ? "text-emerald-200" : "text-emerald-900"
                      }`}
                    >
                      {param.code}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected
                          ? "animate-ping bg-emerald-300"
                          : categoryDotColor[param.category]
                      }`}
                    />
                  </div>

                  <span
                    className={`relative z-10 mt-2 line-clamp-2 text-[11px] font-medium leading-snug ${
                      isSelected ? "text-emerald-50" : "text-slate-600"
                    }`}
                  >
                    {param.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Selected Parameter Readout Card */}
          <div className="min-w-0 rounded-2xl border border-emerald-900/15 bg-gradient-to-br from-[#ecf8f2] via-[#f4fbf7] to-[#e9f5f4] p-4 shadow-xs sm:p-6 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedParam.code}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold tracking-wide text-emerald-900 uppercase shadow-2xs">
                      <span
                        className={`h-2 w-2 rounded-full ${categoryDotColor[selectedParam.category]}`}
                      />
                      {selectedParam.category}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-900 text-emerald-100">
                      <DropletIcon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-2xl font-extrabold text-emerald-950">
                      {selectedParam.code}
                    </span>
                    <span className="text-sm font-bold text-slate-800">
                      {selectedParam.name}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {selectedParam.purpose}
                  </p>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="rounded-xl border border-emerald-900/12 bg-white/95 px-3.5 py-2.5 shadow-2xs">
                    <p className="text-[10px] font-bold tracking-wider text-emerald-800 uppercase">
                      Plant Application
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-slate-800">
                      {selectedParam.context}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Filterable Core Competencies Grid — Vibrant at rest + animated */}
      <div>
        <BidirectionalReveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Core Technical Competencies
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Sorted by laboratory monitoring, statutory compliance, and site safety.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter core competencies"
            >
              {filters.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative isolate cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "text-white"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-900"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skillFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 z-0 rounded-full bg-emerald-900 shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </BidirectionalReveal>

        <motion.div
          layout
          className="relative mt-5 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, idx) => {
              const style = skillCategoryAccent[skill.category];
              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -10 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.2) }}
                  className="min-w-0"
                >
                  <SpotlightCard
                    className={`group h-full rounded-2xl border border-slate-200/90 border-t-[3px] ${style.borderTop} bg-white p-4 shadow-xs hover:border-emerald-400/80 hover:shadow-lg hover:shadow-emerald-950/8 sm:p-5`}
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <span
                        className={`inline-flex rounded-lg px-2.5 py-1 text-[11px] font-bold ${style.badgeBg} ${style.badgeText}`}
                      >
                        {skill.category}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${style.iconBg} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <ShieldCheckIcon className="h-4 w-4" />
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-base font-bold text-slate-900">
                      {skill.name}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {skill.detail}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
