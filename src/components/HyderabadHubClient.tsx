"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, MapPin, Phone, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import EstimateModal from "@/components/EstimateModal";
import { ROOM_CATEGORIES, HYDERABAD_RESIDENTIAL_ZONES } from "@/data/siteData";
import { BORABANDA_ADDRESS, HYDERABAD_AREAS } from "@/data/hyderabadAreas";

interface HyderabadHubClientProps {
  region: {
    name: string;
    slug: string;
    phone: string;
    address: string;
    areas: string;
  };
}

export default function HyderabadHubClient({ region }: HyderabadHubClientProps) {
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState("3BHK Full Home Interior");

  return (
    <SiteShell>
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> 100% Residential • Hyderabad &amp; Telangana
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
            Residential Interior Designers in {region.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-alabaster/75">
            Headquartered in Borabanda, RA Interspace delivers 100% customized modular kitchens,
            wardrobes, and turnkey home interiors across all of Hyderabad &amp; Telangana with
            40-day handover.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => {
                setSelectedPkg("3BHK Full Home Interior");
                setEstimateOpen(true);
              }}
              className="rounded-full bg-plum px-7 py-3 text-sm font-semibold text-white transition hover:bg-plum-light cursor-pointer"
            >
              Book Free Hyderabad Consultation →
            </button>
            <a
              href={`tel:${region.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-gold-light transition hover:bg-gold/10"
            >
              <Phone className="h-4 w-4" />
              {region.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-obsidian/10 bg-white p-8 shadow-lg">
            <MapPin className="h-8 w-8 text-plum" />
            <h2 className="mt-4 font-serif text-2xl font-semibold text-obsidian">
              Borabanda Head Hub • Hyderabad
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-obsidian/75">{BORABANDA_ADDRESS}</p>
            <p className="mt-4 text-sm font-semibold text-plum">Direct Phone: {region.phone}</p>
          </div>

          <div className="rounded-3xl border border-obsidian/10 bg-stone-warm p-8">
            <h2 className="font-serif text-2xl font-semibold text-obsidian">
              Telangana Residential Coverage
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-obsidian/75">{region.areas}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {ROOM_CATEGORIES.map((room) => (
                <Link
                  key={room.slug}
                  href={`/products/${room.slug}`}
                  className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-obsidian transition hover:bg-plum hover:text-white"
                >
                  {room.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* All 23 Indexed Hyderabad Area Pages */}
        <div className="mt-16">
          <div className="text-center">
            <span className="text-xs font-bold tracking-[0.22em] text-plum uppercase">
              Explore By Locality
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              {HYDERABAD_AREAS.length} Hyderabad Service Areas
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {HYDERABAD_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/location/${area.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-obsidian/10 bg-white px-4 py-3.5 text-sm font-semibold text-obsidian shadow-sm transition hover:border-gold hover:text-plum"
              >
                <span>{area.name}</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold transition group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Hyderabad Residential Micro-Markets */}
        <div className="mt-16">
          <div className="text-center">
            <span className="text-xs font-bold tracking-[0.22em] text-plum uppercase">
              Possession-Ready Homes &amp; Villas
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              Top Residential Zones We Serve in Hyderabad
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {HYDERABAD_RESIDENTIAL_ZONES.map((item) => (
              <div
                key={item.zone}
                className="flex flex-col justify-between rounded-3xl border border-obsidian/10 bg-white p-7 shadow-md transition hover:border-gold hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-plum/10 px-3 py-1 text-[11px] font-bold tracking-wider text-plum uppercase">
                      {item.tag}
                    </span>
                    <Building2 className="h-5 w-5 text-gold" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-obsidian">
                    {item.zone}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-plum">{item.homeTypes}</p>
                  <p className="mt-3 text-sm text-obsidian/70">
                    <span className="font-semibold text-obsidian">Key Communities:</span>{" "}
                    {item.communities}
                  </p>
                  <p className="mt-2 text-sm text-obsidian/70">
                    <span className="font-semibold text-obsidian">Popular Scope:</span>{" "}
                    {item.highlight}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-obsidian/10 pt-4">
                  <span className="text-xs font-semibold text-obsidian/60">
                    Best Fit: <span className="text-obsidian">{item.recommendedPackage}</span>
                  </span>
                  <button
                    onClick={() => {
                      setSelectedPkg(item.recommendedPackage);
                      setEstimateOpen(true);
                    }}
                    className="rounded-full bg-obsidian px-4 py-2 text-xs font-semibold text-gold-light transition hover:bg-plum hover:text-white cursor-pointer"
                  >
                    Get Zone Quote →
                  </button>
                </div>
              </div>
            ))}
          </div>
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
