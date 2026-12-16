"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { clients, type Client } from "@/lib/data/clients";
import { ClientLogoGrid } from "@/components/sections/ClientLogoGrid";
import { cn } from "@/lib/utils";

// Seconds for one full loop of a row (same pace as the old CSS marquee).
const LOOP_SECONDS = 40;
// How long after the visitor's last scroll movement (finger, momentum glide,
// wheel) the row waits before it starts drifting again.
const RESUME_AFTER_MS = 1500;
// Copies of the list per row. The drift keeps the position in the middle
// copy; the copies either side give a fast swipe room to glide.
const COPIES = 5;
const HOME = Math.floor(COPIES / 2);

// Two rows of client logos drifting in opposite directions. Each row is a
// real horizontal scroller, so visitors can take over: hovering pauses it,
// and they can drag with the mouse, swipe on a trackpad or touch screen, or
// shift + scroll the wheel. While the visitor is scrolling (including the
// momentum glide after a fast swipe) the code never writes the scroll
// position, because doing so mid-glide makes mobile browsers stutter and
// stop. It only re-centres and resumes once the row has been still for a
// moment. Visitors who prefer reduced motion get the static grid instead.
export function ClientLogoMarquee() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];

  return (
    <>
      <div className="flex flex-col gap-4 motion-reduce:hidden">
        {rows.map((row, r) => (
          <MarqueeRow key={r} row={row} reverse={r === 1} />
        ))}
      </div>
      <div className="hidden motion-reduce:block">
        <ClientLogoGrid />
      </div>
    </>
  );
}

function MarqueeRow({ row, reverse }: { row: Client[]; reverse: boolean }) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let period = 0; // width of one copy of the list, gap included
    let pos = 0; // float scroll position; scrollLeft may round
    let lastWritten = -1; // scrollLeft we last set, to tell our scrolls apart
    let hovering = false;
    let dragging = false;
    let touching = false;
    let userUntil = 0;
    let dragStartX = 0;
    let dragStartPos = 0;
    let last = 0;
    let frame = 0;
    let wasPaused = false;

    // Bring any position back into the home copy (a jump of whole copies,
    // which looks identical).
    const wrap = (p: number) => {
      if (period <= 0) return p;
      const lo = period * HOME;
      const hi = period * (HOME + 1);
      while (p < lo) p += period;
      while (p >= hi) p -= period;
      return p;
    };

    const write = (p: number) => {
      el.scrollLeft = p;
      lastWritten = el.scrollLeft;
    };

    const measure = () => {
      const items = el.querySelectorAll<HTMLElement>("[data-copy-start]");
      if (items.length < 2) return;
      const offsetInPeriod = period > 0 ? pos - period * HOME : 0;
      period = items[1].offsetLeft - items[0].offsetLeft;
      pos = wrap(period * HOME + offsetInPeriod);
      write(pos);
    };

    const paused = () =>
      hovering || dragging || touching || performance.now() < userUntil;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 100) / 1000 : 0;
      last = now;
      const isPaused = paused();
      if (!isPaused && period > 0) {
        // Coming out of a pause: pick up from wherever the visitor left it.
        if (wasPaused) pos = el.scrollLeft;
        pos = wrap(pos + (reverse ? -1 : 1) * (period / LOOP_SECONDS) * dt);
        write(pos);
      }
      wasPaused = isPaused;
      frame = requestAnimationFrame(tick);
    };

    // Any scroll we didn't cause is the visitor (finger, momentum, wheel):
    // hold off until it has been still for a moment. Never write here.
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - lastWritten) <= 1) return;
      userUntil = performance.now() + RESUME_AFTER_MS;
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = false;
    };

    // Mouse drag. Touch and pen use the browser's own swipe scrolling.
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartPos = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = "true";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const target = dragStartPos - (e.clientX - dragStartX);
      pos = wrap(target);
      // Re-anchor the drag if the position wrapped, so it doesn't jump.
      dragStartPos += pos - target;
      write(pos);
    };
    const endDrag = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      delete el.dataset.dragging;
    };

    const onTouchStart = () => {
      touching = true;
    };
    const onTouchEnd = () => {
      touching = false;
      userUntil = performance.now() + RESUME_AFTER_MS;
    };

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(el);
    frame = requestAnimationFrame(tick);

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerenter", onPointerEnter);
    el.addEventListener("pointerleave", onPointerLeave);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endDrag);
      el.removeEventListener("pointercancel", endDrag);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [reverse]);

  return (
    <div
      ref={scrollerRef}
      className="no-scrollbar relative cursor-grab select-none overflow-x-auto overscroll-x-contain data-[dragging=true]:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div className="flex w-max gap-4">
        {Array.from({ length: COPIES }, (_, copy) =>
          row.map((client, i) => (
            <div
              key={`${client.name}-${copy}`}
              data-copy-start={i === 0 ? "" : undefined}
              // Only the home copy is read out; the others are visual repeats.
              aria-hidden={copy !== HOME || undefined}
              // Logos have a flat white background baked in; multiply
              // blends it into this opaque tile (see ClientLogoGrid).
              className="relative h-20 w-36 shrink-0 border border-ink/10 bg-paper md:h-24 md:w-48"
            >
              <Image
                src={client.logo}
                alt={copy !== HOME ? "" : client.name}
                fill
                draggable={false}
                // Eager: lazy loading lags behind a fast swipe and leaves
                // blank tiles. Every copy shares the same few small files.
                loading="eager"
                sizes="192px"
                className={cn("pointer-events-none mix-blend-multiply object-contain p-3", client.logoClassName)}
              />
            </div>
          )),
        ).flat()}
      </div>
    </div>
  );
}
