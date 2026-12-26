"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  DownloadIcon,
  DropletIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "./Icons";
import { profile } from "@/data/portfolio";

interface HeroSectionProps {
  portraitSrc: string | null;
  cvPath: string;
}

const typedRoles = [
  "Environmental Associate",
  "ZLD Lab In-Charge",
  "Wastewater & MEE Analyst",
  "PCB Compliance Specialist",
];

const credentialStrip = [
  { label: "Kudos Chemie Ltd.", sub: "UPL Group · Derabassi" },
  { label: "PPCB Jalandhar", sub: "Zonal Lab Training" },
  { label: "GNDU Amritsar", sub: "M.Sc. Env. Sciences" },
  { label: "HPU Shimla", sub: "B.Sc. Zoology" },
  { label: "ZLD & MEE Lab", sub: "8+ Effluent Assays" },
];

export function HeroSection({ portraitSrc, cvPath }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(typedRoles[0].length);
  const [deleting, setDeleting] = useState(false);

  const cvFileName = cvPath.split("/").pop() || "Hanish CV.pdf";
  const cvHref = encodeURI(cvPath);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Typing cycler for role subtitle
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const current = typedRoles[roleIndex];
    const delay = !deleting && charCount === current.length ? 1600 : deleting ? 32 : 65;

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1);
        } else {
          setDeleting(false);
          setRoleIndex((i) => (i + 1) % typedRoles.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, roleIndex]);

  // GSAP entrance choreography (including kinetic letter-by-letter name animation)
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-letter", {
        rotateX: -85,
        y: 34,
        scale: 0.86,
        opacity: 0,
        transformPerspective: 900,
        transformOrigin: "50% 80%",
        duration: 0.8,
        stagger: 0.06,
        ease: "back.out(1.5)",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-name-echo", {
        x: -16,
        opacity: 0,
        duration: 0.9,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-name-line", {
        scaleX: 0,
        duration: 0.75,
        delay: 0.3,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".hero-portrait-enter", {
        scale: 1.06,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const displayedRole = typedRoles[roleIndex].slice(0, charCount) || "\u00a0";
  const nameLetters = Array.from(profile.name);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-emerald-950/10 bg-gradient-to-br from-[#e8f5ed] via-[#f3faf6] to-[#e4f2ea]"
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="grid min-w-0 lg:min-h-[530px] lg:grid-cols-12">
          {/* Right / Top Portrait Stage — frameless dark backdrop */}
          <div className="hero-portrait-enter hero-diagonal-panel relative order-1 flex min-h-[235px] items-end justify-center overflow-hidden bg-[#0a1c17] sm:min-h-[300px] lg:order-2 lg:col-span-6 lg:min-h-[530px]">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_35%,rgba(16,185,129,0.22),transparent_65%)]"
              aria-hidden="true"
            />

            {portraitSrc ? (
              <div className="relative h-[245px] w-full max-w-[320px] sm:h-[310px] sm:max-w-[390px] lg:h-[510px] lg:max-w-[510px]">
                <Image
                  src={portraitSrc}
                  alt={`Portrait of ${profile.name} — ${profile.role}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 390px, 510px"
                  className="object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1c17] via-transparent to-[#0a1c17]/35"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#0a1c17] to-transparent"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#0a1c17] to-transparent"
                  aria-hidden="true"
                />
              </div>
            ) : (
              <div className="flex h-[240px] w-full items-center justify-center text-emerald-200 lg:h-[510px]">
                <span className="font-display text-7xl font-extrabold opacity-80">
                  {profile.name[0]}
                </span>
              </div>
            )}

            <div className="animate-float-slow pointer-events-none absolute top-5 right-4 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-100 backdrop-blur-md sm:top-8 sm:right-8">
              <DropletIcon className="h-3.5 w-3.5 text-emerald-300" />
              <span>ZLD Lab In-Charge</span>
            </div>

            <div className="pointer-events-none absolute bottom-4 left-4 hidden items-center gap-2 rounded-2xl border border-white/15 bg-emerald-950/75 px-3 py-1.5 text-xs font-medium text-emerald-100 backdrop-blur-md sm:flex lg:bottom-8 lg:left-16">
              <ShieldCheckIcon className="h-3.5 w-3.5 text-teal-300" />
              <span>PCB Compliance &amp; Audits</span>
            </div>
          </div>

          {/* Left Hero Copy Column */}
          <div className="order-2 flex min-w-0 flex-col justify-center px-4 py-6 sm:px-8 sm:py-10 lg:order-1 lg:col-span-6 lg:py-12 lg:pl-12 lg:pr-6">
            <p className="hero-stagger text-sm font-semibold tracking-wide text-emerald-800 sm:text-base">
              Hi, I am
            </p>

            {/* 3D Layered Perspective Flip + Wave Hover + Aurora Sweep Name */}
            <div className="relative mt-1 inline-block">
              <span
                aria-hidden="true"
                className="hero-name-echo name-outline-echo pointer-events-none absolute top-1 left-1 hidden font-display text-5xl font-extrabold tracking-widest uppercase select-none sm:block sm:text-6xl lg:text-[4.5rem]"
              >
                {profile.name}
              </span>

              <h1
                aria-label={profile.name}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative z-10 flex flex-wrap items-baseline pb-1 font-display text-5xl font-extrabold tracking-widest uppercase sm:text-6xl lg:text-[4.5rem]"
              >
                {nameLetters.map((char, idx) => {
                  const distance =
                    hoveredIdx === null ? null : Math.abs(hoveredIdx - idx);
                  const liftY = distance === 0 ? -9 : distance === 1 ? -4 : 0;
                  const popScale = distance === 0 ? 1.12 : distance === 1 ? 1.04 : 1;

                  return (
                    <motion.span
                      key={`${char}-${idx}`}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      animate={{
                        y: liftY,
                        scale: popScale,
                      }}
                      transition={{ type: "spring", stiffness: 420, damping: 20 }}
                      style={{
                        animationDelay: `${-idx * 0.4}s`,
                        filter:
                          distance === 0
                            ? "drop-shadow(0 10px 18px rgba(16,185,129,0.28))"
                            : "none",
                      }}
                      className="hero-letter animate-name-shimmer inline-block cursor-pointer select-none"
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </h1>

              <div className="relative mt-1.5 h-[3px] w-28 overflow-hidden rounded-full bg-emerald-950/12 sm:w-36">
                <div
                  aria-hidden="true"
                  className="hero-name-line h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-800 via-teal-500 to-emerald-400"
                />
                <span
                  aria-hidden="true"
                  className="animate-scan-dot absolute top-0 left-0 h-full w-6 rounded-full bg-white/80 blur-[1px]"
                />
              </div>
            </div>

            <p className="hero-stagger mt-1.5 font-display text-lg font-bold text-emerald-800 sm:text-xl lg:text-2xl">
              <span>{displayedRole}</span>
              <span className="animate-caret ml-0.5 text-emerald-600" aria-hidden="true">
                |
              </span>
            </p>

            <p className="hero-stagger mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              {profile.summary}
            </p>

            <div className="hero-stagger mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#process"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-md sm:px-6 sm:py-3"
              >
                Explore ZLD Flow
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href={cvHref}
                download={cvFileName}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-950/15 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-700 hover:text-emerald-900 sm:py-3"
              >
                <DownloadIcon className="h-4 w-4 text-emerald-800" />
                Download CV
              </a>
            </div>

            <div className="hero-stagger mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={profile.emailHref}
                aria-label={`Email ${profile.email}`}
                title={profile.email}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-300/80 bg-white/90 text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-700 hover:bg-emerald-900 hover:text-white"
              >
                <MailIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.phoneHref}
                aria-label={`Call ${profile.phone}`}
                title={profile.phone}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-300/80 bg-white/90 text-slate-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-700 hover:bg-emerald-900 hover:text-white"
              >
                <PhoneIcon className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-700 hover:text-emerald-900"
              >
                <MapPinIcon className="h-3.5 w-3.5 text-emerald-700" />
                <span>{profile.workLocation}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Credential Strip */}
      <div className="border-t border-emerald-950/10 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 py-3.5 sm:grid-cols-3 sm:px-6 lg:grid-cols-5 lg:px-8">
          {credentialStrip.map((item) => (
            <div key={item.label} className="min-w-0 border-l-2 border-emerald-600/40 pl-3">
              <p className="truncate font-display text-xs font-bold text-slate-900 sm:text-sm">
                {item.label}
              </p>
              <p className="truncate text-[11px] text-slate-500">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
