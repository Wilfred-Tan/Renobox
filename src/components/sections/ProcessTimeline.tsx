"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type ProcessStepItem = { title: string; description: string };

// Vertical timeline whose gold line "draws" itself as the section scrolls
// through the viewport; each step lights up as the line reaches it. The same
// vertical layout is used on every screen size, so it reads naturally on a
// phone. Reduced-motion visitors see it fully drawn from the start.
export function ProcessTimeline({ steps }: { steps: ProcessStepItem[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;

    // Reduced motion: the motion-reduce: classes below show it fully drawn.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      // The line's tip tracks a point 65% of the way down the viewport.
      const tip = window.innerHeight * 0.65 - rect.top;
      const progress = Math.min(1, Math.max(0, tip / rect.height));
      fill.style.transform = `scaleY(${progress})`;
      // Steps are positioned relative to the wrapper; a step counts as reached
      // once the tip passes its marker's centre (20px = half the 40px marker).
      const reached = stepRefs.current.filter((li) => li && li.offsetTop + 20 <= tip).length;
      setActive(reached);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={listRef} className="relative">
      {/* Track + gold fill, centred on the 40px markers. */}
      <div aria-hidden="true" className="absolute top-5 bottom-5 left-5 w-px -translate-x-1/2 bg-ink/10" />
      <div
        ref={fillRef}
        aria-hidden="true"
        className="absolute top-5 bottom-5 left-5 w-px origin-top -translate-x-1/2 scale-y-0 bg-gold motion-reduce:scale-y-100"
      />
      <ol className="relative flex flex-col gap-12 md:gap-14">
      {steps.map((step, i) => {
        const on = i < active;
        return (
          <li
            key={step.title}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className="flex gap-6 md:gap-8"
          >
            <span
              className={cn(
                "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border font-heading text-sm font-semibold transition-colors duration-500",
                on ? "border-gold bg-gold text-ink" : "border-ink/15 bg-paper text-muted motion-reduce:border-gold motion-reduce:bg-gold motion-reduce:text-ink",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div
              className={cn(
                "pt-1.5 transition-[opacity,transform] duration-700 ease-out",
                on ? "translate-x-0 opacity-100" : "translate-x-2 opacity-40 motion-reduce:translate-x-0 motion-reduce:opacity-100",
              )}
            >
              <h3 className="font-heading text-xl font-semibold text-ink md:text-2xl">{step.title}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{step.description}</p>
            </div>
          </li>
        );
      })}
      </ol>
    </div>
  );
}
