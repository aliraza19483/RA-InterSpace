"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Search, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import EstimateModal from "@/components/EstimateModal";
import { ALL_TELANGANA_LOCATIONS } from "@/data/siteData";

export default function AllLocationsPage() {
  const [query, setQuery] = useState("");
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState("Hyderabad (Central / Jubilee Hills)");

  const filteredGroups = ALL_TELANGANA_LOCATIONS.map((group) => ({
    ...group,
    areas: group.areas.filter((area) =>
      area.toLowerCase().includes(query.trim().toLowerCase())
    ),
  })).filter((g) => g.areas.length > 0);

  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> All Service Locations
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
            Hyderabad &amp; Telangana Locations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            100% residential modular kitchens, wardrobes, and turnkey home interiors across every
            major corridor in Hyderabad and Telangana.
          </p>

          {/* Search Filter */}
          <div className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full border border-gold/30 bg-obsidian-soft px-4 py-2.5">
            <Search className="h-4 w-4 text-gold" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your colony or area (e.g. Kokapet, Kompally)..."
              className="w-full bg-transparent text-sm text-white placeholder:text-alabaster/45 outline-none"
            />
          </div>
        </div>
      </section>

      {/* Grouped Locations Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="space-y-12">
          {filteredGroups.map((group) => (
            <div key={group.group}>
              <h2 className="border-b border-obsidian/10 pb-3 font-serif text-2xl font-semibold text-obsidian sm:text-3xl">
                {group.group}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {group.areas.map((area) => (
                  <button
                    key={area}
                    onClick={() => {
                      setSelectedArea(area);
                      setEstimateOpen(true);
                    }}
                    className="group flex items-center justify-between rounded-2xl border border-obsidian/10 bg-white px-5 py-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-gold hover:shadow-lg cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-obsidian group-hover:text-plum">
                      <MapPin className="h-4 w-4 shrink-0 text-plum" />
                      {area}
                    </span>
                    <span className="text-[11px] font-bold text-gold uppercase opacity-0 transition group-hover:opacity-100">
                      Quote →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          {filteredGroups.length === 0 && (
            <div className="py-12 text-center text-sm text-obsidian/65">
              No matching location found for &ldquo;{query}&rdquo;.{" "}
              <button
                onClick={() => setQuery("")}
                className="font-semibold text-plum underline cursor-pointer"
              >
                Show all locations
              </button>
            </div>
          )}
        </div>

        {/* Link to Detailed Hyderabad Zones */}
        <div className="mt-14 rounded-3xl border border-gold/30 bg-stone-warm p-8 text-center">
          <h3 className="font-serif text-2xl font-semibold text-obsidian">
            Looking for Gated Community Packages in Hyderabad?
          </h3>
          <p className="mt-2 text-sm text-obsidian/70">
            Explore our dedicated Hyderabad Experience Centre &amp; residential hotspot guide.
          </p>
          <Link
            href="/location/hyderabad"
            className="mt-5 inline-block rounded-full bg-plum px-7 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-plum-light"
          >
            View Hyderabad Hotspots →
          </Link>
        </div>
      </section>

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        defaultPackage={`Residential Inquiry — ${selectedArea}`}
      />
    </SiteShell>
  );
}
