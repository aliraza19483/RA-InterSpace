"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Search, Sparkles } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { HYDERABAD_AREAS, BORABANDA_ADDRESS } from "@/data/hyderabadAreas";

export default function AllLocationsPage() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filteredAreas = HYDERABAD_AREAS.filter(
    (area) =>
      area.name.toLowerCase().includes(q) ||
      area.zone.toLowerCase().includes(q) ||
      area.communities.toLowerCase().includes(q) ||
      area.pincode.includes(q)
  );

  // Group filtered areas by zone
  const grouped = filteredAreas.reduce<Record<string, typeof HYDERABAD_AREAS>>((acc, area) => {
    if (!acc[area.zone]) acc[area.zone] = [];
    acc[area.zone].push(area);
    return acc;
  }, {});

  return (
    <SiteShell>
      {/* Hero */}
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-4 py-1 text-xs font-semibold tracking-[0.22em] text-gold-light uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> {HYDERABAD_AREAS.length} Hyderabad Service Areas
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-6xl">
            Hyderabad &amp; Telangana Locations
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            100% residential modular kitchens, wardrobes, and turnkey home interiors delivered from
            our Borabanda hub across every major corridor in Hyderabad.
          </p>

          {/* Search Filter */}
          <div className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full border border-gold/30 bg-obsidian-soft px-4 py-2.5">
            <Search className="h-4 w-4 text-gold" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search area, community or pincode (e.g. Kokapet, 500114)..."
              className="w-full bg-transparent text-sm text-white placeholder:text-alabaster/45 outline-none"
            />
          </div>
        </div>
      </section>

      {/* Indexable Area Links Grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="space-y-12">
          {Object.entries(grouped).map(([zone, areas]) => (
            <div key={zone}>
              <h2 className="border-b border-obsidian/10 pb-3 font-serif text-2xl font-semibold text-obsidian sm:text-3xl">
                {zone}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {areas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/location/${area.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-obsidian/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-gold hover:shadow-lg"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex items-center gap-2 text-sm font-semibold text-obsidian group-hover:text-plum">
                        <MapPin className="h-4 w-4 shrink-0 text-plum" />
                        {area.name}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-gold transition group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-2 line-clamp-1 text-[11px] text-obsidian/55">
                      {area.pincode} • {area.distanceFromHub}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {filteredAreas.length === 0 && (
            <div className="py-12 text-center text-sm text-obsidian/65">
              No matching location found for &ldquo;{query}&rdquo;.{" "}
              <button
                onClick={() => setQuery("")}
                className="font-semibold text-plum underline cursor-pointer"
              >
                Show all {HYDERABAD_AREAS.length} areas
              </button>
            </div>
          )}
        </div>

        {/* Borabanda Hub & Commercial Cross-Link */}
        <div className="mt-14 rounded-3xl border border-gold/30 bg-stone-warm p-8 text-center">
          <h3 className="font-serif text-2xl font-semibold text-obsidian">
            Head Hub: Borabanda, Hyderabad
          </h3>
          <p className="mt-2 text-sm text-obsidian/70">{BORABANDA_ADDRESS}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/location/hyderabad"
              className="rounded-full bg-plum px-7 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-plum-light"
            >
              View Hyderabad Hub →
            </Link>
            <a
              href="https://racontractor.in"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-obsidian/20 bg-white px-6 py-2.5 text-xs font-semibold tracking-wider text-obsidian uppercase transition hover:border-plum hover:text-plum"
            >
              Commercial? Visit racontractor.in →
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
