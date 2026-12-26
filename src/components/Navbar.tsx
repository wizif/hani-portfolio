"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CloseIcon, DownloadIcon, LeafIcon, MenuIcon } from "./Icons";
import { ScrollProgressBar } from "./MotionPrimitives";
import { profile } from "@/data/portfolio";

interface NavbarProps {
  cvPath?: string;
}

const navLinks = [
  { id: "about", href: "#about", label: "About" },
  { id: "process", href: "#process", label: "ZLD Flow" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "lab-skills", href: "#lab-skills", label: "Lab & Skills" },
  { id: "education", href: "#education", label: "Academics" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export function Navbar({ cvPath = profile.cvPath }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("about");

  const cvFileName = cvPath.split("/").pop() || "Hanish CV.pdf";
  const cvHref = encodeURI(cvPath);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: 0 }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-emerald-950/10 bg-white/92 backdrop-blur-md shadow-xs"
          : "border-b border-emerald-950/5 bg-white/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex min-w-0 cursor-pointer items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-emerald-100 shadow-xs transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 sm:h-9 sm:w-9">
            <LeafIcon className="h-4 w-4" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-display text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              {profile.name}
            </span>
            <span className="truncate text-[10px] font-medium tracking-wide text-emerald-800 uppercase sm:text-[11px]">
              Environmental Sciences
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative isolate cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full bg-emerald-900 shadow-xs"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={cvHref}
            download={cvFileName}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-emerald-900 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-md lg:inline-flex"
          >
            <DownloadIcon className="h-4 w-4" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
          >
            {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile / Tablet Drawer */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-emerald-950/10 bg-white/98 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-emerald-900 font-semibold text-white"
                        : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-900"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    )}
                  </a>
                );
              })}
              <a
                href={cvHref}
                download={cvFileName}
                onClick={() => setMenuOpen(false)}
                className="mt-1.5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800"
              >
                <DownloadIcon className="h-4 w-4" />
                Download CV (PDF)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgressBar />
    </header>
  );
}
