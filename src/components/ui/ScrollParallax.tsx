"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

// Shifts its children as the page scrolls past the top of the viewport:
// `speed` 0.3 moves them 30% of the scrolled distance (negative = upward),
// and `fade` (md+ screens only) dims them once the page has scrolled a quarter
// of the viewport.
// Writes straight to the DOM in a rAF so scrolling never re-renders React.
// Skipped entirely for visitors who ask for reduced motion.
export function ScrollParallax({
  children,
  className,
  speed = -0.2,
  fade = false,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  fade?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      // Past one viewport the element is off-screen; stop doing work.
      if (y > vh * 1.2) return;
      node.style.transform = `translate3d(0, ${y * speed}px, 0)`;
      // Fade only on wide screens: on phones the hero content is taller than
      // the viewport, so fading would dim the CTAs while they're still in view.
      if (fade && window.innerWidth >= 768) {
        node.style.opacity = String(Math.min(1, Math.max(0, 1 - (y - vh * 0.25) / (vh * 0.6))));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [speed, fade]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
