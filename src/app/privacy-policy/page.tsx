import SiteShell from "@/components/SiteShell";

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-4 pt-36 pb-20 sm:px-6">
        <h1 className="font-serif text-4xl font-semibold text-obsidian">Privacy Policy</h1>
        <p className="mt-4 text-sm leading-relaxed text-obsidian/75">
          RA Interspace Pvt. Ltd. respects your privacy. Information submitted via our consultation
          forms (name, phone number, email address, and project city) is used solely to prepare your
          custom interior design estimate and schedule showroom appointments. We never sell or
          rent customer contact data to third-party brokers.
        </p>
      </section>
    </SiteShell>
  );
}
