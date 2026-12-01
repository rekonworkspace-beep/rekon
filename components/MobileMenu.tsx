"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

type Item = { href: string; label: string };

export function MobileMenu({ items, cta }: { items: Item[]; cta: Item }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = menuRef.current!;
    const focusables = () => Array.from(root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); return; }
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <button ref={toggleRef} type="button" className="nav-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
        Menu
      </button>
      <div id="mobile-menu" ref={menuRef} className="mobile-menu" hidden={!open} role="dialog" aria-modal="true" aria-label="Site menu">
        <div className="top">
          <span className="label" style={{ color: "#fff" }}>Rekon Workspace</span>
          <button type="button" className="nav-toggle" onClick={() => { setOpen(false); toggleRef.current?.focus(); }}>Close</button>
        </div>
        {items.map((i) => (
          <a key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</a>
        ))}
        <a className="btn" href={cta.href} style={{ marginTop: 24, alignSelf: "flex-start" }}
           onClick={() => { track("team_trial_click", { location: "mobile_menu" }); setOpen(false); }}>
          {cta.label}
        </a>
      </div>
    </>
  );
}
