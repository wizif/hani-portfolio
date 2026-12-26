import fs from "node:fs";
import path from "node:path";
import React from "react";
import { AcademicTabsSection } from "@/components/AcademicTabsSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import {
  ArrowRightIcon,
  BriefcaseIcon,
  DownloadIcon,
  DropletIcon,
  GraduationCapIcon,
  LeafIcon,
  MapPinIcon,
} from "@/components/Icons";
import { LabParametersShowcase } from "@/components/LabParametersShowcase";
import { BidirectionalReveal } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { OwnerPortrait } from "@/components/OwnerPortrait";
import { languages, profile } from "@/data/portfolio";

function resolvePortraitSrc(): string | null {
  const imagesDir = path.join(process.cwd(), "public", "images");
  if (!fs.existsSync(imagesDir)) return null;

  const preferred = [
    "hanish.jpg",
    "hanish.jpeg",
    "hanish.png",
    "hanish.webp",
    "profile.jpg",
    "profile.jpeg",
    "profile.png",
    "profile.webp",
    "portrait.jpg",
    "portrait.jpeg",
    "portrait.png",
    "portrait.webp",
  ];

  for (const filename of preferred) {
    if (fs.existsSync(path.join(imagesDir, filename))) {
      return `/images/${filename}`;
    }
  }

  const fallback = fs
    .readdirSync(imagesDir)
    .find((file) => /\.(jpe?g|png|webp|avif)$/i.test(file));

  return fallback ? `/images/${fallback}` : null;
}

export default function Home() {
  const portraitSrc = resolvePortraitSrc();

  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section — Top-first compact portrait card on mobile */}
        <section className="relative overflow-hidden border-b border-emerald-950/8 bg-gradient-to-b from-[#f6f8f6] via-[#f1f6f3] to-[#f6f8f6] pt-4 pb-10 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-18">
          <div
            className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-emerald-200/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-teal-200/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Portrait Column — First on mobile, Right on desktop */}
              <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
                <OwnerPortrait portraitSrc={portraitSrc} />
              </div>

              {/* Hero Copy Column */}
              <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
                <div className="hidden items-center gap-2 rounded-full border border-emerald-900/15 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-xs backdrop-blur-sm sm:inline-flex">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span>
                    {profile.role} · {profile.currentDesignation}
                  </span>
                </div>

                <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:mt-4 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
                  {profile.name} —{" "}
                  <span className="bg-gradient-to-r from-emerald-900 via-emerald-700 to-teal-700 bg-clip-text text-transparent">
                    Environmental Sciences &amp; ZLD Specialist
                  </span>
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base lg:text-lg">
                  {profile.summary}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3.5">
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-md sm:px-6 sm:py-3"
                  >
                    Explore Experience
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.cvPath}
                    download="Hanish-CV.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-950/15 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-800/30 hover:text-emerald-900 sm:px-5 sm:py-3"
                  >
                    <DownloadIcon className="h-4 w-4 text-emerald-800" />
                    Download CV
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:text-emerald-700"
                  >
                    Contact
                  </a>
                </div>

                {/* Key Metrics Strip */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-4 sm:gap-3">
                  {profile.heroStats.map((stat) => (
                    <div
                      key={stat.value}
                      className="min-w-0 rounded-2xl border border-emerald-950/10 bg-white/90 p-3 shadow-xs backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 sm:p-3.5"
                    >
                      <p className="font-mono text-sm font-bold text-emerald-900 sm:text-base lg:text-lg">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About & Quick Snapshot */}
        <section id="about" className="scroll-mt-16 py-10 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="grid gap-6 rounded-2xl border border-emerald-950/10 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-8 lg:grid-cols-12 lg:gap-8">
                <div className="min-w-0 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                    <LeafIcon className="h-3.5 w-3.5" />
                    Recruiter Snapshot
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Bridging Environmental Science with Industrial Zero Liquid Discharge
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Holding an M.Sc. in Environmental Sciences from Guru Nanak Dev University
                    and a B.Sc. in Zoology from Himachal Pradesh University, I apply
                    rigorous analytical chemistry and regulatory discipline to chemical
                    manufacturing operations.
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    From zonal laboratory training with the Punjab Pollution Control Board
                    (PPCB) to leading ZLD laboratory monitoring at Kudos Chemie Ltd. (UPL
                    Group), my focus is keeping effluent recovery reliable, statutory PCB
                    records audit-ready, and plant operations safe.
                  </p>
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-slate-100 bg-[#f8faf9] p-4 sm:p-5 lg:col-span-5">
                  <div className="space-y-3 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/70 pb-2.5">
                      <span className="text-slate-500">Current Role</span>
                      <span className="text-right font-semibold text-slate-900">
                        {profile.role} ({profile.currentDesignation})
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/70 pb-2.5">
                      <span className="text-slate-500">Organization</span>
                      <span className="text-right font-semibold text-slate-900">
                        {profile.currentOrg}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/70 pb-2.5">
                      <span className="text-slate-500">Work Site</span>
                      <span className="text-right font-semibold text-slate-900">
                        {profile.workLocation}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-slate-500">Hometown</span>
                      <span className="inline-flex items-center gap-1 text-right font-semibold text-slate-900">
                        <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                        Nurpur, Kangra (H.P.)
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                      Languages
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {languages.map((lang) => (
                        <span
                          key={lang.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-900/12 bg-white px-3 py-1 text-xs font-medium text-slate-800"
                        >
                          <span className="font-semibold text-emerald-900">{lang.name}</span>
                          <span className="text-slate-400">·</span>
                          <span className="text-slate-600">{lang.level}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </BidirectionalReveal>
          </div>
        </section>

        {/* Experience & Regulatory Training */}
        <section
          id="experience"
          className="scroll-mt-16 border-y border-emerald-950/8 bg-white/75 py-10 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="mb-6 max-w-2xl sm:mb-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <BriefcaseIcon className="h-3.5 w-3.5" />
                  Career Timeline
                </div>
                <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Industrial Experience &amp; Regulatory Training
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                  Filter by industrial leadership or Pollution Control Board laboratory training.
                </p>
              </div>
            </BidirectionalReveal>

            <ExperienceSection />
          </div>
        </section>

        {/* Lab Parameters & Core Skills */}
        <section id="lab-skills" className="scroll-mt-16 py-10 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="mb-6 max-w-2xl sm:mb-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">
                  <DropletIcon className="h-3.5 w-3.5" />
                  Technical Expertise
                </div>
                <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Laboratory Analysis &amp; Core Competencies
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                  Precision effluent diagnostics, statutory PCB reporting, and industrial site
                  safety systems.
                </p>
              </div>
            </BidirectionalReveal>

            <LabParametersShowcase />
          </div>
        </section>

        {/* Tabbed Academic Research, Education & Seminars */}
        <section
          id="education"
          className="scroll-mt-16 border-y border-emerald-950/8 bg-white/75 py-10 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="mb-6 max-w-2xl sm:mb-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <GraduationCapIcon className="h-3.5 w-3.5" />
                  Academic &amp; Leadership
                </div>
                <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Qualifications, Research &amp; Seminars
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                  Switch tabs to quickly review degrees, soil research findings, and workshops.
                </p>
              </div>
            </BidirectionalReveal>

            <BidirectionalReveal delay={0.05}>
              <AcademicTabsSection />
            </BidirectionalReveal>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-16 py-10 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="mb-6 max-w-2xl sm:mb-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  Contact
                </div>
                <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Let&apos;s Connect
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                  Open to discussions around Environmental Management, Zero Liquid Discharge
                  (ZLD) operations, environmental audits, and regulatory compliance.
                </p>
              </div>
            </BidirectionalReveal>

            <BidirectionalReveal delay={0.05}>
              <ContactSection />
            </BidirectionalReveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-950/10 bg-white py-6 sm:py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-900 text-emerald-100">
              <LeafIcon className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-slate-900">
                {profile.name} · {profile.role}
              </p>
              <p className="text-xs text-slate-500">
                {profile.currentDesignation} · {profile.workLocation}
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            © 2026 {profile.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
