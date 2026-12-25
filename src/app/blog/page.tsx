import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { BLOG_POSTS } from "@/data/siteData";

export default function BlogIndexPage() {
  return (
    <SiteShell>
      <section className="bg-obsidian bg-arch-grid pt-36 pb-16 text-center text-alabaster">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="text-xs font-bold tracking-[0.25em] text-gold uppercase">
            Design Journal
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-6xl">
            Interior Guides & Cost Insights
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-alabaster/75 sm:text-base">
            Expert advice on modular kitchen layouts, materials, and transparent home interior
            budgeting in India.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                <div className="h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-bold tracking-wider text-plum uppercase">
                    {post.category} • {post.date}
                  </span>
                  <h2 className="mt-2 font-serif text-xl font-semibold text-obsidian">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm text-obsidian/70">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-plum uppercase">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
