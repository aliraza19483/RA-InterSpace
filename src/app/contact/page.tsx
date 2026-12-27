"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import EnquiryForm from "@/components/EnquiryForm";
import { BORABANDA_ADDRESS } from "@/data/hyderabadAreas";

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase">
            Get In Touch
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-6xl">
            Contact RA Interspace
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            Share your home details in 3 quick steps for a free consultation &amp; site
            measurement across Hyderabad.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* 3-Step Arched Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>

          {/* Direct Directory */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl border border-obsidian/10 bg-stone-warm p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-obsidian">
                Direct Helpline &amp; Hub
              </h2>
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-plum" />
                  <p className="leading-relaxed text-obsidian/80">{BORABANDA_ADDRESS}</p>
                </div>
                <a
                  href="tel:+918374897487"
                  className="flex items-center gap-3 font-semibold text-plum hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0" /> +91 83748 97487
                </a>
                <a
                  href="mailto:enquiry@rainterspace.com"
                  className="flex items-center gap-3 font-semibold text-obsidian hover:text-plum"
                >
                  <Mail className="h-4 w-4 shrink-0 text-plum" /> enquiry@rainterspace.com
                </a>
                <a
                  href="https://wa.me/918374897487"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-semibold text-emerald-700 hover:underline"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" /> WhatsApp: +91 83748 97487
                </a>
              </div>
              <div className="mt-6 border-t border-obsidian/10 pt-4 text-xs text-obsidian/65">
                Looking for commercial office or showroom fit-outs? Visit{" "}
                <a
                  href="https://racontractor.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-plum underline"
                >
                  RA Contractor (racontractor.in) →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
