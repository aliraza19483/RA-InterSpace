"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import EstimateModal from "@/components/EstimateModal";
import {
  BORABANDA_ADDRESS,
  HYDERABAD_AREAS,
  type HyderabadArea,
} from "@/data/hyderabadAreas";
import { ROOM_CATEGORIES } from "@/data/siteData";

interface AreaPageClientProps {
  area: HyderabadArea;
}

export default function AreaPageClient({ area }: AreaPageClientProps) {
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const nearbyAreas = HYDERABAD_AREAS.filter((a) => a.slug !== area.slug).slice(0, 8);

  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            href="/locations"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-gold-light uppercase hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Hyderabad Areas
          </Link>

          <div className="mt-5 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
              <Sparkles className="h-3.5 w-3.5 text-gold" /> {area.zone} • {area.pincode}
            </span>
            <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
              Home Interior Designers in {area.name}, Hyderabad
            </h1>
            <p className="mt-4 text-base leading-relaxed text-alabaster/80">
              {area.summary}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => setEstimateOpen(true)}
              className="rounded-full bg-plum px-7 py-3 text-sm font-semibold text-white transition hover:bg-plum-light cursor-pointer"
            >
              Book Free {area.name} Site Visit →
            </button>
            <a
              href="tel:+918374897487"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold-light transition hover:bg-gold/10"
            >
              <Phone className="h-4 w-4" /> +91 83748 97487
            </a>
          </div>
        </div>
      </section>

      {/* Local Highlights + Office Hub */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-obsidian/10 bg-white p-8 shadow-md lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-plum uppercase">
              <Building2 className="h-4 w-4 text-gold" /> Local Residential Expertise
            </div>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
              Tailored for {area.name} Homes
            </h2>
            <p className="mt-3 text-sm text-obsidian/75">
              <span className="font-semibold text-obsidian">Home Types:</span> {area.homeTypes}
            </p>
            <p className="mt-1.5 text-sm text-obsidian/75">
              <span className="font-semibold text-obsidian">Key Localities &amp; Communities:</span>{" "}
              {area.communities}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-obsidian/10 pt-5 sm:grid-cols-2">
              {area.popularWorks.map((work) => (
                <div
                  key={work}
                  className="flex items-center gap-2 rounded-xl bg-stone-warm/70 px-4 py-3 text-sm font-medium text-obsidian"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-plum" />
                  <span>{work}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-gold/30 bg-obsidian p-8 text-alabaster lg:col-span-5">
            <div>
              <MapPin className="h-8 w-8 text-gold" />
              <h3 className="mt-4 font-serif text-2xl font-semibold">
                Head Hub • Borabanda, Hyderabad
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-alabaster/75">
                {BORABANDA_ADDRESS}
              </p>
              <p className="mt-4 inline-block rounded-full bg-gold/15 px-3.5 py-1 text-xs font-semibold text-gold-light">
                {area.distanceFromHub}
              </p>
            </div>
            <div className="mt-6 border-t border-white/10 pt-4 text-xs text-alabaster/65">
              Need commercial office or showroom fit-outs in {area.name}? Visit{" "}
              <a
                href="https://racontractor.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gold-light underline"
              >
                RA Contractor (Commercial) →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Real Executed Photos Strip */}
      <section className="bg-stone-warm py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.22em] text-plum uppercase">
                Real Executed Work
              </span>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-obsidian">
                Recent Residential Projects
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-xs font-bold tracking-wider text-plum uppercase hover:underline"
            >
              View Full Gallery →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {area.galleryImages.map((img, i) => (
              <div
                key={img}
                className="overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-md"
              >
                <img
                  src={img}
                  alt={`RA Interspace residential project near ${area.name} Hyderabad #${i + 1}`}
                  className="h-60 w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {ROOM_CATEGORIES.map((room) => (
              <Link
                key={room.slug}
                href={`/products/${room.slug}`}
                className="rounded-full bg-white px-5 py-2 text-xs font-semibold text-obsidian shadow-sm transition hover:bg-plum hover:text-white"
              >
                {room.title}
              </Link>
            ))}
            <Link
              href="/services"
              className="rounded-full border border-plum px-5 py-2 text-xs font-semibold text-plum transition hover:bg-plum hover:text-white"
            >
              Electrical, Painting &amp; Civil →
            </Link>
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="text-center font-serif text-3xl font-semibold text-obsidian">
          FAQs — Home Interiors in {area.name}
        </h2>
        <div className="mt-7 space-y-3">
          {area.faqs.map((faq, idx) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-obsidian/10 bg-white px-6 py-4 shadow-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-obsidian cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${openFaq === idx ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === idx && (
                <p className="mt-3 text-sm leading-relaxed text-obsidian/70">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Nearby Hyderabad Areas (Internal Linking) */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-serif text-2xl font-semibold text-obsidian">
          Nearby Service Areas in Hyderabad
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {nearbyAreas.map((nearby) => (
            <Link
              key={nearby.slug}
              href={`/location/${nearby.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-obsidian/10 bg-white px-4 py-3.5 text-sm font-semibold text-obsidian shadow-sm transition hover:border-gold hover:text-plum"
            >
              <span>{nearby.name}</span>
              <ArrowRight className="h-3.5 w-3.5 text-gold transition group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        defaultPackage={`Residential Inquiry — ${area.name}, Hyderabad`}
      />
    </SiteShell>
  );
}
