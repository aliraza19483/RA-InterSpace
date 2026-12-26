import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, MessageCircle, ArrowRight, Phone } from "lucide-react";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Thank You",
  description:
    "Your free interior design consultation request has been received by RA Interspace.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; pkg?: string }>;
}) {
  const { ref, pkg } = await searchParams;
  const waText = encodeURIComponent(
    `Hello RA Interspace! I just booked a free consultation${ref ? ` (Ref: ${ref})` : ""}${pkg ? ` for ${pkg}` : ""}.`
  );

  return (
    <SiteShell>
      <section className="mx-auto flex min-h-[78vh] max-w-2xl flex-col items-center justify-center px-4 pt-36 pb-20 text-center sm:px-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <CheckCircle2 className="h-11 w-11 text-emerald-600" />
        </div>

        <span className="mt-6 text-xs font-bold tracking-[0.22em] text-plum uppercase">
          Consultation Confirmed
        </span>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-obsidian sm:text-5xl">
          Thank You!
        </h1>

        {ref && (
          <p className="mt-3 rounded-full border border-gold/40 bg-stone-warm px-4 py-1 font-mono text-xs font-semibold text-obsidian">
            Reference ID: {ref}
          </p>
        )}

        <p className="mt-4 max-w-lg text-sm leading-relaxed text-obsidian/75 sm:text-base">
          We have received your request{pkg ? ` for ${pkg}` : ""}. Our senior interior design
          architect will contact you shortly with a customized estimate and 40-day execution plan.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`https://wa.me/918374897487?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </a>
          <a
            href="tel:+918374897487"
            className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-white px-6 py-3 text-sm font-semibold text-obsidian transition hover:border-plum hover:text-plum"
          >
            <Phone className="h-4 w-4" /> Call +91 83748 97487
          </a>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-5 border-t border-obsidian/10 pt-6 text-xs font-semibold text-plum">
          <Link href="/services" className="inline-flex items-center gap-1 hover:underline">
            Explore Services <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/gallery" className="inline-flex items-center gap-1 hover:underline">
            View Gallery <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link href="/" className="inline-flex items-center gap-1 hover:underline">
            Back to Home <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
