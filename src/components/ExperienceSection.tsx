"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BidirectionalReveal } from "./MotionPrimitives";
import { experiences, type ExperienceItem } from "@/data/portfolio";

type ExpFilter = "All" | "Industry" | "Training";

const expFilters: { id: ExpFilter; label: string }[] = [
  { id: "All", label: "All Roles (3)" },
  { id: "Industry", label: "Kudos Chemie (2)" },
  { id: "Training", label: "PPCB Training (1)" },
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<ExpFilter>("All");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const visibleExperiences: ExperienceItem[] = experiences.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Industry") return item.type !== "Training";
    return item.type === "Training";
  });

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Filter Pills */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter career timeline"
      >
        {expFilters.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.id)}
              className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-900"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="expFilterPill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-emerald-900 shadow-xs"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Timeline */}
      <div className="relative space-y-5 before:absolute before:top-4 before:bottom-4 before:left-3 before:w-px before:bg-emerald-900/15 sm:space-y-7 sm:before:left-5">
        <AnimatePresence mode="popLayout">
          {visibleExperiences.map((exp, index) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            const hasMore = exp.highlights.length > 4;
            const visibleBullets =
              hasMore && !isExpanded ? exp.highlights.slice(0, 4) : exp.highlights;

            return (
              <motion.div
                key={exp.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-8 sm:pl-13"
              >
                {/* Timeline Dot */}
                <span
                  className={`absolute top-6 left-[5px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:left-[13px] ${
                    index === 0 && filter !== "Training"
                      ? "border-emerald-900 bg-emerald-600 ring-4 ring-emerald-100"
                      : "border-emerald-700 bg-white"
                  }`}
                  aria-hidden="true"
                />

                <BidirectionalReveal delay={index * 0.05}>
                  <article className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/85 bg-white p-4 shadow-xs transition-all duration-300 hover:border-emerald-300 hover:shadow-md sm:rounded-3xl sm:p-7">
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="rounded-full bg-emerald-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            {exp.badge}
                          </span>
                          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                            {exp.type}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900 sm:text-2xl">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-emerald-800">
                          {exp.organization}{" "}
                          <span className="font-normal text-slate-500">
                            · {exp.location}
                          </span>
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 items-center self-start rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-medium text-slate-700 sm:text-xs">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
                      {visibleBullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {hasMore && (
                      <div className="mt-4 border-t border-slate-100 pt-3">
                        <button
                          type="button"
                          onClick={() => toggleExpand(exp.id)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:text-emerald-950"
                        >
                          {isExpanded
                            ? "Show fewer responsibilities"
                            : `Show all ${exp.highlights.length} responsibilities`}
                        </button>
                      </div>
                    )}
                  </article>
                </BidirectionalReveal>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
