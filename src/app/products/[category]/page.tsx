"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import EstimateModal from "@/components/EstimateModal";
import { ROOM_CATEGORIES } from "@/data/siteData";

export default function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = use(params);
  const room = ROOM_CATEGORIES.find((r) => r.slug === category);
  const [estimateOpen, setEstimateOpen] = useState(false);

  if (!room) {
    notFound();
  }

  return (
    <SiteShell>
      {/* Breadcrumb + Hero */}
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-alabaster">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-xs tracking-wider text-alabaster/60 uppercase">
            <Link href="/" className="hover:text-gold">
              RA Interspace
            </Link>{" "}
            /{" "}
            <Link href="/products" className="hover:text-gold">
              Products
            </Link>{" "}
            / <span className="text-gold">{room.title}</span>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold tracking-[0.22em] text-gold uppercase">
                {room.subtitle}
              </span>
              <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
                {room.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-alabaster/75">
                {room.description}
              </p>
              <button
                onClick={() => setEstimateOpen(true)}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-plum px-7 py-3 text-sm font-semibold text-white transition hover:bg-plum-light cursor-pointer"
              >
                Talk to Our Design Expert <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gold/25 shadow-2xl">
              <img
                src={room.image}
                alt={room.title}
                className="h-[340px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Layouts / Variants */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-serif text-3xl font-semibold text-obsidian">
          Available Layouts & Configurations
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {room.variants.map((v) => (
            <div
              key={v.name}
              className="rounded-2xl border border-obsidian/10 bg-white p-6 shadow-sm transition hover:border-gold hover:shadow-lg"
            >
              <CheckCircle2 className="h-6 w-6 text-plum" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-obsidian">{v.name}</h3>
              <p className="mt-2 text-sm text-obsidian/70">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Switch Category Links */}
        <div className="mt-14 border-t border-obsidian/10 pt-8">
          <p className="text-xs font-bold tracking-[0.2em] text-obsidian/60 uppercase">
            Explore Other Categories
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {ROOM_CATEGORIES.map((r) => (
              <Link
                key={r.slug}
                href={`/products/${r.slug}`}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                  r.slug === room.slug
                    ? "bg-plum text-white"
                    : "border border-obsidian/15 bg-white text-obsidian hover:border-plum"
                }`}
              >
                {r.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        defaultPackage={room.title}
      />
    </SiteShell>
  );
}
