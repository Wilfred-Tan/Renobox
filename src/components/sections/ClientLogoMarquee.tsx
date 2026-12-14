import Image from "next/image";
import { clients } from "@/lib/data/clients";
import { ClientLogoGrid } from "@/components/sections/ClientLogoGrid";
import { cn } from "@/lib/utils";

// Two rows of client logos drifting in opposite directions. The list is
// rendered twice per row and the track slides by -50%, so the loop is
// seamless. Hover (desktop) pauses it. Visitors who prefer reduced motion
// get the static grid instead — a frozen marquee would hide half the logos.
export function ClientLogoMarquee() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];

  return (
    <>
      <div className="flex flex-col gap-4 motion-reduce:hidden">
        {rows.map((row, r) => (
          <div
            key={r}
            className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          >
            <div
              className={cn(
                "flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]",
                r === 1 && "[animation-direction:reverse]",
              )}
            >
              {[...row, ...row].map((client, i) => (
                <div
                  key={`${client.name}-${i}`}
                  aria-hidden={i >= row.length || undefined}
                  // Logos have a flat white background baked in; multiply
                  // blends it into this opaque tile (see ClientLogoGrid).
                  className="relative h-20 w-36 shrink-0 border border-ink/10 bg-paper md:h-24 md:w-48"
                >
                  <Image
                    src={client.logo}
                    alt={i >= row.length ? "" : client.name}
                    fill
                    sizes="192px"
                    className={cn("mix-blend-multiply object-contain p-3", client.logoClassName)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="hidden motion-reduce:block">
        <ClientLogoGrid />
      </div>
    </>
  );
}
