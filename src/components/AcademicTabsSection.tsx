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

const degreeLevels = [
  { tag: "Postgraduate", accent: "from-emerald-800 to-teal-600" },
  { tag: "Undergraduate", accent: "from-teal-700 to-emerald-500" },
  { tag: "Class XII", accent: "from-emerald-600 to-teal-500" },
  { tag: "Class X", accent: "from-teal-600 to-cyan-500" },
];

export function AcademicTabsSection() {
  const [activeTab, setActiveTab] = useState<AcademicTab>("education");

  return (
    <div className="space-y-5">
      {/* Tab Controls */}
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
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
          >
            {education.map((edu, idx) => {
              const meta = degreeLevels[idx] ?? degreeLevels[0];
              return (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.06 }}
                  className="min-w-0"
                >
                  <SpotlightCard className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-emerald-950/12 bg-white shadow-xs hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-950/8">
                    <div>
                      <div className={`h-1.5 w-full bg-gradient-to-r ${meta.accent}`} />
                      <div className="p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-900">
                            {meta.tag}
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-900/8 text-emerald-800 transition-transform duration-300 group-hover:scale-110">
                            <GraduationCapIcon className="h-4 w-4" />
                          </span>
                        </div>

                        <p className="mt-2.5 font-mono text-xs font-semibold text-teal-800">
                          {edu.period}
                        </p>
                        <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                          {edu.degree}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 bg-[#f6faf7] px-4 py-3 sm:px-5">
                      <span className="inline-flex items-center rounded-full bg-emerald-900 px-3 py-1 font-mono text-xs font-bold text-white shadow-2xs">
                        {edu.score}
                      </span>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {activeTab === "research" && (
          <motion.div
            key="research"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl border border-emerald-900/15 bg-gradient-to-br from-[#ebf7f0] via-white to-[#edf7f6] p-5 text-slate-900 shadow-sm sm:rounded-3xl sm:p-7"
          >
            <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-3 py-1 text-xs font-semibold text-emerald-100">
                  <FlaskIcon className="h-3.5 w-3.5" />
                  Academic Research Project
                </div>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  {academicProject.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-emerald-800">
                  Field Study · {academicProject.location}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {academicProject.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {academicProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-3 lg:col-span-4">
                {academicProject.metrics.map((metric, idx) => (
                  <motion.div
                    key={metric}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.06 }}
                    className="rounded-2xl border border-emerald-900/12 border-t-[3px] border-t-emerald-700 bg-white p-3.5 shadow-xs sm:p-4"
                  >
                    <p className="text-[10px] font-bold tracking-wider text-teal-800 uppercase">
                      Assayed Parameter
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-slate-900">
                      {metric}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "leadership" && (
          <motion.div
            key="leadership"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="grid gap-4 lg:grid-cols-2"
          >
            <div className="min-w-0 rounded-2xl border border-emerald-950/12 border-t-[3px] border-t-teal-600 bg-white p-5 shadow-xs sm:rounded-3xl sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-900">
                  <AwardIcon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                  Workshops &amp; Seminars
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {workshops.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="rounded-2xl border border-emerald-900/10 bg-[#f5faf7] p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-teal-900 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                        {item.type}
                      </span>
                      <span className="font-mono text-xs font-semibold text-emerald-900">
                        {item.year}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-semibold leading-snug text-slate-900">
                      {item.title}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-emerald-950/12 border-t-[3px] border-t-emerald-700 bg-white p-5 shadow-xs sm:rounded-3xl sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-900">
                  <ShieldCheckIcon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                  Leadership, Camps &amp; Activities
                </h3>
              </div>

              <ul className="mt-4 space-y-2.5">
                {additionalActivities.map((activity, idx) => (
                  <motion.li
                    key={activity}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-900/10 bg-[#f6faf7] px-3.5 py-2.5 text-sm leading-relaxed text-slate-800"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                    <span>{activity}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
