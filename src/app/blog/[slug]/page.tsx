import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { BLOG_POSTS } from "@/data/siteData";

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

  return (
    <SiteShell>
      <article className="mx-auto max-w-3xl px-4 pt-36 pb-20 sm:px-6">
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
      </article>
    </SiteShell>
  );
}
