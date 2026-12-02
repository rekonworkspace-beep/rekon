"use client";
import Script from "next/script";
import { useEffect } from "react";
import { beacon, captureAttribution, track, type EventName } from "@/lib/analytics";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID;

const DELEGATED = new Set<string>([
  "whatsapp_click", "phone_click", "email_click", "tour_cta_click", "team_trial_click", "outbound_instagram_click", "outbound_social_click",
]);

export function Analytics() {
  useEffect(() => {
    captureAttribution();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const name = el.dataset.track as EventName;
      if (!DELEGATED.has(name)) return;
      track(name, el.dataset.location ? { location: el.dataset.location } : {});
      if (name === "whatsapp_click" || name === "tour_cta_click") beacon(name);
    };
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (d?.tagName === "DETAILS" && d.open && d.id) track("faq_open", { slug: d.id });
    };
    let fired75 = false;
    const onScroll = () => {
      if (fired75) return;
      const h = document.documentElement;
      if ((h.scrollTop + window.innerHeight) / h.scrollHeight >= 0.75) { fired75 = true; track("scroll_75"); }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      {GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="lazyOnload" />
          <Script id="ga-init" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true,allow_google_signals:false});`}</Script>
        </>
      )}
      {CLARITY && (
        <Script id="clarity" strategy="lazyOnload">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY}");`}</Script>
      )}
    </>
  );
}
