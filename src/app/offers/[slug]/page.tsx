import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PackageDetailClient from "@/components/PackageDetailClient";
import { PACKAGES } from "@/data/siteData";

interface OfferDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({ params }: OfferDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) {
    return { title: "Package Not Found" };
  }
  const description = `${pkg.summary} Starting at ${pkg.offerPrice} (save ${pkg.savings.replace("Save ", "")}). Explore exact room-by-room sizes, materials & hardware specs.`;
  return {
    title: `${pkg.name} (${pkg.tag}) – ${pkg.offerPrice}`,
    description,
    alternates: {
      canonical: `/offers/${pkg.slug}`,
    },
    openGraph: {
      title: `${pkg.name} (${pkg.tag}) – ${pkg.offerPrice} | RA Interspace`,
      description,
      url: `/offers/${pkg.slug}`,
      images: [
        {
          url: pkg.heroImage,
          width: 1200,
          height: 675,
          alt: `${pkg.name} – ${pkg.tag}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pkg.name} (${pkg.tag}) – ${pkg.offerPrice}`,
      description,
      images: [pkg.heroImage],
    },
  };
}

export default async function OfferDetailPage({ params }: OfferDetailPageProps) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  return <PackageDetailClient pkg={pkg} />;
}
