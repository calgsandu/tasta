"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  className?: string;
};

/**
 * Ambient background loop that stays preload="none" without a src until scrolled near the
 * viewport, so off-screen MP4 downloads never delay window.load, Preloader or mobile LCP.
 */
export function LazyVideo({ src, poster, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el) return;
    void el.play().catch(() => {});
  }, [active]);

  return (
    <video
      ref={ref}
      className={className}
      autoPlay={active}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      src={active ? src : undefined}
      aria-hidden="true"
    />
  );
}
