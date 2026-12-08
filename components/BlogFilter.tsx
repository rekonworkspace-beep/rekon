"use client";
import { useState } from "react";

/** Progressive enhancement: the full list is in the HTML. This only hides entries by topic. */
export function BlogFilter({ topics, total }: { topics: string[]; total: number }) {
  const [active, setActive] = useState("All");
  const [count, setCount] = useState(total);

  function apply(topic: string) {
    setActive(topic);
    let n = 0;
    document.querySelectorAll<HTMLElement>("[data-blog-entry]").forEach((el) => {
      const show = topic === "All" || el.dataset.topic === topic;
      el.hidden = !show;
      if (show) n++;
    });
    document.querySelectorAll<HTMLElement>("[data-blog-month]").forEach((m) => {
      m.hidden = m.querySelectorAll("[data-blog-entry]:not([hidden])").length === 0;
    });
    setCount(n);
  }

  return (
    <div className="blog-filter">
      <div role="group" aria-label="Filter blogs by topic" className="chips">
        {["All", ...topics].map((t) => (
          <button key={t} type="button" aria-pressed={active === t} className="chip" onClick={() => apply(t)}>{t}</button>
        ))}
      </div>
      <p className="caption" role="status" aria-live="polite">Showing {count} of {total} topics</p>
    </div>
  );
}
