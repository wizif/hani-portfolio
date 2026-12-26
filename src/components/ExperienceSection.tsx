"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { BidirectionalReveal, SpotlightCard } from "./MotionPrimitives";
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
  const lineContainerRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);

  const visibleExperiences: ExperienceItem[] = experiences.filter((item) => {
    if (filter === "All") return true;
    if (filter === "Industry") return item.type !== "Training";
    return item.type === "Training";
  });

  useEffect(() => {
    const container = lineContainerRef.current;
    const line = progressLineRef.current;
    if (!container || !line) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );
    }, lineContainerRef);

    return () => ctx.revert();
  }, [filter]);

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="space-y-5 sm:space-y-7">
      {/* Filter Pills — crisp active vs. inactive contrast */}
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
              className={`relative isolate cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                active
                  ? "text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-900"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="expFilterPill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 z-0 rounded-full bg-emerald-900 shadow-xs"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scroll-Drawn Timeline */}
      <div ref={lineContainerRef} className="relative space-y-4 sm:space-y-6">
        {/* Static track */}
        <div
          className="absolute top-4 bottom-4 left-3 w-[2px] bg-slate-200 sm:left-5"
          aria-hidden="true"
        />
        {/* Animated GSAP Scrubbed Progress Line */}
        <div
          ref={progressLineRef}
          className="absolute top-4 bottom-4 left-3 w-[2px] origin-top bg-gradient-to-b from-emerald-600 via-teal-500 to-emerald-400 sm:left-5"
          aria-hidden="true"
        />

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
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-8 sm:pl-13"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute top-6 left-[5px] z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-[13px] ${
                    index === 0 && filter !== "Training"
                      ? "border-emerald-900 bg-emerald-500 ring-4 ring-emerald-100"
                      : "border-emerald-700 bg-white"
                  }`}
                  aria-hidden="true"
                />

                <BidirectionalReveal delay={index * 0.06}>
                  <SpotlightCard className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs hover:border-emerald-400/70 hover:shadow-lg hover:shadow-emerald-950/6 sm:rounded-3xl sm:p-6">
                    <div className="flex flex-col justify-between gap-2.5 border-b border-slate-100 pb-3.5 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <span className="rounded-full bg-emerald-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            {exp.badge}
                          </span>
                          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                            {exp.type}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900 sm:text-xl">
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

                    <ul className="mt-3.5 grid gap-2 sm:grid-cols-2 sm:gap-x-6">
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
                      <div className="mt-3.5 border-t border-slate-100 pt-2.5">
                        <button
                          type="button"
                          onClick={() => toggleExpand(exp.id)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:text-emerald-950"
                        >
                          {isExpanded
                            ? "Show fewer responsibilities"
                            : `Show all ${exp.highlights.length} responsibilities`}
                        </button>
                      </div>
                    )}
                  </SpotlightCard>
                </BidirectionalReveal>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
