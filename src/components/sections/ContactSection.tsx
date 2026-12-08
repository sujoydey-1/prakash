"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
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
    if (status.type === "submitting") return;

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
      className="pn-section relative scroll-mt-[84px] bg-[#050505] text-[#F5F1E8]"
    >
      <div className="pn-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:items-start md:gap-10 lg:gap-12">
          {/* Left (~42% desktop): Consultation Booking & Direct Email */}
          <div className="min-w-0">
            <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#A78BFA]">
              <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
              WORK WITH ME
            </p>

            <h2 className="pn-section-title mt-3 text-[#F5F1E8]">
              Let&apos;s Build Your Next Stage of Growth.
            </h2>

            <p className="pn-body mt-3 text-[#BDB7AE]">
              If you&apos;re a founder or business owner looking to strengthen
              your growth strategy, acquire customers or scale sustainably,
              let&apos;s work together.
            </p>

            {/* Compact Consultation CTA & Email Address */}
            <div className="mt-5 space-y-4">
              <div>
                <a
                  href={SITE_CONFIG.links.topmate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[44px] w-[210px] items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-[#F5F1E8] px-4 text-[12.5px] font-semibold tracking-[0.02em] text-[#111111] transition-colors duration-200 hover:bg-white"
                >
                  <Calendar className="h-[15px] w-[15px] shrink-0" aria-hidden="true" />
                  <span>Book a Strategy Call</span>
                  <ArrowUpRight className="h-[15px] w-[15px] shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-[14.5px] leading-snug text-[#BDB7AE] transition-colors duration-200 hover:text-[#F5F1E8]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right (~58% desktop): Compact Server-Validated Direct Inquiry Form */}
          <div className="min-w-0">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#2A2A2E] bg-[#151517] p-6 sm:p-[26px]"
            >
              <h3 className="pn-subsection-title text-[#F5F1E8]">
                Send a Direct Inquiry
              </h3>
              <p className="pn-body-sm mt-1 text-[#BDB7AE]">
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

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[18px]">
                <div>
                  <label
                    htmlFor="fullName"
                    className="pn-form-label block text-[13px] text-[#D9D6CF]"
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
                    className="pn-form-input mt-1.5 h-[44px] w-full border border-[#2A2A2E] bg-[#0F0F10] px-3.5 text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="pn-form-label block text-[13px] text-[#D9D6CF]"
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
                    className="pn-form-input mt-1.5 h-[44px] w-full border border-[#2A2A2E] bg-[#0F0F10] px-3.5 text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="organisation"
                    className="pn-form-label block text-[13px] text-[#D9D6CF]"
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
                    className="pn-form-input mt-1.5 h-[44px] w-full border border-[#2A2A2E] bg-[#0F0F10] px-3.5 text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="areaOfInterest"
                    className="pn-form-label block text-[13px] text-[#D9D6CF]"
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
                    className="pn-form-input mt-1.5 h-[44px] w-full border border-[#2A2A2E] bg-[#0F0F10] px-3.5 text-[#F5F1E8] focus:border-[#8B5CF6] focus:outline-none"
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
                    className="pn-form-label block text-[13px] text-[#D9D6CF]"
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
                    className="pn-form-input mt-1.5 min-h-[124px] w-full border border-[#2A2A2E] bg-[#0F0F10] px-3.5 py-2.5 text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 focus:border-[#8B5CF6] focus:outline-none"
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

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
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
                  className="inline-flex h-[44px] w-[180px] items-center justify-center gap-2 whitespace-nowrap rounded-[3px] bg-[#F5F1E8] px-4 text-[12.5px] font-semibold tracking-[0.02em] text-[#111111] transition-colors duration-200 hover:bg-white disabled:opacity-60"
                >
                  <Send className="h-[15px] w-[15px] shrink-0" aria-hidden="true" />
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
