import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-6 text-center text-alabaster">
      <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase">404</span>
      <h1 className="mt-3 font-serif text-4xl font-semibold">Page Not Found</h1>
      <p className="mt-2 max-w-md text-sm text-alabaster/70">
        The interior space you are looking for could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-plum px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-plum-light"
      >
        Return to RA Interspace
      </Link>
    </div>
  );
}
