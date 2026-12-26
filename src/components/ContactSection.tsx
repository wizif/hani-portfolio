"use client";

import React, { useState } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./Icons";
import { profile } from "@/data/portfolio";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function handleCopy(text: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || "Recruiter / Collaborator"}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Direct Contact Details */}
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                <MailIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  Email
                </p>
                <a
                  href={profile.emailHref}
                  className="mt-0.5 block break-all text-sm font-semibold text-slate-900 hover:text-emerald-800"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(profile.email, "email")}
              aria-label="Copy email address"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              {copiedField === "email" ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-emerald-700" />
                  Copied
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  Phone
                </p>
                <a
                  href={profile.phoneHref}
                  className="mt-0.5 block text-sm font-semibold text-slate-900 hover:text-emerald-800"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(profile.phone, "phone")}
              aria-label="Copy phone number"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              {copiedField === "phone" ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-emerald-700" />
                  Copied
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Location
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                {profile.hometown}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Currently working in {profile.workLocation}
              </p>
            </div>
          </div>
        </div>

        <a
          href={profile.cvPath}
          download="Hanish-CV.pdf"
          className="flex items-center justify-between rounded-2xl bg-emerald-900 p-5 text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-md"
        >
          <div>
            <p className="text-xs font-semibold tracking-wide text-emerald-200 uppercase">
              Resume / CV
            </p>
            <p className="mt-0.5 font-display text-base font-bold">
              Download Full CV (PDF)
            </p>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <DownloadIcon className="h-5 w-5" />
          </span>
        </a>
      </div>

      {/* Right: Direct Email Composer */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
      >
        <h3 className="font-display text-xl font-bold text-slate-900">
          Send a Direct Message
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Interested in connecting regarding Environmental Management, ZLD Operations, or
          Compliance roles? Compose a message below.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. HR / Hiring Manager"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Email or Organization
            </label>
            <input
              id="contact-email"
              type="text"
              required
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
            />
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share role details, project context, or preferred time to connect..."
            className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-md"
          >
            Open in Email Client
            <ArrowRightIcon className="h-4 w-4" />
          </button>

          {submitted && (
            <p className="text-xs font-medium text-emerald-800">
              Email draft opened for {profile.email}.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
