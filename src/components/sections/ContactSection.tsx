"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Linkedin,
  Mail,
  AlertCircle,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

const ENGAGEMENT_CATEGORIES = [
  "Startup Strategy",
  "Go-To-Market Strategy",
  "Marketing & Branding",
  "Founder Advisory",
  "SME & Business Growth",
  "Mentorship and Workshops",
] as const;

type FormState = {
  fullName: string;
  email: string;
  organisation: string;
  areaOfInterest: string;
  message: string;
  website: string; // honeypot field for spam protection
};

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; text: string }
  | { type: "unconfigured"; text: string }
  | { type: "error"; text: string };

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    organisation: "",
    areaOfInterest: ENGAGEMENT_CATEGORIES[0],
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle" });

  useEffect(() => {
    const onSelectInterest = (ev: Event) => {
      const custom = ev as CustomEvent<string>;
      const chosen = custom.detail;
      if (
        chosen &&
        ENGAGEMENT_CATEGORIES.includes(
          chosen as (typeof ENGAGEMENT_CATEGORIES)[number]
        )
      ) {
        setForm((prev) => ({ ...prev, areaOfInterest: chosen }));
      }
    };
    window.addEventListener("pn:select-interest", onSelectInterest);
    return () =>
      window.removeEventListener("pn:select-interest", onSelectInterest);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setStatus({ type: "error", text: "Please enter your full name." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus({
        type: "error",
        text: "Please share at least a brief message (minimum 10 characters).",
      });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        setStatus({
          type: "success",
          text:
            data.message ||
            "Thank you. Your inquiry has been received and will be responded to shortly.",
        });
        setForm({
          fullName: "",
          email: "",
          organisation: "",
          areaOfInterest: ENGAGEMENT_CATEGORIES[0],
          message: "",
          website: "",
        });
        return;
      }

      if (response.status === 503 && data.code === "EMAIL_NOT_CONFIGURED") {
        setStatus({
          type: "unconfigured",
          text: data.message,
        });
        return;
      }

      setStatus({
        type: "error",
        text: data.message || "Please review the highlighted fields and try again.",
      });
    } catch {
      setStatus({
        type: "error",
        text: `Unable to submit right now. Please email ${SITE_CONFIG.email} directly.`,
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#050505] py-20 text-[#F5F1E8] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Executive Conversion Column */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A78BFA]">
              <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
              WORK WITH ME
            </p>

            <h2 className="mt-4 font-editorial text-4xl font-medium leading-[1.08] text-[#F5F1E8] sm:text-5xl">
              Let&apos;s Build Your Next Stage of Growth.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#BDB7AE]">
              If you&apos;re a founder or business owner looking to strengthen
              your growth strategy, acquire customers or scale sustainably,
              let&apos;s work together.
            </p>

            {/* Engagement Categories */}
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9D6CF]">
                Enquiry Categories
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ENGAGEMENT_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, areaOfInterest: category }))
                    }
                    className={`border px-3.5 py-2 text-xs transition-colors ${
                      form.areaOfInterest === category
                        ? "border-[#8B5CF6] bg-[#151517] text-[#F5F1E8] shadow-[0_0_20px_-8px_rgba(139,92,246,0.55)]"
                        : "border-[#2A2A2E] bg-[#0F0F10] text-[#BDB7AE] hover:border-[#8B5CF6]/60"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 space-y-5">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE_CONFIG.links.topmate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#F5F1E8] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] transition-all hover:bg-white hover:shadow-[0_0_28px_-4px_rgba(139,92,246,0.55)]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Strategy Call</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={SITE_CONFIG.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#F5F1E8]/30 bg-transparent px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F1E8] transition-all hover:border-[#A78BFA] hover:text-[#A78BFA]"
                >
                  <Linkedin className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>

              <div className="flex flex-col gap-3 pt-2 text-sm text-[#BDB7AE]">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F5F1E8]"
                >
                  <Mail className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Server-Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#2A2A2E] bg-[#151517] p-7 sm:p-10"
            >
              <h3 className="font-editorial text-2xl font-medium text-[#F5F1E8] sm:text-3xl">
                Send a Direct Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#BDB7AE]">
                Share context about your venture, organisation, or event.
              </p>

              {/* Honeypot anti-spam trap */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                />
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#D9D6CF]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    placeholder="Your full name"
                    className="mt-2 w-full border border-[#2A2A2E] bg-[#0F0F10] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#D9D6CF]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@company.com"
                    className="mt-2 w-full border border-[#2A2A2E] bg-[#0F0F10] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="organisation"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#D9D6CF]"
                  >
                    Organisation
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    type="text"
                    value={form.organisation}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        organisation: e.target.value,
                      }))
                    }
                    placeholder="Company, startup, or institution"
                    className="mt-2 w-full border border-[#2A2A2E] bg-[#0F0F10] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="areaOfInterest"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#D9D6CF]"
                  >
                    Area of Interest *
                  </label>
                  <select
                    id="areaOfInterest"
                    name="areaOfInterest"
                    value={form.areaOfInterest}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        areaOfInterest: e.target.value,
                      }))
                    }
                    className="mt-2 w-full border border-[#2A2A2E] bg-[#0F0F10] px-4 py-3 text-sm text-[#F5F1E8] focus:border-[#8B5CF6] focus:outline-none"
                  >
                    {ENGAGEMENT_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium uppercase tracking-[0.14em] text-[#D9D6CF]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Briefly describe your goals, timeline, and how Prakash can help..."
                    className="mt-2 w-full border border-[#2A2A2E] bg-[#0F0F10] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>
              </div>

              {/* Feedback Banner */}
              {status.type === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 border border-emerald-400/40 bg-emerald-950/40 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === "unconfigured" && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-2 border border-[#8B5CF6]/45 bg-[#0F0F10] p-4 text-sm text-[#F5F1E8]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
                    <span>{status.text}</span>
                  </div>
                  <div className="pl-6">
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `[${form.areaOfInterest}] Inquiry from ${form.fullName || "Website Visitor"}`
                      )}&body=${encodeURIComponent(form.message)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F1E8] underline decoration-[#8B5CF6] underline-offset-4 hover:text-[#A78BFA]"
                    >
                      Open Email Client ({SITE_CONFIG.email})
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {status.type === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 border border-rose-400/40 bg-rose-950/40 p-4 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#BDB7AE]">
                  By submitting, you agree to the{" "}
                  <Link
                    href="/privacy"
                    prefetch={false}
                    className="underline decoration-[#8B5CF6]/70 underline-offset-4 hover:text-[#F5F1E8]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex items-center gap-2 bg-[#F5F1E8] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] transition-all hover:bg-white hover:shadow-[0_0_24px_-4px_rgba(139,92,246,0.55)] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {status.type === "submitting"
                      ? "Sending..."
                      : "Send Message"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
