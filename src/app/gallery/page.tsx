"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SiteShell from "@/components/SiteShell";
import { GALLERY_ITEMS, ROOM_CATEGORIES } from "@/data/siteData";

const FILTERS = ["All", "Kitchen", "Bedroom", "Living", "Dining", "Partition", "Pooja", "Bathroom"];

const CATEGORY_HREF: Record<string, string> = {
  Kitchen: "/products/kitchen",
  Bedroom: "/products/bedroom",
  Living: "/products/living",
  Dining: "/products/dining",
  Partition: "/services#woodwork",
  Pooja: "/services#woodwork",
  Bathroom: "/services",
};

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <SiteShell>
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase">
            Completed Residences
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-6xl">
            Interior Design Gallery
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            Real residences executed by RA Interspace across India with factory-finished precision.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                filter === f
                  ? "bg-plum text-white shadow-md"
                  : "border border-obsidian/15 bg-white text-obsidian/80 hover:border-plum"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="group overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-md"
            >
              <Link href={CATEGORY_HREF[item.category] || "/services"} className="block">
                <div className="h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={640}
                    height={420}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold tracking-wider text-plum uppercase">
                    {item.category} • {item.city}
                  </span>
                  <h2 className="mt-1 font-serif text-xl font-semibold text-obsidian group-hover:text-plum">
                    {item.title}
                  </h2>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Cross-Link Strip to Products & Services */}
        <div className="mt-16 rounded-3xl border border-gold/30 bg-stone-warm p-8 text-center">
          <span className="text-xs font-bold tracking-[0.22em] text-plum uppercase">
            Explore More
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian">
            Love These Designs? Explore Rooms &amp; Services
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {ROOM_CATEGORIES.map((room) => (
              <Link
                key={room.slug}
                href={`/products/${room.slug}`}
                className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-obsidian shadow-sm transition hover:bg-plum hover:text-white"
              >
                {room.title}
              </Link>
            ))}
            <Link
              href="/services"
              className="rounded-full border border-plum px-6 py-2.5 text-sm font-semibold text-plum transition hover:bg-plum hover:text-white"
            >
              Electrical, Painting &amp; Civil →
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
