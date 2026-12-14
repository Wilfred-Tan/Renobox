"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function RevealOnScroll({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  // Until React has hydrated, hidden content carries a CSS fallback that fades
  // it in after a few seconds anyway — so if the JS is slow or never arrives
  // (flaky mobile data, blocked script) the page isn't left blank.
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const node = ref.current;
    // Deferred to a frame so it isn't a synchronous setState in the effect.
    // If JS arrived after the 3s fallback already revealed this, keep it shown
    // rather than hiding it again until it's scrolled into view.
    const late = performance.now() > 3000;
    const frame = requestAnimationFrame(() => {
      setHydrated(true);
      if (late) setVisible(true);
    });
    if (!node || late) return () => cancelAnimationFrame(frame);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        visible ? "animate-fade-up" : "opacity-0",
        !visible && !hydrated && "animate-reveal-fallback",
        className,
      )}
      style={visible && delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
