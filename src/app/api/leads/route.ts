import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  city: string;
  propertyType?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  source?: "estimate-modal" | "contact-page";
  website?: string; // Honeypot anti-spam field
}

const BUSINESS_WHATSAPP = "918374897487";

// Basic in-memory rate limit: max 5 submissions per IP per 10 minutes
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  try {
    // Basic CSRF / same-origin protection
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return NextResponse.json(
            { ok: false, error: "Forbidden cross-origin request." },
            { status: 403 }
          );
        }
      } catch {
        return NextResponse.json({ ok: false, error: "Invalid origin header." }, { status: 403 });
      }
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Partial<LeadPayload>;

    // Silently reject bots that fill the hidden honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        leadId: `RA-${Date.now()}`,
        whatsappUrl: `https://wa.me/${BUSINESS_WHATSAPP}`,
      });
    }

    const name = (body.name?.trim() || "").slice(0, 120);
    const phone = (body.phone?.trim() || "").slice(0, 20);
    const email = (body.email?.trim() || "").slice(0, 160);
    const city = (body.city?.trim() || "Hyderabad").slice(0, 120);
    const propertyType = (body.propertyType?.trim() || "General Inquiry").slice(0, 120);
    const budget = (body.budget?.trim() || "").slice(0, 60);
    const timeline = (body.timeline?.trim() || "").slice(0, 60);
    const message = (body.message?.trim() || "").slice(0, 1000);
    const source = body.source === "contact-page" ? "contact-page" : "estimate-modal";

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    // Server-side format validation (email optional when not provided)
    const emailValid = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const digitsOnly = phone.replace(/\D/g, "");
    if (!emailValid) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const leadRecord = {
      id: `RA-${Date.now()}`,
      name,
      phone,
      email,
      city,
      propertyType,
      budget,
      timeline,
      message,
      source,
      createdAt: new Date().toISOString(),
    };

    // Persist lead locally in data/leads.json
    const dataDir = path.join(process.cwd(), "data");
    const leadsFile = path.join(dataDir, "leads.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(leadsFile, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    existing.push(leadRecord);
    await fs.writeFile(leadsFile, JSON.stringify(existing, null, 2), "utf-8");

    // Optional external webhook forwarding (e.g. CRM / Google Sheets / Zapier)
    if (process.env.LEADS_WEBHOOK_URL) {
      await fetch(process.env.LEADS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadRecord),
      }).catch(() => {});
    }

    const waText = encodeURIComponent(
      `Hello RA Interspace! I just requested an estimate.\nName: ${name}\nPhone: ${phone}\nArea: ${city}\nProperty: ${propertyType}${budget ? `\nBudget: ${budget}` : ""}${timeline ? `\nTimeline: ${timeline}` : ""}${message ? `\nNotes: ${message}` : ""}`
    );

    return NextResponse.json({
      ok: true,
      leadId: leadRecord.id,
      whatsappUrl: `https://wa.me/${BUSINESS_WHATSAPP}?text=${waText}`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
