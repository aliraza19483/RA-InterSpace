import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export interface LeadPayload {
  name: string;
  phone: string;
  email: string;
  city: string;
  propertyType?: string;
  message?: string;
  source?: "estimate-modal" | "contact-page";
}

const BUSINESS_WHATSAPP = "918374897487";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<LeadPayload>;

    const name = body.name?.trim() || "";
    const phone = body.phone?.trim() || "";
    const email = body.email?.trim() || "";
    const city = body.city?.trim() || "";
    const propertyType = body.propertyType?.trim() || "General Inquiry";
    const message = body.message?.trim() || "";
    const source = body.source || "estimate-modal";

    if (!name || !phone || !email || !city) {
      return NextResponse.json(
        { ok: false, error: "Name, phone, email, and city are required." },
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
      `Hello RA Interspace! I just requested an estimate.\nName: ${name}\nPhone: ${phone}\nCity: ${city}\nInterest: ${propertyType}${message ? `\nNotes: ${message}` : ""}`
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
