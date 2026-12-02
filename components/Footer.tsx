import Image from "next/image";
import Link from "next/link";
import { facts } from "@/content/facts";
import { site } from "@/content/site";
import { publishedPosts } from "@/lib/blog";
import { Logo } from "./Logo";
import { Roofline } from "./Roofline";
import { Txt } from "./Txt";

export function Footer() {
  const email = facts.email;
  const emailIsReal = !email.includes("{{CONFIRM");
  return (
    <footer className="footer s-navy">
      <Roofline className="roof" />
      <div className="wrap footer-grid">
        <div className="footer-col" style={{ flex: "1 1 280px", gap: 20 }}>
          <Logo variant="white" />
          <p>Managed office space for teams<br />in HSR Layout, Bengaluru.</p>
          <ul className="social" aria-label="Rekon Workspace on social media">
            {[
              { name: "Instagram", href: site.instagram.url, icon: "instagram", track: "outbound_instagram_click" },
              { name: "Facebook", href: site.facebook.url, icon: "facebook", track: "outbound_social_click" },
              { name: "X", href: site.x.url, icon: "x", track: "outbound_social_click" },
            ].map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Rekon Workspace on ${s.name}`} data-track={s.track} data-location={s.icon}>
                  <Image src={`/social/${s.icon}-white.png`} alt="" width={32} height={32} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <address className="footer-col" style={{ fontStyle: "normal" }}>
          <p className="label">Visit</p>
          <p><Txt>{facts.address}</Txt></p>
          <p>
            {emailIsReal ? <a href={`mailto:${email}`} data-track="email_click">{email}</a> : <Txt>{email}</Txt>}
            <br />
            {facts.phoneHref ? <a href={facts.phoneHref} data-track="phone_click">{facts.phone}</a> : <Txt>{facts.phone}</Txt>}
          </p>
        </address>
        <nav className="footer-col" aria-label="Explore">
          <p className="label">Explore</p>
          <a href="/#plans">Plans</a>
          <a href="/#faq">FAQ</a>
          <a href="/#contact" data-track="tour_cta_click" data-location="footer">Book a tour</a>
          <Link href="/office-space-hsr-layout">Office space in HSR Layout</Link>
          <Link href="/pricing">Pricing</Link>
          {publishedPosts().length > 0 && <Link href="/blog">Insights</Link>}
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
      <div className="wrap footer-base">
        <p className="caption">© 2027 {site.name}</p>
      </div>
    </footer>
  );
}
