"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Mail,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { HERO_CONTENT } from "@/data/profile";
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

const INPUT_CLASS =
  "pn-form-input mt-1.5 h-[46px] w-full rounded-[6px] border border-[#2A2A2E] bg-[#151517] px-3.5 text-[16px] text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 transition-colors duration-200 focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]/45 md:text-[15.5px]";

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
        text:
          data.message || "Please review the highlighted fields and try again.",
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
      className="relative scroll-mt-[84px] bg-[#050505] py-14 text-[#F5F1E8] md:py-16 lg:py-[68px]"
    >
      <div className="pn-container">
        <div
          data-testid="contact-split-grid"
          className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,0.56fr)_minmax(0,0.44fr)] md:items-stretch md:gap-8 lg:grid-cols-[minmax(0,0.57fr)_minmax(0,0.43fr)] lg:gap-10 xl:gap-12"
        >
          {/* Left (~57% desktop): Editorial Header & Integrated Enquiry Form */}
          <Reveal className="flex min-w-0 flex-col justify-between">
            <div>
              <p className="pn-eyebrow inline-flex items-center gap-2.5 text-[#A78BFA]">
                <span className="h-[1px] w-6 bg-[#8B5CF6]" aria-hidden="true" />
                WORK WITH ME
              </p>

              <h2 className="mt-3 max-w-[600px] font-editorial text-[clamp(30px,3vw,44px)] font-medium leading-[1.1] tracking-[-0.015em] text-[#F5F1E8]">
                Ready to Build Your Next Stage of Growth?
              </h2>

              <p className="mt-3 max-w-[540px] font-sans text-[15.5px] leading-[1.6] text-[#BDB7AE] lg:text-[16.5px]">
                Tell me about your business, your challenges and what you want
                to achieve.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 border-t border-[#2A2A2E]/80 pt-6"
            >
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-[18px]">
                <div className="min-w-0">
                  <label
                    htmlFor="fullName"
                    className="pn-form-label block text-[13px] font-medium text-[#D9D6CF] sm:text-[13.5px]"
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
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="email"
                    className="pn-form-label block text-[13px] font-medium text-[#D9D6CF] sm:text-[13.5px]"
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
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="organisation"
                    className="pn-form-label block text-[13px] font-medium text-[#D9D6CF] sm:text-[13.5px]"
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
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="areaOfInterest"
                    className="pn-form-label block text-[13px] font-medium text-[#D9D6CF] sm:text-[13.5px]"
                  >
                    Area of Interest *
                  </label>
                  <div className="relative mt-1.5">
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
                      className="pn-form-input h-[46px] w-full appearance-none rounded-[6px] border border-[#2A2A2E] bg-[#151517] pl-3.5 pr-9 text-[16px] text-[#F5F1E8] transition-colors duration-200 focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]/45 md:text-[15.5px]"
                    >
                      {ENGAGEMENT_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#BDB7AE]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="pn-form-label block text-[13px] font-medium text-[#D9D6CF] sm:text-[13.5px]"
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
                    className="pn-form-input mt-1.5 min-h-[126px] w-full rounded-[6px] border border-[#2A2A2E] bg-[#151517] px-3.5 py-3 text-[16px] text-[#F5F1E8] placeholder:text-[#BDB7AE]/50 transition-colors duration-200 focus:border-[#8B5CF6] focus:outline-none focus:ring-1 focus:ring-[#8B5CF6]/45 md:text-[15.5px]"
                  />
                </div>
              </div>

              {/* Feedback Banner */}
              {status.type === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-[6px] border border-emerald-400/40 bg-emerald-950/40 p-4 text-sm text-emerald-100"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                  <span>{status.text}</span>
                </div>
              )}

              {status.type === "unconfigured" && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-2 rounded-[6px] border border-[#8B5CF6]/45 bg-[#151517] p-4 text-sm text-[#F5F1E8]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
                    <span>{status.text}</span>
                  </div>
                  <div className="pl-6">
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `[${form.areaOfInterest}] Inquiry from ${
                          form.fullName || "Website Visitor"
                        }`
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
                  className="mt-5 flex items-start gap-3 rounded-[6px] border border-rose-400/40 bg-rose-950/40 p-4 text-sm text-rose-100"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-5 flex flex-col items-start justify-between gap-4 border-t border-[#2A2A2E]/80 pt-5 sm:flex-row sm:items-center">
                <p className="text-[12.5px] text-[#BDB7AE]">
                  By submitting, you agree to the{" "}
                  <Link
                    href="/privacy"
                    prefetch={false}
                    className="underline decoration-[#8B5CF6]/70 underline-offset-4 transition-colors duration-200 hover:text-[#F5F1E8]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="group inline-flex h-[44px] w-[174px] shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-full bg-[#F2EEE6] pl-5 pr-2 text-[12.5px] font-semibold tracking-[0.02em] text-[#111111] transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] disabled:opacity-60"
                >
                  <span>
                    {status.type === "submitting" ? "Sending..." : "Send Message"}
                  </span>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#F5F1E8] transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </form>
          </Reveal>

          {/* Right (~43% desktop): Contrasting Ivory Editorial Consultation Panel */}
          <Reveal delayMs={90} className="min-w-0">
            <div
              data-testid="contact-ivory-panel"
              className="flex h-full flex-col justify-between gap-6 rounded-[6px] border border-[#111111]/10 bg-[#F2EEE6] p-6 text-[#111111] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)] md:p-7 lg:p-9"
            >
              <div>
                <p className="pn-eyebrow inline-flex items-center gap-2 text-[#5B21B6]">
                  <span
                    className="h-[1px] w-5 bg-[#5B21B6]/70"
                    aria-hidden="true"
                  />
                  LET&apos;S TALK GROWTH
                </p>

                <h3 className="mt-3 font-editorial text-[clamp(27px,2.65vw,40px)] font-medium leading-[1.12] tracking-[-0.015em] text-[#111111]">
                  Great Businesses Begin With the Right Conversations.
                </h3>

                <p className="mt-3 font-editorial text-[18px] italic leading-[1.35] text-[#111111]/85 lg:text-[20px]">
                  Let&apos;s turn your ambition into action.
                </p>
              </div>

              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#111111]/70">
                  Experience meets execution.
                </p>

                <dl className="mt-3 divide-y divide-[#111111]/12 border-y border-[#111111]/12">
                  {HERO_CONTENT.stats.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 py-3"
                    >
                      <dt className="font-sans text-[12.5px] font-medium leading-snug text-[#111111]/80 sm:text-[13px]">
                        {item.label}
                      </dt>
                      <dd className="shrink-0 font-editorial text-[26px] font-medium leading-none tracking-[-0.02em] text-[#111111] tabular-nums lg:text-[30px]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col items-start gap-3.5">
                <a
                  href={SITE_CONFIG.links.topmate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-[44px] w-[212px] items-center justify-between gap-2 whitespace-nowrap rounded-full bg-[#050505] pl-5 pr-2 text-[12.5px] font-semibold tracking-[0.02em] text-[#F5F1E8] transition-colors duration-200 hover:bg-[#151517] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <span>Book a Strategy Call</span>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2EEE6] text-[#111111] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-[14px] font-medium leading-snug text-[#111111]/80 transition-colors duration-200 hover:text-[#111111] sm:text-[14.5px]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#5B21B6]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
