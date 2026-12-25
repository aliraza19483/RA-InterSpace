import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how RA Interspace collects, uses, and protects your personal information and cookies.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-4 pt-36 pb-20 sm:px-6">
        <span className="text-xs font-bold tracking-[0.22em] text-plum uppercase">
          Legal &amp; Compliance
        </span>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-obsidian">Privacy Policy</h1>
        <p className="mt-2 text-xs text-obsidian/55">Last updated: December 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-obsidian/80">
          <div>
            <h2 className="font-serif text-xl font-semibold text-obsidian">1. Data We Collect</h2>
            <p className="mt-2">
              When you request an estimate or book a consultation, we collect your name, phone
              number, email address, project city/locality, and selected interior package or
              service interest.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-obsidian">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              Your details are used solely to prepare your customized home interior quotation,
              schedule showroom visits or site measurements, and respond to your inquiries. We
              never sell or rent customer contact data to third-party brokers.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-obsidian">
              3. Cookies &amp; Analytics
            </h2>
            <p className="mt-2">
              We may use essential cookies and privacy-respecting analytics (such as Google
              Analytics) to understand page traffic and improve our website experience. You can
              accept or decline cookies at any time via the cookie notice banner or your browser
              settings.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-semibold text-obsidian">4. Your Rights</h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your submitted contact
              information by emailing{" "}
              <a
                href="mailto:enquiry@rainterspace.com"
                className="font-semibold text-plum underline"
              >
                enquiry@rainterspace.com
              </a>{" "}
              or calling{" "}
              <a href="tel:+918374897487" className="font-semibold text-plum underline">
                +91 83748 97487
              </a>
              .
            </p>
          </div>

          <div className="border-t border-obsidian/10 pt-5 text-xs text-obsidian/60">
            See also our{" "}
            <Link href="/terms" className="font-semibold text-plum underline">
              Terms &amp; Conditions
            </Link>
            .
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
