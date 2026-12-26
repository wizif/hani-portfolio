"use client";

import React, { useState } from "react";
import { DropletIcon, FlaskIcon, ShieldCheckIcon } from "./Icons";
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
    <div className="space-y-12">
      {/* Interactive Wastewater Lab Parameters Matrix */}
      <div className="overflow-hidden rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">
              <FlaskIcon className="h-3.5 w-3.5" />
              ZLD Analytical Bench
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900">
              Daily Wastewater &amp; Effluent Parameters
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              Select any parameter below to inspect its analytical role across Zero Liquid
              Discharge (ZLD), Multiple Effect Evaporator (MEE), and biological treatment stages.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-slate-500">
            Spectrophotometer &amp; Wet Lab Protocols
          </span>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Parameter Selector Pills */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:col-span-7">
            {labParameters.map((param) => {
              const isSelected = param.code === selectedParam.code;
              return (
                <button
                  key={param.code}
                  type="button"
                  onClick={() => setSelectedParam(param)}
                  className={`group flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-emerald-800 bg-emerald-900 text-white shadow-md shadow-emerald-900/15 -translate-y-0.5"
                      : "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/60"
                  }`}
                >
                  <span
                    className={`font-mono text-base font-bold tracking-tight ${
                      isSelected ? "text-emerald-200" : "text-emerald-900"
                    }`}
                  >
                    {param.code}
                  </span>
                  <span
                    className={`mt-1 line-clamp-2 text-[11px] leading-snug ${
                      isSelected ? "text-emerald-50/90" : "text-slate-600"
                    }`}
                  >
                    {param.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Parameter Detail Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-900/10 bg-gradient-to-br from-[#f4faf7] to-[#eef6f6] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold tracking-wide text-emerald-800 uppercase shadow-xs">
                  {selectedParam.category}
                </span>
                <DropletIcon className="h-4 w-4 text-teal-700" />
              </div>
              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="font-mono text-2xl font-bold text-emerald-950">
                  {selectedParam.code}
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  {selectedParam.name}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {selectedParam.purpose}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-900/10 bg-white/80 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                Plant Application
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-800">
                {selectedParam.context}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filterable Core Competencies Grid */}
      <div>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Core Technical Competencies
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Filter capabilities across laboratory monitoring, statutory compliance, and site safety.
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
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? "bg-emerald-900 text-white shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-900"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md hover:shadow-emerald-950/5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                  {skill.category}
                </span>
                <ShieldCheckIcon className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-emerald-700" />
              </div>
              <h4 className="mt-3 font-display text-base font-bold text-slate-900">
                {skill.name}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {skill.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
