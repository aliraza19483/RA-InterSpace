"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Hammer,
  Paintbrush,
  Sparkles,
  Zap,
  AlertCircle,
  Phone,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import EstimateModal from "@/components/EstimateModal";
import { SERVICE_CATALOGUES, type ServiceCategory } from "@/data/siteData";

const TAB_META: Record<
  ServiceCategory["id"],
  { label: string; icon: typeof Zap }
> = {
  electrical: { label: "Electrical Work", icon: Zap },
  painting: { label: "Painting Work", icon: Paintbrush },
  woodwork: { label: "Woodwork & Civil", icon: Hammer },
};

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<"all" | ServiceCategory["id"]>("all");
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Residential Service Consultation");

  const visibleCategories =
    activeTab === "all"
      ? SERVICE_CATALOGUES
      : SERVICE_CATALOGUES.filter((cat) => cat.id === activeTab);

  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> Residential Execution Catalogue
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
            Electrical, Painting &amp; Woodwork
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            Complete scope of work with visual previews and technical specifications for Hyderabad
            &amp; Telangana homes. Zero hidden pricing — request a tailored site-verified quote.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => {
                setSelectedService("Complete Residential Service Estimate");
                setEstimateOpen(true);
              }}
              className="rounded-full bg-plum px-7 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-plum-light cursor-pointer"
            >
              Request Custom Quote →
            </button>
            <a
              href="tel:+918374897487"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-xs font-semibold tracking-wider text-gold-light uppercase transition hover:bg-gold/10"
            >
              <Phone className="h-3.5 w-3.5" />
              Call +91 83748 97487
            </a>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6">
        <div className="flex flex-wrap justify-center gap-2.5">
          <button
            onClick={() => setActiveTab("all")}
            className={`rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
              activeTab === "all"
                ? "bg-plum text-white shadow-md"
                : "border border-obsidian/15 bg-white text-obsidian/80 hover:border-plum"
            }`}
          >
            All Services ({SERVICE_CATALOGUES.reduce((sum, cat) => sum + cat.items.length, 0)})
          </button>
          {SERVICE_CATALOGUES.map((cat) => {
            const Icon = TAB_META[cat.id].icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                  activeTab === cat.id
                    ? "bg-plum text-white shadow-md"
                    : "border border-obsidian/15 bg-white text-obsidian/80 hover:border-plum"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {TAB_META[cat.id].label} ({cat.items.length})
              </button>
            );
          })}
        </div>
      </section>

      {/* Catalogue Sections */}
      <section className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6">
        {visibleCategories.map((category) => {
          const Icon = TAB_META[category.id].icon;
          return (
            <div key={category.id} id={category.id} className="scroll-mt-32">
              <div className="flex flex-col gap-2 border-b border-obsidian/10 pb-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-plum uppercase">
                    <Icon className="h-4 w-4 text-gold" />
                    {category.items.length} Detailed Scopes
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
                    {category.name}
                  </h2>
                </div>
                <p className="max-w-md text-sm text-obsidian/65">{category.tagline}</p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    id={item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                    className="group scroll-mt-32 flex flex-col justify-between overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-sm transition hover:border-gold hover:shadow-xl"
                  >
                    <div>
                      {/* Card Image */}
                      <div className="relative h-52 overflow-hidden bg-obsidian-soft">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 rounded-full bg-obsidian/80 px-3 py-1 font-serif text-xs font-bold text-gold-light backdrop-blur-sm">
                          {item.number}
                        </span>
                        <span className="absolute bottom-3 left-3 right-3 truncate rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold tracking-wider text-obsidian uppercase backdrop-blur-sm w-fit max-w-[90%]">
                          {item.subtitle}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="p-6">
                        <h3 className="font-serif text-xl font-semibold text-obsidian">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-obsidian/70">
                          {item.description}
                        </p>

                        <ul className="mt-4 space-y-2 border-t border-obsidian/10 pt-4">
                          {item.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 text-xs text-obsidian/80"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-plum" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        {item.note && (
                          <div className="mt-4 flex items-start gap-2 rounded-xl border border-gold/30 bg-stone-warm/70 p-3 text-[11px] leading-relaxed text-obsidian/75">
                            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-plum" />
                            <span>{item.note}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <button
                        onClick={() => {
                          setSelectedService(item.title);
                          setEstimateOpen(true);
                        }}
                        className="w-full rounded-full border border-plum/30 py-2.5 text-xs font-semibold tracking-wider text-plum uppercase transition hover:bg-plum hover:text-white cursor-pointer"
                      >
                        Request Estimate →
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Cross-Link Strip to Turnkey Packages */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="rounded-3xl border border-gold/30 bg-obsidian p-8 text-center text-alabaster sm:p-10">
          <span className="text-xs font-bold tracking-[0.22em] text-gold-light uppercase">
            Complete Home Solutions
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold">
            Combine With Turnkey Interior Packages
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-alabaster/75">
            Save time &amp; cost by bundling electrical, painting, and civil modifications with our
            factory-finished modular packages.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/offers/essential"
              className="rounded-full bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-obsidian"
            >
              RA Essential (₹ 6.00 Lac*)
            </Link>
            <Link
              href="/offers/signature"
              className="rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-gold-light"
            >
              RA Signature (₹ 10.00 Lac*)
            </Link>
            <Link
              href="/offers/royale"
              className="rounded-full bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-obsidian"
            >
              RA Royale (₹ 14.00 Lac*)
            </Link>
            <Link
              href="/products"
              className="rounded-full border border-gold/40 px-6 py-2.5 text-sm font-semibold text-gold-light transition hover:bg-gold/10"
            >
              Browse Modular Products →
            </Link>
          </div>
        </div>
      </section>

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        defaultPackage={selectedService}
      />
    </SiteShell>
  );
}
