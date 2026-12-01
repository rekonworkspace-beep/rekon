"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

type Props = { poster: string; webm?: string; mp4: string; captions?: string; autoplay: boolean; label: string };

export function HeroVideo({ poster, webm, mp4, captions, autoplay, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => { setReduced(mq.matches); if (mq.matches) ref.current?.pause(); };
    mq.addEventListener("change", onChange);
    if (autoplay && !mq.matches) {
      const start = () => ref.current?.play().then(() => track("video_play", { trigger: "auto" })).catch(() => {});
      const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
      if (idle) idle(start); else setTimeout(start, 1200);
    }
    return () => mq.removeEventListener("change", onChange);
  }, [autoplay]);

  const toggle = () => {
    const v = ref.current; if (!v) return;
    if (v.paused) { void v.play(); track("video_play", { trigger: "button" }); } else v.pause();
  };

  return (
    <>
      <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        {webm && <source src={webm} type="video/webm" />}
        <source src={mp4} type="video/mp4" />
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
      </video>
      <button type="button" className="video-btn" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
        {playing ? (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><rect x="3" y="2" width="4" height="14" fill="#fff" /><rect x="11" y="2" width="4" height="14" fill="#fff" /></svg>
        ) : (
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><polygon points="4,2 16,9 4,16" fill="#F2A33A" /></svg>
        )}
      </button>
      {reduced && <span className="sr-only">Motion is reduced, press play to watch the film.</span>}
    </>
  );
}
