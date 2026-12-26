"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, Mail, MessageCircle } from "lucide-react";
import Navbar from "./Navbar";
import EstimateModal from "./EstimateModal";
import { REGIONS } from "@/data/siteData";

interface SiteShellProps {
  children: React.ReactNode;
}

export default function SiteShell({ children }: SiteShellProps) {
  const [estimateOpen, setEstimateOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-alabaster text-obsidian">
      <Navbar onOpenEstimate={() => setEstimateOpen(true)} />

      {children}

      {/* Floating Conversion Bar */}
      <div className="fixed right-3 bottom-24 z-30 flex flex-col gap-2.5 sm:right-5">
        <a
          href="https://wa.me/918374897487"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition hover:scale-105"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <a
          href="mailto:enquiry@rainterspace.com"
          aria-label="Send Email"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-obsidian text-gold shadow-lg transition hover:scale-105"
        >
          <Mail className="h-5 w-5" />
        </a>
        <button
          onClick={() => setEstimateOpen(true)}
          aria-label="Get Free Estimate"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-plum text-white shadow-lg transition hover:scale-105 cursor-pointer"
        >
          <Calculator className="h-5 w-5" />
        </button>
      </div>

      {/* Footer */}
      <footer id="footer" className="bg-obsidian pt-16 pb-8 text-alabaster/80">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/60 text-sm font-bold text-gold">
                RA
              </div>
              <span className="font-serif text-lg font-bold tracking-wider text-white">
                RA INTERSPACE
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-alabaster/65">
              100% customized turnkey home interiors with own-factory precision, 40-day handover,
              and 10-year structural warranty.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Hyderabad &amp; Telangana
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/location/borabanda" className="hover:text-gold">
                  Borabanda Head Hub (500114)
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-gold">
                  All 23 Hyderabad Service Areas
                </Link>
              </li>
              <li>
                <a
                  href="https://racontractor.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-alabaster/70 hover:text-gold"
                >
                  Commercial? RA Contractor →
                </a>
              </li>
              <li>
                <a href="tel:+918374897487" className="font-semibold text-gold-light hover:underline">
                  +91 83748 97487
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-gold">
                  Electrical, Painting &amp; Woodwork
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-gold">
                  Modular Kitchens & Wardrobes
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold">
                  Project Gallery
                </Link>
              </li>
              <li>
                <Link href="/company" className="hover:text-gold">
                  About RA Interspace
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-gold">
                  Design & Cost Guides
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] text-gold uppercase">
              Get Started
            </h4>
            <p className="mt-4 text-sm text-alabaster/65">
              Book a free 3D design consultation at your nearest RA Interspace showroom.
            </p>
            <button
              onClick={() => setEstimateOpen(true)}
              className="mt-4 rounded-full bg-gold px-6 py-2.5 text-xs font-bold tracking-wider text-obsidian uppercase transition hover:bg-gold-light cursor-pointer"
            >
              Book Free Consultation
            </button>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-4 pt-6 text-xs text-alabaster/50 sm:flex-row sm:px-6">
          <p>© 2025 RA Interspace Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </footer>

      <EstimateModal isOpen={estimateOpen} onClose={() => setEstimateOpen(false)} />
    </div>
  );
}
