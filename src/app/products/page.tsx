import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { ROOM_CATEGORIES } from "@/data/siteData";

export default function ProductsIndexPage() {
  return (
    <SiteShell>
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase">
            100% Custom-Made
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-6xl">
            Modular Products & Rooms
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            Explore factory-finished modular kitchens, wardrobes, living consoles, and dining
            suites tailored to your space.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {ROOM_CATEGORIES.map((room) => (
            <Link
              key={room.id}
              href={`/products/${room.slug}`}
              className="group overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <span className="text-xs font-bold tracking-[0.2em] text-plum uppercase">
                  {room.subtitle}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-obsidian">
                  {room.title}
                </h2>
                <p className="mt-2 text-sm text-obsidian/70">{room.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-plum uppercase">
                  Explore Layouts <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
