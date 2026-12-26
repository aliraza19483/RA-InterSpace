"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Sparkles, MessageCircle } from "lucide-react";
import { TELANGANA_AREAS } from "@/data/siteData";

interface EstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPackage?: string;
}

export default function EstimateModal({
  isOpen,
  onClose,
  defaultPackage = "3BHK Full Home Interior",
}: EstimateModalProps) {
  const router = useRouter();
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
    propertyType: defaultPackage,
    website: "", // Honeypot anti-spam field
  });

  useEffect(() => {
    if (isOpen && defaultPackage) {
      setFormData((prev) => ({ ...prev, propertyType: defaultPackage }));
    }
  }, [isOpen, defaultPackage]);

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
          phone: `+91 ${formData.phone}`,
          source: "estimate-modal",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not submit your request. Please try again.");
      } else {
        setLeadId(data.leadId || "");
        setWhatsappUrl(data.whatsappUrl || "");
        setSubmitted(true);
        onClose();
        const params = new URLSearchParams();
        if (data.leadId) params.set("ref", data.leadId);
        if (formData.propertyType) params.set("pkg", formData.propertyType);
        router.push(`/thank-you?${params.toString()}`);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
        >
          <motion.div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-gold/25 bg-alabaster p-6 shadow-2xl sm:p-8"
            initial={{ scale: 0.92, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 16, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleResetAndClose}
              aria-label="Close Estimate Modal"
              className="absolute top-4 right-4 rounded-full p-2 text-obsidian/60 transition hover:bg-obsidian/10 hover:text-obsidian cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-obsidian">
                  Design Consultation Booked!
                </h3>
                {leadId && (
                  <p className="mt-1 text-xs font-mono text-plum">Reference ID: {leadId}</p>
                )}
                <p className="mt-2 text-sm text-obsidian/70">
                  Thank you, <span className="font-semibold">{formData.name}</span>. Our senior
                  design architect for <span className="font-semibold">{formData.city}</span> will
                  contact you shortly with a customized estimate.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                  )}
                  <button
                    onClick={handleResetAndClose}
                    className="rounded-full bg-plum px-7 py-2.5 text-sm font-semibold text-white transition hover:bg-plum-light cursor-pointer"
                  >
                    Back to RA Interspace
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-plum/10 px-3 py-1 text-xs font-semibold tracking-wider text-plum uppercase">
                    <Sparkles className="h-3.5 w-3.5" /> Free 3D Consultation
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-obsidian sm:text-3xl">
                    Get Your Free Estimate
                  </h3>
                  <p className="mt-1 text-sm text-obsidian/65">
                    Share your floor plan details for an itemized quote & 40-day delivery plan.
                  </p>
                </div>

                {error && (
                  <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Hidden honeypot field for spam bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="estimate-website">Website</label>
                    <input
                      id="estimate-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="estimate-name"
                      className="mb-1 block text-xs font-semibold tracking-wide text-obsidian/80 uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="estimate-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-obsidian/15 bg-white px-4 py-2.5 text-sm text-obsidian outline-none transition focus:border-plum focus:ring-2 focus:ring-plum/15"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="estimate-phone"
                        className="mb-1 block text-xs font-semibold tracking-wide text-obsidian/80 uppercase"
                      >
                        Phone Number *
                      </label>
                      <div className="flex overflow-hidden rounded-xl border border-obsidian/15 bg-white focus-within:border-plum focus-within:ring-2 focus-within:ring-plum/15">
                        <span className="flex items-center bg-stone-warm px-3 text-xs font-semibold text-obsidian/70">
                          +91
                        </span>
                        <input
                          id="estimate-phone"
                          name="phone"
                          type="tel"
                          required
                          pattern="[0-9]{10}"
                          placeholder="10-digit mobile"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3 py-2.5 text-sm text-obsidian outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="estimate-city"
                        className="mb-1 block text-xs font-semibold tracking-wide text-obsidian/80 uppercase"
                      >
                        Project City *
                      </label>
                      <select
                        id="estimate-city"
                        name="city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full rounded-xl border border-obsidian/15 bg-white px-3 py-2.5 text-sm text-obsidian outline-none transition focus:border-plum"
                      >
                        {TELANGANA_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="estimate-email"
                      className="mb-1 block text-xs font-semibold tracking-wide text-obsidian/80 uppercase"
                    >
                      Email Address *
                    </label>
                    <input
                      id="estimate-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-obsidian/15 bg-white px-4 py-2.5 text-sm text-obsidian outline-none transition focus:border-plum focus:ring-2 focus:ring-plum/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="estimate-package"
                      className="mb-1 block text-xs font-semibold tracking-wide text-obsidian/80 uppercase"
                    >
                      Property / Project Type
                    </label>
                    <select
                      id="estimate-package"
                      name="propertyType"
                      value={formData.propertyType}
                      onChange={(e) =>
                        setFormData({ ...formData, propertyType: e.target.value })
                      }
                      className="w-full rounded-xl border border-obsidian/15 bg-white px-3 py-2.5 text-sm text-obsidian outline-none transition focus:border-plum"
                    >
                      <option>2BHK Full Home Interior</option>
                      <option>3BHK Full Home Interior</option>
                      <option>Villa / Duplex Interior</option>
                      <option>Modular Kitchen Only</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 w-full rounded-full bg-plum py-3 text-sm font-semibold tracking-wide text-white shadow-lg shadow-plum/25 transition hover:bg-plum-light disabled:opacity-60 cursor-pointer"
                  >
                    {loading ? "Submitting..." : "Book Free Design Consultation →"}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
