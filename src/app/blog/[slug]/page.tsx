import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { BLOG_POSTS, PACKAGES } from "@/data/siteData";

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-4 pt-36 pb-16 sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-plum uppercase hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Guides
        </Link>

        <span className="mt-6 block text-xs font-bold tracking-[0.2em] text-gold uppercase">
          {post.category} • {post.date} • {post.readTime}
        </span>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-obsidian sm:text-5xl">
          {post.title}
        </h1>

        <div className="mt-8 overflow-hidden rounded-3xl shadow-xl">
          <img src={post.image} alt={post.title} className="h-72 w-full object-cover sm:h-96" />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-obsidian/80">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Internal Links: Packages */}
        <div className="mt-12 rounded-3xl border border-gold/30 bg-obsidian p-7 text-alabaster">
          <span className="text-xs font-bold tracking-[0.2em] text-gold-light uppercase">
            Explore Turnkey Packages
          </span>
          <h2 className="mt-2 font-serif text-2xl font-semibold">
            Ready to Plan Your Home Interiors?
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PACKAGES.map((pkg) => (
              <Link
                key={pkg.id}
                href={`/offers/${pkg.slug}`}
                className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-left transition hover:border-gold hover:bg-gold/10"
              >
                <p className="text-xs font-bold text-gold-light">{pkg.name}</p>
                <p className="mt-0.5 text-sm font-semibold">{pkg.offerPrice}</p>
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-gold-light">
            <Link href="/products" className="hover:underline">
              Modular Products →
            </Link>
            <Link href="/services" className="hover:underline">
              Electrical, Painting &amp; Civil →
            </Link>
            <Link href="/gallery" className="hover:underline">
              Project Gallery →
            </Link>
          </div>
        </div>

        {/* Related Guides */}
        <div className="mt-12 border-t border-obsidian/10 pt-10">
          <h2 className="font-serif text-2xl font-semibold text-obsidian">Related Guides</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedPosts.map((rp) => (
              <Link
                key={rp.slug}
                href={`/blog/${rp.slug}`}
                className="group rounded-2xl border border-obsidian/10 bg-white p-5 shadow-sm transition hover:border-gold"
              >
                <span className="text-[11px] font-bold tracking-wider text-plum uppercase">
                  {rp.category}
                </span>
                <p className="mt-1 font-serif text-lg font-semibold text-obsidian group-hover:text-plum">
                  {rp.title}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-plum">
                  Read Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
