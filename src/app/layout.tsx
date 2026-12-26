import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import CookieBanner from "@/components/CookieBanner";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rainterspace.com";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const viewport: Viewport = {
  themeColor: "#0F0E13",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RA Interspace | Bespoke Home Interior Designers in Hyderabad",
    template: "%s | RA Interspace",
  },
  description:
    "Transform your home with RA Interspace — 100% customized modular kitchens, bedrooms, living & dining interiors in Hyderabad & Telangana. Turnkey packages starting at ₹ 6.00 Lac* with 40-day handover and 10-year warranty.",
  keywords: [
    "home interior designers in Hyderabad",
    "interior designers Telangana",
    "2BHK interior design cost Hyderabad",
    "3BHK interior design package Hyderabad",
    "modular kitchen designers Hyderabad",
    "turnkey home interiors Jubilee Hills",
    "interior designers Kokapet Gachibowli Tellapur",
    "RA Interspace",
  ],
  authors: [{ name: "RA Interspace" }],
  creator: "RA Interspace",
  publisher: "RA Interspace",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "RA Interspace",
    title: "RA Interspace | Bespoke Home Interior Designers in Hyderabad",
    description:
      "Turnkey 2BHK & 3BHK home interiors starting at ₹ 6.00 Lac*. German-engineered modular kitchens, wardrobes, Hettich hardware, 40-day handover & 10-year warranty.",
    images: [
      {
        url: "/images/hero-living.jpg",
        width: 1200,
        height: 630,
        alt: "RA Interspace Luxury Turnkey Home Interiors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RA Interspace | Bespoke Home Interior Designers in Hyderabad",
    description:
      "100% customized modular kitchens, bedrooms, living & dining interiors. Packages starting at ₹ 6.00 Lac* with 10-year warranty.",
    images: ["/images/hero-living.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "RA Interspace",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/images/hero-living.jpg`,
  description:
    "Bespoke turnkey home interior designers in Hyderabad & Telangana specializing in modular kitchens, wardrobes, bedrooms, living & dining interiors, electrical, painting & civil modifications.",
  telephone: "+91-83748-97487",
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Road No. 36, Jubilee Hills & Financial District, Gachibowli",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500033",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Hyderabad" },
    { "@type": "State", name: "Telangana" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Turnkey Home Interior Packages",
    itemListElement: [
      {
        "@type": "Offer",
        name: "RA Essential (2BHK Smart Package)",
        price: "600000",
        priceCurrency: "INR",
        url: `${SITE_URL}/offers/essential`,
      },
      {
        "@type": "Offer",
        name: "RA Signature (3BHK Package)",
        price: "1000000",
        priceCurrency: "INR",
        url: `${SITE_URL}/offers/signature`,
      },
      {
        "@type": "Offer",
        name: "RA Royale (3BHK / Villa Luxury Package)",
        price: "1400000",
        priceCurrency: "INR",
        url: `${SITE_URL}/offers/royale`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-plum selection:text-white">
        {children}
        <CookieBanner />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
