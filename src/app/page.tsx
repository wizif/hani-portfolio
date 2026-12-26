import fs from "node:fs";
import path from "node:path";
import React from "react";
import { AcademicTabsSection } from "@/components/AcademicTabsSection";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import {
  BriefcaseIcon,
  DropletIcon,
  GraduationCapIcon,
  LeafIcon,
  MapPinIcon,
} from "@/components/Icons";
import { LabParametersShowcase } from "@/components/LabParametersShowcase";
import { BidirectionalReveal } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { ZldProcessFlow } from "@/components/ZldProcessFlow";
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

function resolveCvPath(): string {
  const publicDir = path.join(process.cwd(), "public");
  if (!fs.existsSync(publicDir)) return profile.cvPath;

  const candidates: { url: string; mtimeMs: number }[] = [];

  for (const entry of fs.readdirSync(publicDir, { withFileTypes: true })) {
    if (entry.isFile() && /\.pdf$/i.test(entry.name)) {
      const stat = fs.statSync(path.join(publicDir, entry.name));
      candidates.push({ url: `/${entry.name}`, mtimeMs: stat.mtimeMs });
    } else if (entry.isDirectory() && /^(cv|resume|docs)$/i.test(entry.name)) {
      const subDir = path.join(publicDir, entry.name);
      for (const sub of fs.readdirSync(subDir, { withFileTypes: true })) {
        if (sub.isFile() && /\.pdf$/i.test(sub.name)) {
          const stat = fs.statSync(path.join(subDir, sub.name));
          candidates.push({
            url: `/${entry.name}/${sub.name}`,
            mtimeMs: stat.mtimeMs,
          });
        }
      }
    }
  }

  if (candidates.length === 0) return profile.cvPath;
  candidates.sort((a, b) => b.mtimeMs - a.mtimeMs);
  return candidates[0].url;
}

export default function Home() {
  const portraitSrc = resolvePortraitSrc();
  const cvPath = resolveCvPath();

  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar cvPath={cvPath} />

      <main className="flex-1">
        {/* Redesigned Editorial Split Hero */}
        <HeroSection portraitSrc={portraitSrc} cvPath={cvPath} />

        {/* About & Quick Recruiter Snapshot */}
        <section id="about" className="scroll-mt-16 py-8 sm:py-12 lg:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="grid gap-5 rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-7 lg:grid-cols-12 lg:gap-8">
                <div className="min-w-0 lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                    <LeafIcon className="h-3.5 w-3.5" />
                    Recruiter Snapshot
                  </div>
                  <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Bridging Environmental Science with Industrial Zero Liquid Discharge
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Holding an M.Sc. in Environmental Sciences from Guru Nanak Dev University
                    and a B.Sc. in Zoology from Himachal Pradesh University, I apply
                    rigorous analytical chemistry and regulatory discipline to chemical
                    manufacturing operations.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    From zonal laboratory training with the Punjab Pollution Control Board
                    (PPCB) to leading ZLD laboratory monitoring at Kudos Chemie Ltd. (UPL
                    Group), my focus is keeping effluent recovery reliable, statutory PCB
                    records audit-ready, and plant operations safe.
                  </p>
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-slate-100 bg-[#f6faf7] p-4 sm:p-5 lg:col-span-5">
                  <div className="space-y-2.5 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/70 pb-2">
                      <span className="text-slate-500">Current Role</span>
                      <span className="text-right font-semibold text-slate-900">
                        {profile.role} ({profile.currentDesignation})
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/70 pb-2">
                      <span className="text-slate-500">Organization</span>
                      <span className="text-right font-semibold text-slate-900">
                        {profile.currentOrg}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200/70 pb-2">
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
                    <div className="mt-1.5 flex flex-wrap gap-2">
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

        {/* Interactive Animated ZLD Process Flow + Marquee */}
        <section id="process" className="scroll-mt-16 pb-8 sm:pb-12 lg:pb-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <ZldProcessFlow />
          </div>
        </section>

        {/* Experience & Regulatory Training */}
        <section
          id="experience"
          className="scroll-mt-16 border-y border-emerald-950/8 bg-white/80 py-8 sm:py-12 lg:py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="mb-5 max-w-2xl sm:mb-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <BriefcaseIcon className="h-3.5 w-3.5" />
                  Career Timeline
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                  Industrial Experience &amp; Regulatory Training
                </h2>
                <p className="mt-1 text-sm text-slate-600 sm:text-base">
                  Filter by industrial leadership or Pollution Control Board laboratory training.
                </p>
              </div>
            </BidirectionalReveal>

            <ExperienceSection />
          </div>
        </section>

        {/* Lab Parameters & Core Skills */}
        <section id="lab-skills" className="scroll-mt-16 py-8 sm:py-12 lg:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="mb-5 max-w-2xl sm:mb-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">
                  <DropletIcon className="h-3.5 w-3.5" />
                  Technical Expertise
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                  Laboratory Analysis &amp; Core Competencies
                </h2>
                <p className="mt-1 text-sm text-slate-600 sm:text-base">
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
          className="scroll-mt-16 border-y border-emerald-950/8 bg-white/80 py-8 sm:py-12 lg:py-14"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="mb-5 max-w-2xl sm:mb-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  <GraduationCapIcon className="h-3.5 w-3.5" />
                  Academic &amp; Leadership
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                  Qualifications, Research &amp; Seminars
                </h2>
                <p className="mt-1 text-sm text-slate-600 sm:text-base">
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
        <section id="contact" className="scroll-mt-16 py-8 sm:py-12 lg:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <BidirectionalReveal>
              <div className="mb-5 max-w-2xl sm:mb-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                  Contact
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                  Let&apos;s Connect
                </h2>
                <p className="mt-1 text-sm text-slate-600 sm:text-base">
                  Open to discussions around Environmental Management, Zero Liquid Discharge
                  (ZLD) operations, environmental audits, and regulatory compliance.
                </p>
              </div>
            </BidirectionalReveal>

            <BidirectionalReveal delay={0.05}>
              <ContactSection cvPath={cvPath} />
            </BidirectionalReveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-950/10 bg-white py-6">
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
            © 2026 {profile.name}. Built with Next.js, GSAP &amp; Framer Motion.
          </p>
        </div>
      </footer>
    </div>
  );
}
