"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  ChevronDown,
  MapPin,
  Menu,
  X,
  ArrowRight,
  Zap,
  Paintbrush,
  Hammer,
  BedDouble,
  UtensilsCrossed,
  ChefHat,
  Sofa,
  Building2,
  Factory,
  Clock,
  Star,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import { TOP_NAV_LOCATIONS } from "@/data/siteData";

interface NavbarProps {
  onOpenEstimate: () => void;
}

interface DropdownItem {
  label: string;
  sub: string;
  href: string;
  icon: typeof MapPin;
}

interface DropdownConfig {
  heading: string;
  items: DropdownItem[];
  ctaLabel: string;
  ctaHref: string;
}

const DROPDOWNS: Record<string, DropdownConfig> = {
  Company: {
    heading: "About RA Interspace",
    items: [
      { label: "Company Overview", sub: "20+ Years Residential Legacy", href: "/company", icon: Building2 },
      { label: "Factory & Craft", sub: "350,000+ Sq. Ft. Precision", href: "/#factory", icon: Factory },
      { label: "40-Day Process", sub: "5-Step Turnkey Handover", href: "/#process", icon: Clock },
      { label: "Client Reviews", sub: "Happy Hyderabad Families", href: "/#testimonials", icon: Star },
    ],
    ctaLabel: "Contact Our Team",
    ctaHref: "/contact",
  },
  Services: {
    heading: "Residential Services",
    items: [
      { label: "Electrical Work", sub: "Wiring, LED, DB & Switchboards", href: "/services#electrical", icon: Zap },
      { label: "Painting Work", sub: "Putty, Primer & Luxury Finishes", href: "/services#painting", icon: Paintbrush },
      { label: "Woodwork & Civil", sub: "Shutters, Drawers & Teakwood", href: "/services#woodwork", icon: Hammer },
      { label: "Crockery Unit Work", sub: "Glass-Front & LED Display", href: "/services#crockery-unit-work", icon: UtensilsCrossed },
      { label: "Bedroom Interior Work", sub: "Wardrobes, Beds & Dressers", href: "/services#bedroom-interior-work", icon: BedDouble },
    ],
    ctaLabel: "See All Services",
    ctaHref: "/services",
  },
  Products: {
    heading: "Modular Rooms & Products",
    items: [
      { label: "Modular Kitchens", sub: "Island, L-Shape, Parallel, U-Shape", href: "/products/kitchen", icon: ChefHat },
      { label: "Bedroom Suites", sub: "Wardrobes, Hydraulic Beds & Dressers", href: "/products/bedroom", icon: BedDouble },
      { label: "Living Rooms", sub: "TV Consoles, Partitions & Panelling", href: "/products/living", icon: Sofa },
      { label: "Dining & Crockery", sub: "Dining Sets, Bar & Display Units", href: "/products/dining", icon: UtensilsCrossed },
    ],
    ctaLabel: "Explore All Products",
    ctaHref: "/products",
  },
  Offers: {
    heading: "Turnkey Home Packages",
    items: [
      { label: "RA Essential (2BHK)", sub: "Smart Modular Woodwork Package", href: "/offers", icon: Sparkles },
      { label: "RA Signature (3BHK)", sub: "Most Popular Detailed Package", href: "/offers", icon: Star },
      { label: "RA Royale (3BHK / Villa)", sub: "Luxury Turnkey Beautification", href: "/offers", icon: Building2 },
      { label: "Package FAQs", sub: "Warranty, Timeline & Custom Scope", href: "/offers", icon: HelpCircle },
    ],
    ctaLabel: "View All Offers",
    ctaHref: "/offers",
  },
  Locations: {
    heading: "Top Hyderabad Zones",
    items: TOP_NAV_LOCATIONS.map((loc) => ({
      label: loc.name,
      sub: loc.area,
      href: "/location/hyderabad",
      icon: MapPin,
    })),
    ctaLabel: "See All Locations",
    ctaHref: "/locations",
  },
};

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Company", href: "/company" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Offers", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({ onOpenEstimate }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = scrolled || !isHome;

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Top Regional Utility Bar */}
      <div className="bg-obsidian px-4 py-1.5 text-[11px] text-alabaster/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-2 tracking-wider uppercase">
            <Link
              href="/location/hyderabad"
              className="font-semibold text-gold-light transition hover:text-gold"
            >
              Hyderabad &amp; All Telangana
            </Link>
            <span className="hidden text-gold/40 sm:inline">•</span>
            <span className="hidden text-alabaster/65 sm:inline">
              Turnkey Residential Home Interiors
            </span>
          </div>

          <a
            href="tel:+918374897487"
            className="flex items-center gap-1.5 rounded-full border border-gold/40 bg-obsidian-soft px-3.5 py-0.5 text-[11px] font-semibold tracking-wider text-gold-light uppercase transition hover:border-gold hover:bg-gold/10"
          >
            <Phone className="h-3 w-3" />
            Call Now: +91 83748 97487
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary Navigation"
        className={`transition-all duration-300 ${
          solidHeader
            ? "border-b border-obsidian/10 bg-alabaster/95 py-3 shadow-md backdrop-blur-md"
            : "bg-gradient-to-b from-obsidian/85 to-transparent py-4 text-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/60 bg-obsidian text-sm font-bold tracking-wider text-gold">
              RA
            </div>
            <div>
              <span
                className={`block font-serif text-lg font-bold tracking-wider ${
                  solidHeader ? "text-obsidian" : "text-white"
                }`}
              >
                RA INTERSPACE
              </span>
              <span className="block text-[9px] tracking-[0.25em] text-gold uppercase">
                Bespoke Interiors
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-5 lg:flex">
            {NAV_LINKS.map((link) => {
              const dropdown = DROPDOWNS[link.label];
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : link.label === "Locations" && pathname.startsWith("/location")
                    ? true
                    : pathname.startsWith(link.href);

              if (dropdown) {
                return (
                  <div
                    key={link.label}
                    className="relative py-1"
                    onMouseEnter={() => setOpenMenu(link.label)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1 text-xs font-semibold tracking-[0.12em] uppercase transition hover:text-gold ${
                        active
                          ? "text-gold"
                          : solidHeader
                            ? "text-obsidian/80"
                            : "text-white/90"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          openMenu === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    {openMenu === link.label && (
                      <div className="absolute left-0 top-full pt-2">
                        <div className="w-72 overflow-hidden rounded-2xl border border-gold/25 bg-obsidian-soft p-2 text-alabaster shadow-2xl">
                          <div className="px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                            {dropdown.heading}
                          </div>
                          {dropdown.items.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setOpenMenu(null)}
                                className="flex items-start gap-2.5 rounded-xl px-3 py-2 text-xs transition hover:bg-white/10 hover:text-gold"
                              >
                                <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                                <span className="flex flex-col">
                                  <span className="font-semibold">{item.label}</span>
                                  <span className="text-[10px] text-alabaster/55">
                                    {item.sub}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                          <div className="mt-1 border-t border-white/10 pt-1">
                            <Link
                              href={dropdown.ctaHref}
                              onClick={() => setOpenMenu(null)}
                              className="flex items-center justify-between rounded-xl bg-plum/25 px-3 py-2.5 text-xs font-bold tracking-wider text-gold-light uppercase transition hover:bg-plum hover:text-white"
                            >
                              <span>{dropdown.ctaLabel}</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs font-semibold tracking-[0.12em] uppercase transition hover:text-gold ${
                    active
                      ? "text-gold"
                      : solidHeader
                        ? "text-obsidian/80"
                        : "text-white/90"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenEstimate}
              className="rounded-full bg-plum px-5 py-2 text-xs font-semibold tracking-wider text-white uppercase shadow-md shadow-plum/25 transition hover:bg-plum-light cursor-pointer"
            >
              Free Estimate
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
              className={`rounded-lg p-2 lg:hidden cursor-pointer ${
                solidHeader ? "text-obsidian" : "text-white"
              }`}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-obsidian/10 bg-alabaster px-6 py-4 text-obsidian lg:hidden">
            <div className="flex flex-col space-y-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-semibold tracking-wider uppercase hover:text-plum"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
