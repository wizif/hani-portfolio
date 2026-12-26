"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DropletIcon } from "./Icons";
import { BidirectionalReveal } from "./MotionPrimitives";

interface PlantStage {
  id: string;
  label: string;
  title: string;
  description: string;
  metrics: string;
  liquidColor: string;
}

const stages: PlantStage[] = [
  {
    id: "effluent",
    label: "Effluent",
    title: "Effluent Sampling",
    description:
      "Routine sampling from Multiple Effect Evaporator (MEE) streams and production plants for baseline environmental tracking.",
    metrics: "MEE & Production Streams",
    liquidColor: "bg-amber-400",
  },
  {
    id: "treatment",
    label: "Treatment",
    title: "Biological Treatment Control",
    description:
      "Monitoring activated sludge health and settling efficiency across aeration basins and secondary clarifiers.",
    metrics: "MLSS · MLVSS · SV30",
    liquidColor: "bg-lime-500",
  },
  {
    id: "mee",
    label: "MEE",
    title: "Multiple Effect Evaporator",
    description:
      "Monitoring MEE concentrate and condensate quality to support high-recovery Zero Liquid Discharge plant operations.",
    metrics: "TDS · Condensate Recovery",
    liquidColor: "bg-cyan-400",
  },
  {
    id: "lab",
    label: "ZLD Lab",
    title: "ZLD Laboratory Analysis",
    description:
      "Spectrophotometer and wet-lab testing across daily effluent parameters with disciplined analytical test logs.",
    metrics: "COD · BOD · TSS · TDS · pH",
    liquidColor: "bg-teal-400",
  },
  {
    id: "reports",
    label: "PCB Reports",
    title: "PCB Compliance & Audits",
    description:
      "Compiling monthly Pollution Control Board (PCB) reports, hazardous waste records, and supporting environmental & water audits.",
    metrics: "Statutory PCB & Safety",
    liquidColor: "bg-emerald-400",
  },
];

const marqueeItems = [
  "Zero Liquid Discharge (ZLD)",
  "Wastewater Treatment",
  "MEE Monitoring",
  "COD / BOD / TSS / TDS",
  "MLSS / MLVSS / SV30",
  "Spectrophotometer Analysis",
  "Environmental & Water Audits",
  "PCB Compliance Reporting",
  "Hazardous Waste Management",
  "Work Permit & PPE Safety",
];

export function ZldProcessFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const currentStage = stages[activeIndex];

  return (
    <div className="space-y-6">
      {/* Kinetic Skill Marquee */}
      <div
        className="overflow-hidden rounded-2xl border border-emerald-950/10 bg-[#0b201a] py-2.5 text-emerald-100 shadow-xs"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max items-center whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="mx-4 inline-flex items-center gap-3 font-mono text-xs font-semibold tracking-wide uppercase sm:text-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Control-Room ZLD Plant Flow */}
      <BidirectionalReveal>
        <div className="overflow-hidden rounded-2xl border border-emerald-950/15 bg-[#101c19] p-4 text-white shadow-xl sm:rounded-3xl sm:p-7">
          <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
              <span className="font-mono text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                Interactive ZLD Process Walk
              </span>
            </div>
            <span className="text-xs text-emerald-100/70">
              Click any stage tank to inspect workflow
            </span>
          </div>

          {/* 5 Liquid Tank Stages + Animated Flowing Pipes */}
          <div className="mt-6 flex items-center justify-between gap-1 overflow-x-auto pb-2 sm:gap-2">
            {stages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <React.Fragment key={stage.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    className="group flex min-w-[64px] shrink-0 cursor-pointer flex-col items-center focus:outline-none sm:min-w-[92px]"
                  >
                    <span
                      className={`relative block h-20 w-14 overflow-hidden rounded-xl border-2 transition-all duration-300 sm:h-28 sm:w-20 sm:rounded-2xl ${
                        isSelected
                          ? "-translate-y-1.5 scale-105 border-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.45)]"
                          : "border-slate-500/70 bg-slate-900/60 group-hover:border-emerald-300/70"
                      }`}
                    >
                      <span
                        style={{ animationDelay: `${-idx * 0.9}s` }}
                        className={`animate-liquid-spin absolute top-[44%] -left-[75%] aspect-square w-[250%] rounded-[42%] opacity-85 ${stage.liquidColor}`}
                      />
                      <span className="relative z-10 flex h-full w-full items-start justify-end p-1.5">
                        <span className="rounded bg-black/45 px-1 font-mono text-[10px] font-bold text-white">
                          0{idx + 1}
                        </span>
                      </span>
                    </span>
                    <span
                      className={`mt-2 font-display text-xs font-bold transition-colors sm:text-sm ${
                        isSelected
                          ? "text-emerald-300"
                          : "text-slate-300 group-hover:text-white"
                      }`}
                    >
                      {stage.label}
                    </span>
                  </button>

                  {idx < stages.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="animate-pipe-flow mb-6 h-2 min-w-[14px] flex-1 rounded-full bg-[repeating-linear-gradient(90deg,#2dd4bf_0_10px,#1e293b_10px_20px)]"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Live Readout Screen */}
          <div className="mt-4 rounded-2xl border border-emerald-400/35 bg-[#09120f] p-4 sm:p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <DropletIcon className="h-4 w-4 shrink-0 text-emerald-400" />
                    <h3 className="font-display text-base font-bold text-emerald-300 sm:text-lg">
                      {currentStage.title}
                    </h3>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {currentStage.description}
                  </p>
                </div>

                <span className="inline-flex shrink-0 self-start rounded-xl border border-emerald-400/30 bg-emerald-950/70 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-200 sm:self-center">
                  {currentStage.metrics}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </BidirectionalReveal>
    </div>
  );
}
