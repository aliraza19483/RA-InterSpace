"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Factory,
  Mail,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
  Calculator,
} from "lucide-react";
import Navbar from "./Navbar";
import EstimateModal from "./EstimateModal";
import EnquiryForm from "./EnquiryForm";
import {
  HERO_SLIDES,
  USP_STATS,
  ROOM_CATEGORIES,
  PROCESS_STEPS,
  GALLERY_ITEMS,
  BLOG_POSTS,
  TESTIMONIALS,
  OFFER_FAQS,
  REGIONS,
} from "@/data/siteData";
import { HYDERABAD_AREAS } from "@/data/hyderabadAreas";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function LandingPage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeRoom, setActiveRoom] = useState(ROOM_CATEGORIES[0]);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [estimateOpen, setEstimateOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("3BHK Full Home Interior");

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const openEstimateWithPackage = (pkgName: string) => {
    setSelectedPackage(pkgName);
    setEstimateOpen(true);
  };

  const currentSlide = HERO_SLIDES[heroIndex];

  return (
    <div className="relative min-h-screen bg-alabaster text-obsidian">
      <Navbar onOpenEstimate={() => openEstimateWithPackage("3BHK Full Home Interior")} />

      {/* 1. ANIMATED HERO CAROUSEL */}
      <section
        id="hero"
        className="relative flex min-h-[92vh] items-center overflow-hidden bg-obsidian pt-24 text-white"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              width={1440}
              height={810}
              fetchPriority={heroIndex === 0 ? "high" : "auto"}
              decoding="sync"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/65 to-obsidian/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/40" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-obsidian/60 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-gold-light uppercase backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                {currentSlide.eyebrow}
              </span>

              <h1 className="mt-6 font-serif text-4xl leading-[1.12] font-semibold sm:text-6xl">
                {currentSlide.title}{" "}
                <span className="bg-gradient-to-r from-gold-light to-gold bg-clip-text text-transparent">
                  {currentSlide.highlight}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-alabaster/80 sm:text-lg">
                {currentSlide.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openEstimateWithPackage("3BHK Full Home Interior")}
                  className="group inline-flex items-center gap-2 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-xl shadow-plum/30 transition hover:bg-plum-light cursor-pointer"
                >
                  Get Free Estimate
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <a
                  href="#rooms"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition hover:border-gold hover:bg-gold/10"
                >
                  Explore Rooms
                </a>
                <span className="rounded-full border border-gold/30 bg-obsidian/70 px-4 py-2 text-xs font-medium tracking-wider text-gold-light uppercase">
                  {currentSlide.badge}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Controls */}
          <div className="mt-12 flex items-center gap-3">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setHeroIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === heroIndex ? "w-10 bg-gold" : "w-4 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. USP / STAT STRIP */}
      <section className="relative z-20 -mt-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-gold/25 bg-obsidian-soft p-5 text-white shadow-2xl sm:grid-cols-3 lg:grid-cols-5">
          {USP_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx * 0.06}
              className="flex flex-col items-center rounded-xl border border-white/5 bg-white/[0.03] px-3 py-4 text-center transition hover:border-gold/40"
            >
              <span className="font-serif text-xl font-bold text-gold-light sm:text-2xl">
                {stat.value}
              </span>
              <span className="mt-1 text-[11px] font-medium tracking-wider text-alabaster/75 uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. WHAT WE DO — INTERACTIVE ROOM SHOWCASE */}
      <section id="rooms" className="bg-stone-warm py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.25em] text-plum uppercase">
                What We Do
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-5xl">
                100% Custom-Made Rooms
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {ROOM_CATEGORIES.map((room) => (
                <button
                  key={room.id}
                  onClick={() => setActiveRoom(room)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                    activeRoom.id === room.id
                      ? "bg-plum text-white shadow-md"
                      : "bg-white text-obsidian/75 hover:bg-obsidian/5"
                  }`}
                >
                  {room.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoom.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="overflow-hidden rounded-3xl border border-obsidian/10 shadow-2xl"
                >
                  <img
                    src={activeRoom.image}
                    alt={activeRoom.title}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="h-[340px] w-full object-cover sm:h-[440px]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoom.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="text-xs font-bold tracking-[0.2em] text-plum uppercase">
                    {activeRoom.subtitle}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl font-semibold text-obsidian">
                    {activeRoom.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-obsidian/70">
                    {activeRoom.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button
                      onClick={() => openEstimateWithPackage(activeRoom.title)}
                      className="rounded-full bg-obsidian px-6 py-3 text-sm font-semibold text-white transition hover:bg-plum cursor-pointer"
                    >
                      Talk to Design Consultant →
                    </button>
                    <Link
                      href={`/products/${activeRoom.slug}`}
                      className="rounded-full border border-obsidian/20 bg-white px-6 py-3 text-sm font-semibold text-obsidian transition hover:border-plum hover:text-plum"
                    >
                      Explore {activeRoom.title}
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 5-STEP 40-DAY PROCESS TIMELINE */}
      <section id="process" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-plum uppercase">
            Streamlined Execution
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-5xl">
            Project Completion in 40 Working Days*
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-5">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx * 0.08}
              className="group relative rounded-2xl border border-obsidian/10 bg-white p-6 shadow-sm transition hover:border-gold hover:shadow-xl"
            >
              <span className="font-serif text-4xl font-bold text-gold/40 transition group-hover:text-plum">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-obsidian">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-obsidian/65">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. FACTORY & CRAFT */}
      <section
        id="factory"
        className="relative overflow-hidden bg-obsidian bg-arch-grid py-20 text-alabaster"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-gold uppercase">
              <Factory className="h-4 w-4" /> In-House Craftsmanship &amp; Quality
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl">
              Skilled Teams, Branded Materials &amp; Daily Supervision
            </h2>
            <p className="mt-5 text-base leading-relaxed text-alabaster/75">
              Every RA Interspace wardrobe, kitchen cabinet, and wall panel is executed on-site by
              our experienced in-house carpenters, electricians, and painters using IS:710 BWP Marine
              Ply, HDHMR, Hettich hardware, and multi-stage quality checks.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gold/25 bg-white/5 p-4">
                <ShieldCheck className="h-6 w-6 text-gold" />
                <p className="mt-2 text-sm font-semibold">Branded Materials &amp; Quality Checks</p>
              </div>
              <div className="rounded-2xl border border-gold/25 bg-white/5 p-4">
                <Sparkles className="h-6 w-6 text-gold" />
                <p className="mt-2 text-sm font-semibold">Dedicated Site Supervisor</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.15}
            className="overflow-hidden rounded-3xl border border-gold/25 shadow-2xl"
          >
            <img
              src="/images/modular-kitchen.jpg"
              alt="RA Interspace Precision Modular Craftsmanship"
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="h-[360px] w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 6B. RECENT REAL PROJECTS SHOWCASE */}
      <section id="projects" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.25em] text-plum uppercase">
              Executed in Hyderabad
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-5xl">
              Our Recent Work
            </h2>
          </div>
          <Link
            href="/gallery"
            className="text-xs font-bold tracking-wider text-plum uppercase hover:underline"
          >
            View All {GALLERY_ITEMS.length} Projects →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            GALLERY_ITEMS[39], // Fluted Walnut Living
            GALLERY_ITEMS[41], // Cashmere Island Kitchen
            GALLERY_ITEMS[40], // Smoked Glass Master Suite
            GALLERY_ITEMS[22], // Gold LED Vanity
            GALLERY_ITEMS[32], // Backlit Pooja Mandir
            GALLERY_ITEMS[37], // Brass Living Partition
            GALLERY_ITEMS[1],  // White & Black Island Kitchen
            GALLERY_ITEMS[3],  // Sage Crockery Unit
            GALLERY_ITEMS[27], // Tinted Glass LED Wardrobe
          ].map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-md transition hover:border-gold hover:shadow-xl"
            >
              <div className="h-60 overflow-hidden bg-stone-warm">
                <img
                  src={item.image}
                  alt={item.title}
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="text-[11px] font-bold tracking-wider text-plum uppercase">
                  {item.category} • {item.city}
                </span>
                <h3 className="mt-1 font-serif text-xl font-semibold text-obsidian group-hover:text-plum">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-plum px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-plum/20 transition hover:bg-plum-light"
          >
            Explore Full Gallery ({GALLERY_ITEMS.length} Projects)
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section id="testimonials" className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
        <span className="text-xs font-bold tracking-[0.25em] text-plum uppercase">
          16,000+ Happy Families
        </span>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-5xl">
          Stories from Homeowners
        </h2>

        <div className="mt-10 rounded-3xl border border-obsidian/10 bg-white p-8 shadow-xl sm:p-12">
          <Quote className="mx-auto h-10 w-10 text-gold" />
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialIdx}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="mt-6"
            >
              <p className="font-serif text-xl leading-relaxed text-obsidian sm:text-2xl">
                “{TESTIMONIALS[testimonialIdx].quote}”
              </p>
              <p className="mt-6 text-sm font-bold text-plum">
                {TESTIMONIALS[testimonialIdx].name}
              </p>
              <p className="text-xs text-obsidian/60">
                {TESTIMONIALS[testimonialIdx].location} • {TESTIMONIALS[testimonialIdx].project}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-3">
            <button
              onClick={() =>
                setTestimonialIdx(
                  (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                )
              }
              aria-label="Previous Testimonial"
              className="rounded-full border border-obsidian/15 p-2.5 transition hover:border-plum hover:text-plum cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next Testimonial"
              className="rounded-full border border-obsidian/15 p-2.5 transition hover:border-plum hover:text-plum cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7B. FREQUENTLY ASKED QUESTIONS */}
      <section id="faq" className="mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-[0.25em] text-plum uppercase">
            Got Questions?
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {OFFER_FAQS.map((faq, i) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-obsidian/10 bg-white px-6 py-4 shadow-sm"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-obsidian cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === i && (
                <p className="mt-3 text-sm leading-relaxed text-obsidian/70">{faq.a}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/services"
            className="text-xs font-bold tracking-wider text-plum uppercase hover:underline"
          >
            Explore Our Services →
          </Link>
        </div>
      </section>

      {/* 7C. LATEST DESIGN & COST GUIDES */}
      <section id="guides" className="bg-stone-warm py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.25em] text-plum uppercase">
                Knowledge Hub
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
                Design &amp; Cost Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-bold tracking-wider text-plum uppercase hover:underline"
            >
              View All Guides →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-sm transition hover:border-gold hover:shadow-xl"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    width={640}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold tracking-wider text-plum uppercase">
                    {post.category} • {post.readTime}
                  </span>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-obsidian group-hover:text-plum">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-obsidian/65">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7D. ALL HYDERABAD AREAS WE SERVE (1-Click SEO Index Links) */}
      <section id="areas" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.25em] text-plum uppercase">
              Serving All Hyderabad
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
              Areas We Serve
            </h2>
          </div>
          <Link
            href="/locations"
            className="text-xs font-bold tracking-wider text-plum uppercase hover:underline"
          >
            Search All Locations →
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <Link
            href="/location/hyderabad"
            className="rounded-full bg-plum px-4 py-2 text-xs font-semibold text-white transition hover:bg-plum-light"
          >
            Hyderabad Hub
          </Link>
          {HYDERABAD_AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/location/${area.slug}`}
              className="rounded-full border border-obsidian/15 bg-white px-4 py-2 text-xs font-semibold text-obsidian transition hover:border-gold hover:bg-obsidian hover:text-gold-light"
            >
              {area.name}
            </Link>
          ))}
        </div>
      </section>

      {/* 7E. 3-STEP ARCHED ENQUIRY FORM */}
      <section id="enquiry" className="bg-stone-warm px-4 py-20 sm:px-6">
        <EnquiryForm />
      </section>

      {/* FLOATING CONVERSION BAR (Non-overlapping safe placement) */}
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
          onClick={() => openEstimateWithPackage("3BHK Full Home Interior")}
          aria-label="Get Free Estimate"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-plum text-white shadow-lg transition hover:scale-105 cursor-pointer"
        >
          <Calculator className="h-5 w-5" />
        </button>
      </div>

      {/* 8. FOOTER */}
      <footer id="footer" className="bg-obsidian pt-16 pb-8 text-alabaster/80">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-5">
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
              100% customized turnkey home interiors with in-house skilled execution and reliable
              40-day handover.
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
              Rooms &amp; Products
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/products/kitchen" className="hover:text-gold">
                  Modular Kitchens
                </Link>
              </li>
              <li>
                <Link href="/products/bedroom" className="hover:text-gold">
                  Bedroom Suites
                </Link>
              </li>
              <li>
                <Link href="/products/living" className="hover:text-gold">
                  Living Rooms
                </Link>
              </li>
              <li>
                <Link href="/products/dining" className="hover:text-gold">
                  Dining &amp; Crockery
                </Link>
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
              onClick={() => openEstimateWithPackage("3BHK Full Home Interior")}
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

      <EstimateModal
        isOpen={estimateOpen}
        onClose={() => setEstimateOpen(false)}
        defaultPackage={selectedPackage}
      />
    </div>
  );
}
