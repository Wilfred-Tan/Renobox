"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { clients, type Client } from "@/lib/data/clients";
import { ClientLogoGrid } from "@/components/sections/ClientLogoGrid";
import { cn } from "@/lib/utils";

// Seconds for one full loop of a row (same pace as the old CSS marquee).
const LOOP_SECONDS = 40;
// After a touch swipe, wait this long before the row starts drifting again.
const TOUCH_RESUME_MS = 2500;

// Two rows of client logos drifting in opposite directions. Each row is a
// real horizontal scroller, so visitors can take over: hovering pauses it,
// and they can drag with the mouse, swipe on a trackpad or touch screen, or
// shift + scroll the wheel. The list is rendered three times and the scroll
// position is kept inside the middle copy, so the loop never runs out.
// Visitors who prefer reduced motion get the static grid instead.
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
    let hovering = false;
    let dragging = false;
    let touchUntil = 0;
    let dragStartX = 0;
    let dragStartPos = 0;
    let last = 0;
    let frame = 0;

    // Keep the position inside the middle copy so there is always room to
    // move either way.
    const wrap = (p: number) => {
      if (period <= 0) return p;
      while (p < period) p += period;
      while (p >= period * 2) p -= period;
      return p;
    };

    const measure = () => {
      const items = el.querySelectorAll<HTMLElement>("[data-copy-start]");
      if (items.length < 2) return;
      const offsetInPeriod = period > 0 ? pos - period : 0;
      period = items[1].offsetLeft - items[0].offsetLeft;
      pos = wrap(period + offsetInPeriod);
      el.scrollLeft = pos;
    };

    const paused = () => hovering || dragging || performance.now() < touchUntil;

    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 100) / 1000 : 0;
      last = now;
      if (!paused() && period > 0) {
        pos = wrap(pos + (reverse ? -1 : 1) * (period / LOOP_SECONDS) * dt);
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };

    // A scroll the visitor made (wheel, trackpad, touch): follow it, and
    // jump back into the middle copy if they went past either end.
    const onScroll = () => {
      if (!paused()) return;
      const next = wrap(el.scrollLeft);
      pos = next;
      if (Math.abs(next - el.scrollLeft) > 1) el.scrollLeft = next;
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
      el.scrollLeft = pos;
    };
    const endDrag = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      delete el.dataset.dragging;
    };

    const onTouch = () => {
      touchUntil = performance.now() + TOUCH_RESUME_MS;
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
    el.addEventListener("touchstart", onTouch, { passive: true });
    el.addEventListener("touchmove", onTouch, { passive: true });
    el.addEventListener("touchend", onTouch, { passive: true });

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
      el.removeEventListener("touchstart", onTouch);
      el.removeEventListener("touchmove", onTouch);
      el.removeEventListener("touchend", onTouch);
    };
  }, [reverse]);

  return (
    <div
      ref={scrollerRef}
      className="no-scrollbar relative cursor-grab select-none overflow-x-auto overscroll-x-contain data-[dragging=true]:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <div className="flex w-max gap-4">
        {[0, 1, 2].flatMap((copy) =>
          row.map((client, i) => (
            <div
              key={`${client.name}-${copy}`}
              data-copy-start={i === 0 ? "" : undefined}
              // Only the middle copy is read out; the others are visual repeats.
              aria-hidden={copy !== 1 || undefined}
              // Logos have a flat white background baked in; multiply
              // blends it into this opaque tile (see ClientLogoGrid).
              className="relative h-20 w-36 shrink-0 border border-ink/10 bg-paper md:h-24 md:w-48"
            >
              <Image
                src={client.logo}
                alt={copy !== 1 ? "" : client.name}
                fill
                draggable={false}
                sizes="192px"
                className={cn("pointer-events-none mix-blend-multiply object-contain p-3", client.logoClassName)}
              />
            </div>
          )),
        )}
      </div>
    </div>
  );
}
