"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 2600; // 2.6s cinematic intro

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 750);
        }, 250);
      }
    }, 24);

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(onComplete, 550);
  };

  const brandLetters = "RA INTERSPACE".split("");

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-obsidian text-alabaster select-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Split Architectural Shutters for Exit */}
        <motion.div
          className="absolute inset-x-0 top-0 h-1/2 bg-obsidian bg-arch-grid border-b border-gold/15"
          animate={isExiting ? { y: "-100%" } : { y: 0 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        />
        <motion.div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-obsidian bg-arch-grid border-t border-gold/15"
          animate={isExiting ? { y: "100%" } : { y: 0 }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        />

        {/* Ambient Radial Gold & Plum Glow */}
        <motion.div
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-plum/30 blur-[130px]"
          animate={{ scale: [0.9, 1.15, 1], opacity: [0.4, 0.75, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.div
          className="pointer-events-none absolute h-[240px] w-[240px] rounded-full bg-gold/15 blur-[90px]"
          animate={{ scale: [1.1, 0.9, 1.05] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatType: "reverse" }}
        />

        {/* Skip Intro Button */}
        <button
          onClick={handleSkip}
          className="absolute top-6 right-6 z-20 rounded-full border border-gold/30 bg-obsidian-soft/70 px-4 py-1.5 text-xs tracking-[0.2em] text-gold-light uppercase backdrop-blur-md transition hover:border-gold hover:bg-gold/10 cursor-pointer"
        >
          Skip Intro →
        </button>

        {/* Center Monogram + Typography */}
        <motion.div
          className="relative z-10 flex flex-col items-center px-6 text-center"
          animate={isExiting ? { scale: 0.94, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {/* Architectural SVG Monogram */}
          <div className="relative mb-6 flex h-28 w-28 items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Octagonal Frame */}
              <motion.path
                d="M35 8 H85 L112 35 V85 L85 112 H35 L8 85 V35 Z"
                stroke="#C8A25A"
                strokeWidth="1.5"
                strokeDasharray={420}
                initial={{ strokeDashoffset: 420, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              {/* Inner Architectural Corner Accent */}
              <motion.path
                d="M40 18 H80 L102 40 V80 L80 102 H40 L18 80 V40 Z"
                stroke="rgba(200, 162, 90, 0.35)"
                strokeWidth="1"
                strokeDasharray={360}
                initial={{ strokeDashoffset: 360 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.3, delay: 0.2, ease: "easeInOut" }}
              />
              {/* Stylized R + A Monogram */}
              <motion.path
                d="M34 80 V40 H52 C59 40 63 44 63 50 C63 56 59 60 52 60 H34 M50 60 L63 80"
                stroke="#F8F6F2"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={180}
                initial={{ strokeDashoffset: 180 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.0, delay: 0.35, ease: "easeOut" }}
              />
              <motion.path
                d="M66 80 L78 40 L90 80 M70 67 H86"
                stroke="#C8A25A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={140}
                initial={{ strokeDashoffset: 140 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 1.0, delay: 0.55, ease: "easeOut" }}
              />
            </svg>
          </div>

          {/* Letter-by-Letter Brand Name */}
          <div className="overflow-hidden">
            <div className="flex items-center justify-center gap-[0.08em] font-serif text-3xl font-semibold tracking-[0.22em] text-alabaster sm:text-5xl">
              {brandLetters.map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === " " ? "w-3 sm:w-5" : ""}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.15 }}
            className="mt-3 text-xs tracking-[0.38em] text-gold-light uppercase sm:text-sm"
          >
            Bespoke Turnkey Home Interiors
          </motion.p>

          {/* Progress Bar + Percentage */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-10 w-64 sm:w-80"
          >
            <div className="mb-2 flex justify-between text-[11px] font-medium tracking-[0.2em] text-alabaster/60 uppercase">
              <span>Loading Experience</span>
              <span className="text-gold">{progress}%</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-plum-light via-gold to-gold-light"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
