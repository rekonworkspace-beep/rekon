import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: `Managed office space for teams of ${site.minSeats} seats and above in HSR Layout, Bengaluru.`,
    start_url: "/",
    display: "browser",
    background_color: "#F6F1E9",
    theme_color: "#081830",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/rekon-icon-navy.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
