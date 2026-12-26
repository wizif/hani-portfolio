"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AwardIcon, FlaskIcon, GraduationCapIcon, ShieldCheckIcon } from "./Icons";
import { SpotlightCard } from "./MotionPrimitives";
import {
  academicProject,
  additionalActivities,
  education,
  workshops,
} from "@/data/portfolio";

type AcademicTab = "education" | "research" | "leadership";

const tabs: { id: AcademicTab; label: string }[] = [
  { id: "education", label: "Degrees & Education" },
  { id: "research", label: "Soil Research Project" },
  { id: "leadership", label: "Seminars & Activities" },
];

export function AcademicTabsSection() {
  const [activeTab, setActiveTab] = useState<AcademicTab>("education");

  return (
    <div className="space-y-5">
      {/* Tab Controls — clean active vs. inactive contrast */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Academic background sections"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative isolate cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isActive
                  ? "text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-900"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="academicTabPill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 z-0 rounded-full bg-emerald-900 shadow-xs"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Tab Panels */}
      <AnimatePresence mode="wait">
        {activeTab === "education" && (
          <motion.div
            key="education"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
          >
            {education.map((edu) => (
              <SpotlightCard
                key={edu.degree}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-4 shadow-xs hover:border-emerald-400/70 hover:shadow-md sm:p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-emerald-800">
                      {edu.period}
                    </span>
                    <GraduationCapIcon className="h-4 w-4 shrink-0 text-emerald-700/70" />
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {edu.institution}
                  </p>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <span className="inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-900">
                    {edu.score}
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </motion.div>
        )}

        {activeTab === "research" && (
          <motion.div
            key="research"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl border border-emerald-900/12 bg-gradient-to-br from-[#0f2922] via-[#13352c] to-[#11423b] p-5 text-white shadow-lg sm:rounded-3xl sm:p-7"
          >
            <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                  <FlaskIcon className="h-3.5 w-3.5" />
                  Academic Research Project
                </div>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight sm:text-3xl">
                  {academicProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-emerald-200">
                  Field Study · {academicProject.location}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                  {academicProject.summary}
                </p>

                <ul className="mt-3.5 space-y-2">
                  {academicProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-emerald-50/90"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-3 lg:col-span-4">
                {academicProject.metrics.map((metric) => (
                  <div
                    key={metric}
                    className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm sm:p-4"
                  >
                    <p className="text-[11px] font-semibold tracking-wide text-emerald-200 uppercase">
                      Assayed
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-white">
                      {metric}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "leadership" && (
          <motion.div
            key="leadership"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="grid gap-4 lg:grid-cols-2"
          >
            <div className="min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:rounded-3xl sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                  <AwardIcon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                  Workshops &amp; Seminars
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {workshops.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-wide text-teal-800 uppercase">
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-slate-500">
                        {item.year}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold leading-snug text-slate-900">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:rounded-3xl sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                  <ShieldCheckIcon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                  Leadership, Camps &amp; Activities
                </h3>
              </div>

              <ul className="mt-4 space-y-2.5">
                {additionalActivities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
