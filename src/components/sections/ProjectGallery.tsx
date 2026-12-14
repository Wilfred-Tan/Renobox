"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowsPointingOutIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { isLandscape } from "@/lib/data/image-sizes";
import { cn } from "@/lib/utils";

// Grid of a project's photos (all but the cover, which is the page hero) that
// opens a full-screen viewer on tap/click. The viewer covers ALL photos,
// cover included, so the counter matches the project's real photo count.
// Navigation: swipe on touch, arrow keys on desktop, on-screen buttons on both.
export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;
  const count = images.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    // Lock page scroll behind the viewer; restore whatever was there before.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const trigger = triggerRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [isOpen, close, step]);

  const open = (index: number, el: HTMLElement) => {
    triggerRef.current = el;
    setOpenIndex(index);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  };

  if (count <= 1) return null;

  return (
    <>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.slice(1).map((src, i) => {
          // Landscape photos get the full width of the grid at a 3:2 tile;
          // portrait photos pair up two-to-a-row from sm: up. Below sm:,
          // everything stacks so a lone portrait never leaves an empty cell.
          const wide = isLandscape(src);
          const index = i + 1;
          return (
            <button
              key={src}
              type="button"
              onClick={(e) => open(index, e.currentTarget)}
              aria-label={`Enlarge photo ${index + 1} of ${count}`}
              className={cn(
                "group relative cursor-zoom-in overflow-hidden bg-ink-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                wide ? "aspect-[3/2] sm:col-span-2" : "aspect-[4/5]",
              )}
            >
              <Image
                src={src}
                alt={`${title} — photo ${index + 1}`}
                fill
                // A wide photo in the 3:2 tile is covered by HEIGHT, so it
                // needs ~(its aspect / 1.5) more width than the tile itself.
                sizes={
                  wide
                    ? "(min-width: 1024px) 65vw, 100vw"
                    : "(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                }
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-paper backdrop-blur-sm transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                <ArrowsPointingOutIcon className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          );
        })}
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photos`}
          className="fixed inset-0 z-[100] flex animate-[lightbox-in_200ms_ease-out] flex-col bg-ink/95 backdrop-blur-sm"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 py-4 text-paper md:px-8">
            <p className="text-sm font-medium tracking-wide text-paper/70 tabular-nums">
              {openIndex + 1} / {count}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="flex h-11 w-11 items-center justify-center rounded-full text-paper transition-colors hover:bg-paper/10 focus-visible:outline-2 focus-visible:outline-gold"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex-1 touch-pan-y"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Image
              key={images[openIndex]}
              src={images[openIndex]}
              alt={`${title} — photo ${openIndex + 1}`}
              fill
              sizes="100vw"
              className="animate-[lightbox-in_250ms_ease-out] object-contain px-2 md:px-20 md:pb-8"
              onClick={(e) => e.stopPropagation()}
            />
            {/* Preload neighbours so swiping feels instant. */}
            <div className="hidden" aria-hidden="true">
              {[1, -1].map((d) => {
                const src = images[(openIndex + d + count) % count];
                return <Image key={src} src={src} alt="" width={16} height={16} sizes="100vw" />;
              })}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
              className="absolute top-1/2 left-2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-paper transition-colors hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-gold md:left-6 md:flex"
            >
              <ChevronLeftIcon className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
              className="absolute top-1/2 right-2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/60 text-paper transition-colors hover:bg-gold hover:text-ink focus-visible:outline-2 focus-visible:outline-gold md:right-6 md:flex"
            >
              <ChevronRightIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile: thumb-reachable controls under the photo, plus a swipe hint. */}
          <div
            className="flex items-center justify-center gap-6 px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/20 text-paper active:bg-paper/10"
            >
              <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="text-xs tracking-wide text-paper/50 uppercase">Swipe</span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-paper/20 text-paper active:bg-paper/10"
            >
              <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
