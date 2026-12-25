"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Layers,
  Ruler,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import EstimateModal from "@/components/EstimateModal";
import { PACKAGES, type InteriorPackage } from "@/data/siteData";

interface PackageDetailClientProps {
  pkg: InteriorPackage;
}

export default function PackageDetailClient({ pkg }: PackageDetailClientProps) {
  const [activeRoom, setActiveRoom] = useState<string>("All Rooms");
  const [estimateOpen, setEstimateOpen] = useState(false);

  const roomTabs = ["All Rooms", ...pkg.detailedRooms.map((r) => r.room)];
  const visibleRooms =
    activeRoom === "All Rooms"
      ? pkg.detailedRooms
      : pkg.detailedRooms.filter((r) => r.room === activeRoom);

  const otherPackages = PACKAGES.filter((p) => p.slug !== pkg.slug);

  return (
    <SiteShell>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-obsidian pt-32 pb-16 text-alabaster">
        <img
          src={pkg.heroImage}
          alt={pkg.name}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/70" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/offers"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-gold-light uppercase transition hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to All Packages
          </Link>

          <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-obsidian/60 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
                <Sparkles className="h-3.5 w-3.5 text-gold" /> {pkg.tag}
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
                {pkg.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-alabaster/80 sm:text-base">
                {pkg.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-alabaster/90">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                  <Ruler className="h-3.5 w-3.5 text-gold" /> {pkg.areaRange}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                  <Clock className="h-3.5 w-3.5 text-gold" /> {pkg.deliveryDays}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" /> {pkg.warranty}
                </span>
              </div>
            </div>

            {/* Price Summary Card */}
            <div className="rounded-3xl border border-gold/35 bg-obsidian-soft/90 p-6 shadow-2xl backdrop-blur-md lg:col-span-5 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wider text-alabaster/65 uppercase">
                  Direct Factory Offer
                </span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
                  {pkg.savings}
                </span>
              </div>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-serif text-4xl font-bold text-gold">{pkg.offerPrice}</span>
                <span className="text-base line-through text-alabaster/45">
                  {pkg.originalPrice}
                </span>
              </div>
              <p className="mt-2 text-xs text-alabaster/60">{pkg.gstNote}</p>

              <button
                onClick={() => setEstimateOpen(true)}
                className="mt-6 w-full rounded-full bg-gold py-3.5 text-sm font-semibold text-obsidian transition hover:bg-gold-light cursor-pointer"
              >
                Book {pkg.name} Consultation →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Room Filter Tabs */}
      <section className="sticky top-[72px] z-30 border-b border-obsidian/10 bg-alabaster/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3.5 sm:px-6">
          {roomTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveRoom(tab)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                activeRoom === tab
                  ? "bg-plum text-white shadow-md"
                  : "bg-white text-obsidian/75 hover:bg-obsidian/5"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* Detailed Room-by-Room Showcase */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6">
        {visibleRooms.map((roomSection, rIdx) => {
          const isEditorial = Boolean(roomSection.image && roomSection.specItems?.length);
          const imageOnRight = rIdx % 2 === 0;

          if (isEditorial) {
            const letters = "abcdefghijklmnopqrstuvwxyz";
            return (
              <motion.article
                key={roomSection.room}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-lg"
              >
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Text & Specs Column */}
                  <div
                    className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-5 ${
                      imageOnRight ? "order-2 lg:order-1" : "order-2 lg:order-2"
                    }`}
                  >
                    <span className="text-[11px] font-bold tracking-[0.22em] text-plum uppercase">
                      0{rIdx + 1} • Included Room
                    </span>
                    <h2 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-obsidian sm:text-4xl">
                      {roomSection.room}
                    </h2>
                    <p className="mt-2 text-sm text-obsidian/65">{roomSection.tagline}</p>

                    <ul className="mt-6 space-y-3.5 border-t border-obsidian/10 pt-5">
                      {roomSection.specItems!.map((spec, sIdx) => (
                        <li key={spec.label} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-plum/10 text-xs font-bold text-plum">
                            {letters[sIdx]})
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold leading-snug text-obsidian sm:text-[15px]">
                              {spec.label}
                            </p>
                            {(spec.size || spec.note) && (
                              <div className="mt-1 flex flex-wrap items-center gap-2">
                                {spec.size && (
                                  <span className="inline-flex items-center gap-1 rounded-md bg-stone-warm px-2.5 py-0.5 text-xs font-medium text-obsidian/80">
                                    <Ruler className="h-3 w-3 text-plum" /> {spec.size}
                                  </span>
                                )}
                                {spec.note && (
                                  <span className="rounded-md bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-obsidian/85">
                                    {spec.note}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>

                    {roomSection.accessories && roomSection.accessories.length > 0 && (
                      <div className="mt-6 rounded-2xl border border-gold/25 bg-stone-warm/60 p-4">
                        <p className="text-xs font-bold tracking-[0.18em] text-obsidian uppercase">
                          {roomSection.accessoriesTitle || "Accessories"}
                        </p>
                        <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {roomSection.accessories.map((acc) => (
                            <span
                              key={acc}
                              className="flex items-center gap-1.5 text-xs font-medium text-obsidian/85"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-gold" /> {acc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Full-Bleed Crisp 16:9 Image Column */}
                  <div
                    className={`relative min-h-[260px] bg-obsidian/5 sm:min-h-[360px] lg:col-span-7 lg:min-h-[420px] ${
                      imageOnRight ? "order-1 lg:order-2" : "order-1 lg:order-1"
                    }`}
                  >
                    <img
                      src={roomSection.image}
                      alt={roomSection.room}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </motion.article>
            );
          }

          return (
            <div key={roomSection.room}>
              <div className="border-b border-obsidian/10 pb-4">
                <span className="text-xs font-bold tracking-[0.22em] text-plum uppercase">
                  Room Breakdown
                </span>
                <h2 className="mt-1 font-serif text-3xl font-semibold text-obsidian">
                  {roomSection.room}
                </h2>
                <p className="mt-1 text-sm text-obsidian/65">{roomSection.tagline}</p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
                {roomSection.items.map((item, idx) => (
                  <motion.article
                    key={item.name}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-md transition hover:shadow-xl"
                  >
                    <div className="relative h-56 overflow-hidden sm:h-64">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-obsidian/85 px-3 py-1 text-[11px] font-semibold text-gold-light backdrop-blur-sm">
                        <Ruler className="h-3 w-3 text-gold" /> {item.dimensions}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="font-serif text-2xl font-semibold text-obsidian">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-obsidian/70">
                        {item.description}
                      </p>

                      <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-obsidian/10 pt-4 text-xs sm:grid-cols-2">
                        <div className="rounded-xl bg-stone-warm/70 px-3.5 py-2.5">
                          <span className="block font-semibold tracking-wider text-obsidian/55 uppercase">
                            Core Material
                          </span>
                          <span className="mt-0.5 block font-semibold text-obsidian">
                            {item.material}
                          </span>
                        </div>
                        <div className="rounded-xl bg-stone-warm/70 px-3.5 py-2.5">
                          <span className="block font-semibold tracking-wider text-obsidian/55 uppercase">
                            Finish & Hardware
                          </span>
                          <span className="mt-0.5 block font-semibold text-obsidian">
                            {item.finish}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Materials & Exclusions Grid */}
      <section className="bg-stone-warm py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
          {/* Technical Material Specifications */}
          <div className="rounded-3xl border border-obsidian/10 bg-white p-8 shadow-sm lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-plum uppercase">
              <Layers className="h-4 w-4" /> Technical Specifications
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
              Materials & Hardware Included
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pkg.materials.map((mat) => (
                <div
                  key={mat.label}
                  className="rounded-2xl border border-obsidian/10 bg-alabaster px-4 py-3.5"
                >
                  <p className="text-[11px] font-semibold tracking-wider text-obsidian/55 uppercase">
                    {mat.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-obsidian">{mat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Exclusions / Optional Add-Ons */}
          <div className="rounded-3xl border border-obsidian/10 bg-obsidian p-8 text-alabaster shadow-sm lg:col-span-5">
            <span className="text-xs font-bold tracking-[0.2em] text-gold-light uppercase">
              Transparent Scope
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold">
              What&apos;s Excluded (Add-On Available)
            </h2>
            <ul className="mt-6 space-y-3 text-sm text-alabaster/80">
              {pkg.exclusions.map((exc) => (
                <li key={exc} className="flex items-start gap-2.5">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/10 pt-4 text-xs text-alabaster/65">
              Need electrical, painting, or civil modifications? View our{" "}
              <Link href="/services" className="font-semibold text-gold-light underline">
                In-House Services
              </Link>{" "}
              to bundle everything under one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Compare Other Packages */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.22em] text-plum uppercase">
              Compare Options
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-obsidian">
              Explore Other Packages
            </h2>
          </div>
          <Link
            href="/offers"
            className="text-xs font-bold tracking-wider text-plum uppercase hover:underline"
          >
            View All Packages →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {otherPackages.map((other) => (
            <Link
              key={other.id}
              href={`/offers/${other.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-obsidian/10 bg-white p-7 shadow-md transition hover:border-gold hover:shadow-xl"
            >
              <div>
                <span className="text-xs font-bold tracking-wider text-plum uppercase">
                  {other.tag}
                </span>
                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-semibold text-obsidian">
                    {other.name}
                  </h3>
                  <span className="font-serif text-2xl font-bold text-gold">
                    {other.offerPrice}
                  </span>
                </div>
                <p className="mt-2 text-sm text-obsidian/65">{other.summary}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-obsidian/75">
                  {other.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 text-gold" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-plum transition group-hover:translate-x-1">
                View {other.name} Details <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        defaultPackage={pkg.modalValue}
      />
    </SiteShell>
  );
}
