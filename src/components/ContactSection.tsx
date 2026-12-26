"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

interface ContactSectionProps {
  cvPath: string;
}

export function ContactSection({ cvPath }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | "draft" | null>(
    null
  );
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deliveryResult, setDeliveryResult] = useState<{
    mode: "delivered" | "compose";
    subject: string;
    body: string;
  } | null>(null);

  const cvFileName = cvPath.split("/").pop() || "Hanish CV.pdf";
  const cvHref = encodeURI(cvPath);
  const cvDisplayName = cvFileName.replace(/\.pdf$/i, "");

  async function handleCopy(text: string, field: "email" | "phone" | "draft") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2400);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg("Please fill out your name, email/organization, and message.");
      return;
    }

    setSending(true);
    const subject = `Portfolio Inquiry from ${trimmedName}`;
    const body = `Name: ${trimmedName}\nEmail / Org: ${trimmedEmail}\n\n${trimmedMessage}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          contact: trimmedEmail,
          message: trimmedMessage,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        mode?: "delivered" | "compose";
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Could not prepare your message. Please try again.");
      } else {
        setDeliveryResult({
          mode: data.mode ?? "compose",
          subject,
          body,
        });
      }
    } catch {
      // Offline / static fallback still exposes Gmail + mailto + copy
      setDeliveryResult({
        mode: "compose",
        subject,
        body,
      });
    } finally {
      setSending(false);
    }
  }

  const mailtoUrl = deliveryResult
    ? `mailto:${profile.email}?subject=${encodeURIComponent(deliveryResult.subject)}&body=${encodeURIComponent(deliveryResult.body)}`
    : profile.emailHref;

  const gmailUrl = deliveryResult
    ? `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent(deliveryResult.subject)}&body=${encodeURIComponent(deliveryResult.body)}`
    : `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile.email)}`;

  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-7">
      {/* Left: Direct Contact Details */}
      <div className="flex h-full min-w-0 flex-col justify-between gap-3 lg:col-span-5">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                <MailIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                  Email
                </p>
                <a
                  href={profile.emailHref}
                  className="mt-0.5 block cursor-pointer break-all text-sm font-semibold text-slate-900 hover:text-emerald-800"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(profile.email, "email")}
              aria-label="Copy email address"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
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

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                <PhoneIcon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                  Phone
                </p>
                <a
                  href={profile.phoneHref}
                  className="mt-0.5 block cursor-pointer text-sm font-semibold text-slate-900 hover:text-emerald-800"
                >
                  {profile.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(profile.phone, "phone")}
              aria-label="Copy phone number"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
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

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <MapPinIcon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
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

        <motion.a
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          href={cvHref}
          download={cvFileName}
          className="flex cursor-pointer items-center justify-between rounded-2xl bg-emerald-900 p-4 text-white shadow-sm transition-colors hover:bg-emerald-800"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wide text-emerald-200 uppercase">
              Resume / CV
            </p>
            <p className="mt-0.5 truncate font-display text-base font-bold">
              Download {cvDisplayName}
            </p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
            <DownloadIcon className="h-5 w-5" />
          </span>
        </motion.a>
      </div>

      {/* Right: Reliable Contact Composer (matched height) */}
      <form
        onSubmit={handleSubmit}
        className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6 lg:col-span-7"
      >
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            Send a Direct Message
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Interested in connecting regarding Environmental Management, ZLD Operations, or
            Compliance roles? Fill in your message below.
          </p>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            <div className="min-w-0">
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
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
              />
            </div>

            <div className="min-w-0">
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
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
              />
            </div>
          </div>

          <div className="mt-3.5">
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share role details, project context, or preferred time to connect..."
              className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700/15"
            />
          </div>

          {errorMsg && (
            <p className="mt-2.5 text-xs font-semibold text-red-600">{errorMsg}</p>
          )}
        </div>

        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-emerald-900 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 hover:shadow-md disabled:opacity-60"
            >
              {sending ? "Preparing Message..." : "Send Message"}
              <ArrowRightIcon className="h-4 w-4" />
            </motion.button>
          </div>

        <AnimatePresence>
          {deliveryResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-5 rounded-2xl border border-emerald-900/15 bg-[#eef8f3] p-4"
            >
              <p className="text-xs font-bold text-emerald-950 sm:text-sm">
                {deliveryResult.mode === "delivered"
                  ? `Message delivered to ${profile.email}!`
                  : `Message ready for ${profile.email} — choose how to send:`}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-emerald-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
                >
                  Open in Gmail
                </a>
                <a
                  href={mailtoUrl}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-emerald-900/20 bg-white px-4 py-2 text-xs font-semibold text-emerald-950 transition-colors hover:bg-emerald-50"
                >
                  Open Mail App
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `To: ${profile.email}\nSubject: ${deliveryResult.subject}\n\n${deliveryResult.body}`,
                      "draft"
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  {copiedField === "draft" ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-emerald-700" />
                      Draft Copied
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      Copy Message
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </form>
    </div>
  );
}
