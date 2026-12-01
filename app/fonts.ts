import localFont from "next/font/local";

// Self hosted, Latin subset, swap. The rupee sign sits in latin-ext, so a 1 KB subset of it is declared
// in globals.css (Inter Rupee) and used as a fallback family.
export const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
  fallback: ["Arial", "system-ui", "sans-serif"],
});

export const interTight = localFont({
  src: "../node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2",
  variable: "--font-inter-tight",
  weight: "100 900",
  display: "swap",
  fallback: ["Arial", "system-ui", "sans-serif"],
});
