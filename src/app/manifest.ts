import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RA Interspace | Bespoke Home Interiors",
    short_name: "RA Interspace",
    description:
      "Turnkey 2BHK & 3BHK home interiors in Hyderabad & Telangana starting at ₹ 6.00 Lac* with 40-day handover and 10-year warranty.",
    start_url: "/",
    display: "standalone",
    background_color: "#0F0E13",
    theme_color: "#0F0E13",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
