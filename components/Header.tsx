import Link from "next/link";
import { publishedPosts } from "@/lib/blog";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const p = "/";
  const items = [
    { href: `${p}#why`, label: "Why Rekon" },
    { href: `${p}#plans`, label: "Plans" },
    { href: `${p}#faq`, label: "FAQ" },
    ...(publishedPosts().length ? [{ href: "/blog", label: "Insights" }] : []),
    { href: `${p}#contact`, label: "Find us" },
  ];
  const cta = { href: `${p}#contact`, label: "Book a team trial" };
  return (
    <header className="site-header s-sand">
      <div className="wrap">
        <Logo />
        <nav className="nav" aria-label="Main">
          {items.map((i) => (i.href.startsWith("/") && !i.href.includes("#") ? (
            <Link key={i.href} href={i.href}>{i.label}</Link>
          ) : (
            <a key={i.href} href={i.href}>{i.label}</a>
          )))}
          <a className="btn btn-navy" href={cta.href} data-track="team_trial_click" data-location="header">{cta.label}</a>
        </nav>
        <MobileMenu items={items} cta={cta} />
      </div>
    </header>
  );
}
