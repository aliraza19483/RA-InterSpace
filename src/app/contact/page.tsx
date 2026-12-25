"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { REGIONS, TELANGANA_AREAS } from "@/data/siteData";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [leadId, setLeadId] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Hyderabad (Central / Jubilee Hills)",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          source: "contact-page",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your inquiry. Please try again.");
      } else {
        setLeadId(data.leadId || "");
        setWhatsappUrl(data.whatsappUrl || "");
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteShell>
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase">
            Get In Touch
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-6xl">
            Contact RA Interspace
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            Schedule a visit to your nearest Experience Centre or request a free 3D floor-plan
            estimate.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form */}
          <div className="rounded-3xl border border-obsidian/10 bg-white p-8 shadow-xl lg:col-span-7">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
                <h2 className="mt-4 font-serif text-3xl font-semibold">Thank You!</h2>
                {leadId && (
                  <p className="mt-1 font-mono text-xs text-plum">Reference ID: {leadId}</p>
                )}
                <p className="mt-2 text-sm text-obsidian/70">
                  Our design consultant will reach out within 24 hours.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                  )}
                  <button
                    onClick={() => setSubmitted(false)}
                    className="rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-obsidian">
                  Book a Free Design Consultation
                </h2>
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1 block text-xs font-semibold uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      type="text"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-obsidian/15 px-4 py-2.5 text-sm outline-none focus:border-plum"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1 block text-xs font-semibold uppercase"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      required
                      type="tel"
                      placeholder="+91 98450 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-xl border border-obsidian/15 px-4 py-2.5 text-sm outline-none focus:border-plum"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block text-xs font-semibold uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      required
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-obsidian/15 px-4 py-2.5 text-sm outline-none focus:border-plum"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-city"
                      className="mb-1 block text-xs font-semibold uppercase"
                    >
                      Project City *
                    </label>
                    <select
                      id="contact-city"
                      name="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full rounded-xl border border-obsidian/15 px-3 py-2.5 text-sm outline-none focus:border-plum"
                    >
                      {TELANGANA_AREAS.map((area) => (
                        <option key={area}>{area}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1 block text-xs font-semibold uppercase"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Share your 2BHK/3BHK/Villa floor plan or possession timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-obsidian/15 px-4 py-2.5 text-sm outline-none focus:border-plum"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-full bg-plum px-8 py-3 text-sm font-semibold text-white transition hover:bg-plum-light disabled:opacity-60 cursor-pointer"
                >
                  {loading ? "Submitting..." : "Submit Inquiry →"}
                </button>
              </form>
            )}
          </div>

          {/* Direct Directory */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-obsidian/10 bg-stone-warm p-7">
              <h3 className="font-serif text-xl font-semibold text-obsidian">
                Direct Showroom Helplines
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                {REGIONS.slice(0, 5).map((r) => (
                  <div key={r.slug} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-medium">
                      <MapPin className="h-4 w-4 text-plum" /> {r.name}
                    </span>
                    <a
                      href={`tel:${r.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-1 font-semibold text-plum hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" /> {r.phone}
                    </a>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-obsidian/10 pt-4 text-sm space-y-2">
                <a
                  href="mailto:enquiry@rainterspace.com"
                  className="flex items-center gap-2 font-semibold text-obsidian hover:text-plum"
                >
                  <Mail className="h-4 w-4 text-plum" /> enquiry@rainterspace.com
                </a>
                <a
                  href="https://wa.me/918374897487"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-semibold text-emerald-700 hover:underline"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp: +91 83748 97487
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
