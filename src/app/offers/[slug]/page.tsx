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
    return { title: "Package Not Found | RA Interspace" };
  }
  return {
    title: `${pkg.name} (${pkg.tag}) – ${pkg.offerPrice} | RA Interspace`,
    description: `${pkg.summary} Explore room-by-room inclusions, dimensions, materials & hardware specs.`,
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
