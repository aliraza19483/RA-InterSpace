"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center text-alabaster">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10">
        <AlertTriangle className="h-8 w-8 text-gold" />
      </div>
      <span className="mt-5 text-xs font-bold tracking-[0.25em] text-gold uppercase">
        Something Went Wrong
      </span>
      <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
        We Hit a Temporary Hiccup
      </h1>
      <p className="mt-3 max-w-md text-sm text-alabaster/70">
        Please try reloading this section. If the issue persists, return to the homepage or call
        us directly at +91 83748 97487.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-obsidian transition hover:bg-gold-light cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" /> Try Again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-alabaster transition hover:border-gold hover:text-gold-light"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
