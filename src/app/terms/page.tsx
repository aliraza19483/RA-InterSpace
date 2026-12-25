import SiteShell from "@/components/SiteShell";

export default function TermsPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-4 pt-36 pb-20 sm:px-6">
        <h1 className="font-serif text-4xl font-semibold text-obsidian">Terms & Conditions</h1>
        <p className="mt-4 text-sm leading-relaxed text-obsidian/75">
          All package prices displayed on RA Interspace are indicative starting prices based on
          standard 2BHK/3BHK modular dimensions and selected finishes. Final project quotes are
          locked upon site measurement and 3D design sign-off. The 40-working-day handover timeline
          commences after final engineering drawing approval and advance payment milestone.
        </p>
      </section>
    </SiteShell>
  );
}
