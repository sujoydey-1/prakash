import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { SITE_CONFIG } from "@/data/site-config";

const ContactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  organisation: z.string().trim().max(160).optional().default(""),
  areaOfInterest: z
    .enum([
      "Startup Strategy",
      "Go-To-Market Strategy",
      "Marketing & Branding",
      "Founder Advisory",
      "SME & Business Growth",
      "Mentorship and Workshops",
    ])
    .default("Startup Strategy"),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least a brief message (minimum 10 characters).")
    .max(3000),
  website: z.string().max(200).optional().default(""),
});

// Simple per-instance rate limiter (IP -> timestamps)
const rateLimitMap = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimitMap.size > 500) {
    for (const [key, times] of rateLimitMap.entries()) {
      const fresh = times.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) rateLimitMap.delete(key);
      else rateLimitMap.set(key, fresh);
    }
  }
  const timestamps = (rateLimitMap.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many requests submitted recently. Please wait a few minutes or email directly.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ||
        "Please check all required fields and try again.";
      return NextResponse.json(
        { ok: false, message: firstError },
        { status: 400 }
      );
    }

    // Honeypot check: silently accept bots without sending email
    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you for reaching out.",
      });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || SITE_CONFIG.email;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "website@prakashnimbalkar.com";

    // Never pretend an email was delivered when no delivery provider is configured
    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          code: "EMAIL_NOT_CONFIGURED",
          message: `Direct form email delivery is not yet activated in this environment. Please email ${SITE_CONFIG.email} directly or book via Topmate.`,
        },
        { status: 503 }
      );
    }

    const safeName = parsed.data.fullName.replace(/[\r\n]+/g, " ").trim();
    const safeOrganisation = parsed.data.organisation
      .replace(/[\r\n]+/g, " ")
      .trim();

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Website Inquiry <${fromEmail}>`,
        to: [toEmail],
        reply_to: parsed.data.email,
        subject: `[${parsed.data.areaOfInterest}] New Inquiry from ${safeName}`,
        text: [
          `Name: ${safeName}`,
          `Email: ${parsed.data.email}`,
          `Organisation: ${safeOrganisation || "Not specified"}`,
          `Area of Interest: ${parsed.data.areaOfInterest}`,
          "",
          "Message:",
          parsed.data.message,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: `Message delivery failed. Please email ${SITE_CONFIG.email} directly.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your message has been sent to Prakash Nimbalkar's inbox.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: `Unexpected error submitting form. Please email ${SITE_CONFIG.email} directly.`,
      },
      { status: 500 }
    );
  }
}
