import Link from "next/link";

export function Breadcrumbs({ trail }: { trail: { name: string; path?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {trail.map((t, i) => (
          <li key={t.name} aria-current={i === trail.length - 1 ? "page" : undefined}>
            {t.path && i < trail.length - 1 ? <Link href={t.path}>{t.name}</Link> : t.name}
          </li>
        ))}
      </ol>
    </nav>
  );
}
