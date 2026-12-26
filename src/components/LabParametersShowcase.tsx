"use client";

import React, { useState } from "react";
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

export function LabParametersShowcase() {
  const [selectedParam, setSelectedParam] = useState<LabParameter>(labParameters[0]);
  const [activeFilter, setActiveFilter] = useState<SkillFilter>("All");

  const visibleSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Interactive Wastewater Lab Parameters Matrix */}
      <BidirectionalReveal>
        <div className="overflow-hidden rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-7">
          <div className="flex flex-col justify-between gap-2.5 border-b border-slate-100 pb-4 md:flex-row md:items-end">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
                <FlaskIcon className="h-3.5 w-3.5" />
                ZLD Analytical Bench
              </div>
              <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Daily Wastewater &amp; Effluent Parameters
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                Click any parameter to inspect its role across ZLD, Multiple Effect Evaporator
                (MEE), and biological treatment stages.
              </p>
            </div>
            <span className="font-mono text-[11px] font-medium text-slate-500 sm:text-xs">
              Spectrophotometer &amp; Wet Lab Protocols
            </span>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-12 lg:gap-5">
            {/* Parameter Selector Pills */}
            <div className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5 lg:col-span-7">
              {labParameters.map((param) => {
                const isSelected = param.code === selectedParam.code;
                return (
                  <motion.button
                    key={param.code}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedParam(param)}
                    className={`relative isolate flex min-w-0 cursor-pointer flex-col items-start overflow-hidden rounded-2xl border p-3 text-left transition-colors sm:p-3.5 ${
                      isSelected
                        ? "border-emerald-900 text-white shadow-md shadow-emerald-900/15"
                        : "border-slate-200 bg-slate-50/80 text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/70"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeLabParamBg"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 z-0 bg-emerald-900"
                      />
                    )}
                    <span
                      className={`relative z-10 font-mono text-sm font-bold tracking-tight sm:text-base ${
                        isSelected ? "text-emerald-200" : "text-emerald-900"
                      }`}
                    >
                      {param.code}
                    </span>
                    <span
                      className={`relative z-10 mt-1 line-clamp-2 text-[11px] leading-snug ${
                        isSelected ? "text-emerald-50" : "text-slate-600"
                      }`}
                    >
                      {param.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Selected Parameter Detail Card */}
            <div className="min-w-0 rounded-2xl border border-emerald-900/10 bg-gradient-to-br from-[#f3faf6] to-[#ebf5f5] p-4 sm:p-5 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedParam.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold tracking-wide text-emerald-800 uppercase shadow-xs">
                        {selectedParam.category}
                      </span>
                      <DropletIcon className="h-4 w-4 shrink-0 text-teal-700" />
                    </div>
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-mono text-2xl font-bold text-emerald-950">
                        {selectedParam.code}
                      </span>
                      <span className="text-sm font-semibold text-slate-700">
                        {selectedParam.name}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {selectedParam.purpose}
                    </p>
                  </div>

                  <div className="mt-4 rounded-xl border border-emerald-900/10 bg-white/90 px-3.5 py-2.5">
                    <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                      Plant Application
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-800">
                      {selectedParam.context}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </BidirectionalReveal>

      {/* Filterable Core Competencies Grid */}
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
          className="relative mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="min-w-0"
              >
                <SpotlightCard className="group h-full rounded-2xl border border-slate-200/85 bg-white p-4 shadow-xs hover:border-emerald-400/70 hover:shadow-md hover:shadow-emerald-950/6 sm:p-5">
                  <div className="flex items-start justify-between gap-2.5">
                    <span className="inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                      {skill.category}
                    </span>
                    <ShieldCheckIcon className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-emerald-700" />
                  </div>
                  <h4 className="mt-2.5 font-display text-base font-bold text-slate-900">
                    {skill.name}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {skill.detail}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
