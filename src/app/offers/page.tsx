"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ChevronDown, ShieldCheck, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import EstimateModal from "@/components/EstimateModal";
import { PACKAGES, OFFER_FAQS } from "@/data/siteData";

export default function OffersPage() {
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState("RA Signature (3BHK)");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <SiteShell>
      {/* Hero Banner */}
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> Direct Factory Offers
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
            Turnkey Interior Packages
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            100% transparent room-by-room inclusions with Hettich soft-close hardware, Faber
            kitchen appliances, and a 10-year structural warranty.
          </p>
        </div>
      </section>

      {/* Detailed Room-by-Room Package Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`flex flex-col justify-between rounded-3xl p-8 ${
                pkg.featured
                  ? "border-2 border-gold bg-obsidian text-alabaster shadow-2xl"
                  : "border border-obsidian/10 bg-white text-obsidian shadow-lg"
              }`}
            >
              <div>
                <span
                  className={`text-xs font-bold tracking-wider uppercase ${
                    pkg.featured ? "text-gold-light" : "text-plum"
                  }`}
                >
                  {pkg.tag}
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold">{pkg.name}</h2>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-serif text-3xl font-bold text-gold">{pkg.offerPrice}</span>
                  <span className="text-sm line-through opacity-50">{pkg.originalPrice}</span>
                </div>
                <p className="mt-3 text-sm opacity-75">{pkg.summary}</p>

                <div className="mt-6 space-y-4 border-t border-current/10 pt-6">
                  <h3 className="text-xs font-bold tracking-[0.18em] text-gold uppercase">
                    Room-by-Room Inclusions
                  </h3>
                  {pkg.roomBreakdown.map((rb) => (
                    <div key={rb.room} className="text-sm">
                      <p className="flex items-center gap-2 font-semibold">
                        <Check className="h-4 w-4 shrink-0 text-gold" />
                        {rb.room}
                      </p>
                      <p className="mt-0.5 pl-6 text-xs opacity-70">{rb.items}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-2.5">
                <Link
                  href={`/offers/${pkg.slug}`}
                  className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition ${
                    pkg.featured
                      ? "bg-gold text-obsidian hover:bg-gold-light"
                      : "bg-plum text-white hover:bg-plum-light"
                  }`}
                >
                  View Full Room Specs →
                </Link>
                <button
                  onClick={() => {
                    setSelectedPkg(pkg.modalValue);
                    setEstimateOpen(true);
                  }}
                  className={`w-full rounded-full border py-2.5 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                    pkg.featured
                      ? "border-gold/40 text-gold-light hover:bg-gold/10"
                      : "border-obsidian/15 text-obsidian/80 hover:border-plum hover:text-plum"
                  }`}
                >
                  Book {pkg.name} Consultation
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hardware & Warranty Banner */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-gold/30 bg-stone-warm p-8 sm:flex-row">
          <div className="flex items-start gap-4">
            <ShieldCheck className="mt-1 h-9 w-9 shrink-0 text-plum" />
            <div>
              <h3 className="font-serif text-2xl font-semibold text-obsidian">
                German-Engineered Materials & Hardware
              </h3>
              <p className="mt-1 text-sm text-obsidian/70">
                All packages include BWP Marine Ply / HDHMR, Hettich soft-close channels (15-yr
                warranty), and Faber Hood & Hob.
              </p>
            </div>
          </div>
          <button
            onClick={() => setEstimateOpen(true)}
            className="shrink-0 rounded-full bg-obsidian px-6 py-3 text-xs font-semibold tracking-wider text-gold-light uppercase transition hover:bg-plum cursor-pointer"
          >
            Download Quote Sheet
          </button>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-semibold text-obsidian">
          Package FAQs
        </h2>
        <div className="mt-8 space-y-3">
          {OFFER_FAQS.map((faq, i) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-obsidian/10 bg-white px-6 py-4 shadow-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between text-left text-sm font-semibold text-obsidian cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === i && (
                <p className="mt-3 text-sm leading-relaxed text-obsidian/70">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        defaultPackage={selectedPkg}
      />
    </SiteShell>
  );
}
