import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AreaPageClient from "@/components/AreaPageClient";
import HyderabadHubClient from "@/components/HyderabadHubClient";
import { HYDERABAD_AREAS, BORABANDA_ADDRESS } from "@/data/hyderabadAreas";
import { REGIONS } from "@/data/siteData";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rainterspace.com";

export function generateStaticParams() {
  return [
    ...REGIONS.map((r) => ({ city: r.slug })),
    ...HYDERABAD_AREAS.map((a) => ({ city: a.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;

  const area = HYDERABAD_AREAS.find((a) => a.slug === city);
  if (area) {
    const title = `Home Interior Designers in ${area.name}, Hyderabad`;
    const description = `Bespoke residential interiors in ${area.name}, Hyderabad (${area.pincode}). Modular kitchens, wardrobes, false ceilings & 40-day turnkey handover near ${area.communities}.`;
    return {
      title,
      description,
      alternates: { canonical: `/location/${area.slug}` },
      openGraph: {
        title: `${title} | RA Interspace`,
        description,
        url: `/location/${area.slug}`,
        images: [{ url: area.galleryImages[0], width: 1200, height: 675, alt: title }],
      },
    };
  }

  const region = REGIONS.find((r) => r.slug === city);
  if (region) {
    const title = `Home Interior Designers in ${region.name}`;
    const description = `100% residential modular kitchens, wardrobes, and turnkey home interiors across Hyderabad & Telangana. Head hub at ${BORABANDA_ADDRESS}.`;
    return {
      title,
      description,
      alternates: { canonical: `/location/${region.slug}` },
      openGraph: { title: `${title} | RA Interspace`, description, url: `/location/${region.slug}` },
    };
  }

  return { title: "Location Not Found" };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;

  const area = HYDERABAD_AREAS.find((a) => a.slug === city);
  if (area) {
    const areaJsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Residential Home Interior Design in ${area.name}, Hyderabad`,
      serviceType: "Home Interior Design",
      provider: {
        "@type": "HomeAndConstructionBusiness",
        name: "RA Interspace",
        telephone: "+91-83748-97487",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Allapur Rd, near JK Point, Swaraj Nagar, Borabanda",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          postalCode: "500114",
          addressCountry: "IN",
        },
      },
      areaServed: {
        "@type": "Place",
        name: `${area.name}, Hyderabad, Telangana ${area.pincode}`,
      },
      url: `${SITE_URL}/location/${area.slug}`,
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(areaJsonLd) }}
        />
        <AreaPageClient area={area} />
      </>
    );
  }

  const region = REGIONS.find((r) => r.slug === city);
  if (region) {
    return <HyderabadHubClient region={region} />;
  }

  notFound();
}
