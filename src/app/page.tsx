import fs from "node:fs";
import path from "node:path";
import React from "react";
import { ContactSection } from "@/components/ContactSection";
import {
  ArrowRightIcon,
  AwardIcon,
  BriefcaseIcon,
  DownloadIcon,
  DropletIcon,
  FlaskIcon,
  GraduationCapIcon,
  LeafIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { LabParametersShowcase } from "@/components/LabParametersShowcase";
import { Navbar } from "@/components/Navbar";
import { OwnerPortrait } from "@/components/OwnerPortrait";
import { Reveal } from "@/components/Reveal";
import {
  academicProject,
  additionalActivities,
  education,
  experiences,
  languages,
  profile,
  workshops,
} from "@/data/portfolio";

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
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-emerald-950/8 bg-gradient-to-b from-[#f6f8f6] via-[#f1f6f3] to-[#f6f8f6] pt-10 pb-16 sm:pt-14 sm:pb-24">
          {/* Subtle atmospheric background orbs */}
          <div
            className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-emerald-200/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-teal-200/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Hero Text Column */}
              <div className="animate-fade-in-up lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-emerald-900 shadow-xs backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span>
                    {profile.role} · {profile.currentDesignation}
                  </span>
                </div>

                <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                  {profile.name} —{" "}
                  <span className="bg-gradient-to-r from-emerald-900 via-emerald-700 to-teal-700 bg-clip-text text-transparent">
                    Environmental Sciences &amp; ZLD Specialist
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  {profile.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-md"
                  >
                    Explore Experience
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={profile.cvPath}
                    download="Hanish-CV.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-950/15 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-800/30 hover:text-emerald-900"
                  >
                    <DownloadIcon className="h-4 w-4 text-emerald-800" />
                    Download CV
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:text-emerald-700"
                  >
                    Get in Touch
                  </a>
                </div>

                {/* Key Metrics Strip */}
                <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {profile.heroStats.map((stat) => (
                    <div
                      key={stat.value}
                      className="rounded-2xl border border-emerald-950/10 bg-white/85 p-3.5 shadow-xs backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <p className="font-mono text-base font-bold text-emerald-900 sm:text-lg">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-slate-600">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Portrait Column */}
              <div className="lg:col-span-5">
                <OwnerPortrait portraitSrc={portraitSrc} />
              </div>
            </div>
          </div>
        </section>

        {/* About & Focus Section */}
        <section id="about" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid gap-8 rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                    <LeafIcon className="h-3.5 w-3.5" />
                    Profile Overview
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Bridging Environmental Science with Industrial Zero Liquid Discharge
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Holding an M.Sc. in Environmental Sciences from Guru Nanak Dev University
                    and a B.Sc. in Zoology from Himachal Pradesh University, I apply
                    rigorous analytical chemistry and regulatory discipline to chemical
                    manufacturing operations.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    From zonal laboratory training with the Punjab Pollution Control Board
                    (PPCB) to leading ZLD laboratory monitoring at Kudos Chemie Ltd. (UPL
                    Group), my focus is keeping effluent recovery reliable, statutory PCB
                    records audit-ready, and plant operations safe.
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-100 bg-[#f8faf9] p-5 sm:p-6 lg:col-span-5">
                  <div className="space-y-3.5 text-sm">
                    <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-3">
                      <span className="text-slate-500">Current Role</span>
                      <span className="text-right font-semibold text-slate-900">
                        {profile.role} ({profile.currentDesignation})
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-3">
                      <span className="text-slate-500">Organization</span>
                      <span className="text-right font-semibold text-slate-900">
                        {profile.currentOrg}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-3">
                      <span className="text-slate-500">Work Site</span>
                      <span className="text-right font-semibold text-slate-900">
                        {profile.workLocation}
                      </span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-slate-500">Hometown</span>
                      <span className="inline-flex items-center gap-1 text-right font-semibold text-slate-900">
                        <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                        Nurpur, Kangra (H.P.)
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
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
            </Reveal>
          </div>
        </section>

        {/* Experience & Training Timeline */}
        <section
          id="experience"
          className="scroll-mt-20 border-y border-emerald-950/8 bg-white/70 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <BriefcaseIcon className="h-3.5 w-3.5" />
                  Career Timeline
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Industrial Experience &amp; Regulatory Training
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Hands-on leadership across Zero Liquid Discharge laboratories, effluent
                  sampling, environmental &amp; water audits, and PCB compliance.
                </p>
              </div>
            </Reveal>

            <div className="relative mt-12 space-y-8 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-emerald-900/15 sm:before:left-6">
              {experiences.map((exp, index) => (
                <Reveal key={exp.id} delayMs={index * 90}>
                  <div className="relative pl-11 sm:pl-16">
                    {/* Timeline Node */}
                    <span
                      className={`absolute top-6 left-2 flex h-4.5 w-4.5 items-center justify-center rounded-full border-2 sm:left-4 ${
                        index === 0
                          ? "border-emerald-900 bg-emerald-600 ring-4 ring-emerald-100"
                          : "border-emerald-700 bg-white"
                      }`}
                      aria-hidden="true"
                    />

                    <article className="rounded-3xl border border-slate-200/85 bg-white p-6 shadow-xs transition-all duration-300 hover:border-emerald-300 hover:shadow-md sm:p-8">
                      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-emerald-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                              {exp.badge}
                            </span>
                            <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                              {exp.type}
                            </span>
                          </div>
                          <h3 className="mt-2.5 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                            {exp.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-semibold text-emerald-800">
                            {exp.organization}{" "}
                            <span className="font-normal text-slate-500">
                              · {exp.location}
                            </span>
                          </p>
                        </div>

                        <span className="inline-flex shrink-0 items-center self-start rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700">
                          {exp.period}
                        </span>
                      </div>

                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
                        {exp.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Lab Parameters & Core Skills */}
        <section id="lab-skills" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">
                  <DropletIcon className="h-3.5 w-3.5" />
                  Technical Expertise
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Laboratory Analysis &amp; Core Competencies
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Precision effluent diagnostics, statutory PCB reporting, and industrial site
                  safety systems.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <LabParametersShowcase />
            </Reveal>
          </div>
        </section>

        {/* Academic Project, Education & Workshops */}
        <section
          id="education"
          className="scroll-mt-20 border-y border-emerald-950/8 bg-white/75 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <GraduationCapIcon className="h-3.5 w-3.5" />
                  Academic Foundation
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Research, Education &amp; Seminars
                </h2>
              </div>
            </Reveal>

            {/* Featured Academic Project */}
            <Reveal delayMs={60}>
              <div className="mt-10 overflow-hidden rounded-3xl border border-emerald-900/12 bg-gradient-to-br from-[#0f2922] via-[#13352c] to-[#11423b] p-6 text-white shadow-lg sm:p-10">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                      <FlaskIcon className="h-3.5 w-3.5" />
                      Academic Research Project
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {academicProject.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-emerald-200">
                      Field Study · {academicProject.location}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                      {academicProject.summary}
                    </p>

                    <ul className="mt-5 space-y-2">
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

                  <div className="grid grid-cols-2 gap-3 lg:col-span-4">
                    {academicProject.metrics.map((metric) => (
                      <div
                        key={metric}
                        className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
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
              </div>
            </Reveal>

            {/* Education Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {education.map((edu, index) => (
                <Reveal key={edu.degree} delayMs={index * 70}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-300">
                    <div>
                      <span className="font-mono text-xs font-semibold text-emerald-800">
                        {edu.period}
                      </span>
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
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Workshops & Activities */}
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <Reveal delayMs={60}>
                <div className="h-full rounded-3xl border border-slate-200/85 bg-white p-6 shadow-xs sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                      <AwardIcon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Workshops &amp; Seminars
                    </h3>
                  </div>

                  <div className="mt-5 space-y-4">
                    {workshops.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold tracking-wide text-teal-800 uppercase">
                            {item.type}
                          </span>
                          <span className="font-mono text-xs text-slate-500">
                            {item.year}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold leading-snug text-slate-900">
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delayMs={120}>
                <div className="h-full rounded-3xl border border-slate-200/85 bg-white p-6 shadow-xs sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                      <ShieldCheckIcon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Leadership, Camps &amp; Activities
                    </h3>
                  </div>

                  <ul className="mt-5 space-y-3">
                    {additionalActivities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3 text-sm leading-relaxed text-slate-700"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="mb-10 max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  Contact
                </div>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Let&apos;s Connect
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base">
                  Open to discussions around Environmental Management, Zero Liquid Discharge
                  (ZLD) operations, environmental audits, and regulatory compliance.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={70}>
              <ContactSection />
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-950/10 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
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
