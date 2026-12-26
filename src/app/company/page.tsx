import { Award, Building2, Factory, Users } from "lucide-react";
import SiteShell from "@/components/SiteShell";

export default function CompanyPage() {
  return (
    <SiteShell>
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase">
            Est. 2004 • Pan-India Presence
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-6xl">
            About RA Interspace
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            A trusted turnkey residential interior brand in Hyderabad uniting thoughtful design,
            in-house skilled execution, branded materials, and reliable 40-day handovers.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, stat: "10+ Years", label: "Design & Execution Legacy" },
            { icon: Building2, stat: "23+ Areas", label: "Hyderabad Service Coverage" },
            { icon: Users, stat: "In-House", label: "Skilled Carpenters & Engineers" },
            { icon: Factory, stat: "100%", label: "Branded Materials & Hardware" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-obsidian/10 bg-white p-7 text-center shadow-sm"
            >
              <item.icon className="mx-auto h-8 w-8 text-plum" />
              <p className="mt-4 font-serif text-3xl font-bold text-obsidian">{item.stat}</p>
              <p className="mt-1 text-xs font-semibold tracking-wider text-obsidian/60 uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-obsidian/10 bg-stone-warm p-8 sm:p-12">
          <h2 className="font-serif text-3xl font-semibold text-obsidian">
            Zero-Franchise Direct Accountability
          </h2>
          <p className="mt-4 text-base leading-relaxed text-obsidian/75">
            Unlike aggregator platforms that outsource work to third-party contractors, RA
            Interspace operates 100% company-owned showrooms, automated production facilities, and
            in-house installation teams. From your first 3D design consultation to your 10-year
            warranty service, every milestone is owned directly by us.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
