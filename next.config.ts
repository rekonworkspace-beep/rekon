import type { NextConfig } from "next";

const isProd = process.env.SITE_ENV === "production";
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.rekonworkspace.in").replace(/\/$/, "");
const siteHost = new URL(siteUrl).hostname;
const apex = siteHost.replace(/^www\./, "");
// The other form of the host (www or bare) redirects permanently to the canonical one.
const altHost = siteHost.startsWith("www.") ? apex : `www.${apex}`;

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.clarity.ms",
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // Bare to www (or the reverse, if the canonical host changes). http to https is enforced by Vercel and HSTS.
      { source: "/:path*", has: [{ type: "host", value: altHost }], destination: `${siteUrl}/:path*`, permanent: true },
    ];
  },
  async headers() {
    const security = [
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Content-Security-Policy", value: csp },
      ...(isProd ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
    ];
    return [{ source: "/:path*", headers: security }];
  },
};

export default config;
