import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { isProd, site } from "@/content/site";
import { inter, interTight } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  robots: isProd ? { index: true, follow: true } : { index: false, follow: false },
  verification: {
    google: process.env.GSC_VERIFICATION || undefined,
    other: process.env.BING_VERIFICATION ? { "msvalidate.01": process.env.BING_VERIFICATION } : undefined,
  },
  alternates: { types: { "application/rss+xml": `${site.url}/blog/rss.xml` } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#081830" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
