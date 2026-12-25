"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "ra-interspace-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage errors in private browsing
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-3xl flex-col items-start justify-between gap-3 rounded-2xl border border-gold/30 bg-obsidian/95 px-5 py-3.5 text-xs text-alabaster shadow-2xl backdrop-blur-md sm:flex-row sm:items-center sm:bottom-5"
    >
      <p className="flex items-start gap-2.5 leading-relaxed text-alabaster/85">
        <Cookie className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <span>
          We use essential &amp; analytics cookies to improve your experience. Read our{" "}
          <Link href="/privacy-policy" className="font-semibold text-gold-light underline">
            Privacy Policy
          </Link>
          .
        </span>
      </p>
      <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
        <button
          onClick={() => handleChoice("declined")}
          className="rounded-full border border-white/20 px-3.5 py-1.5 font-semibold text-alabaster/80 transition hover:border-white/50 cursor-pointer"
        >
          Decline
        </button>
        <button
          onClick={() => handleChoice("accepted")}
          className="rounded-full bg-gold px-4 py-1.5 font-semibold text-obsidian transition hover:bg-gold-light cursor-pointer"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
