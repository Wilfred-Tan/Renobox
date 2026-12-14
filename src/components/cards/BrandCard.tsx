import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import type { Brand, BrandLocation } from "@/lib/data/brands";

// How many locations show before the "Show all" toggle.
const PREVIEW_COUNT = 6;

export function BrandCard({ brand }: { brand: Brand }) {
  const count = brand.countLabel ?? String(brand.locations.length);
  return (
    <div className="flex h-full flex-col border border-paper/15 p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <p className="font-heading text-5xl font-semibold text-gold-bright">{count}</p>
        {brand.logo && (
          // Logos have white backgrounds, so they sit on a light tile.
          <div className="relative h-14 w-24 shrink-0 rounded-sm bg-white">
            <Image
              src={brand.logo}
              alt={`${brand.name} logo`}
              fill
              sizes="96px"
              className="object-contain p-1.5"
            />
          </div>
        )}
      </div>
      <p className="mt-1 font-heading text-xl font-semibold">{brand.name}</p>
      <p className="text-sm text-paper/50">
        {brand.countLabel ? "locations — a selection below" : "locations"}
      </p>
      <ExpandableLocations
        locations={brand.locations}
        moreLabel={(rest) =>
          brand.countLabel ? `Show ${rest} more` : `Show all ${brand.locations.length}`
        }
      />
    </div>
  );
}

/** Chip list that shows the first few entries and folds the rest into a native <details>. */
export function ExpandableLocations({
  locations,
  moreLabel = (rest) => `Show ${rest} more`,
}: {
  locations: BrandLocation[];
  moreLabel?: (rest: number) => string;
}) {
  const preview = locations.slice(0, PREVIEW_COUNT);
  const rest = locations.slice(PREVIEW_COUNT);
  return (
    <>
      <LocationList locations={preview} />
      {rest.length > 0 && (
        // Native <details>: works without JS and is keyboard accessible.
        <details className="group mt-3">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-gold-bright [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">{moreLabel(rest.length)}</span>
            <span className="hidden group-open:inline">Show fewer</span>
            <ChevronDownIcon
              className="h-4 w-4 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <LocationList locations={rest} />
        </details>
      )}
    </>
  );
}

function LocationList({ locations }: { locations: BrandLocation[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {locations.map((l) => (
        <li key={l.name}>
          {l.slug ? (
            <Link
              href={`/portfolio/${l.slug}`}
              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-gold-bright/60 px-3 text-sm text-gold-bright transition-colors hover:bg-gold-bright hover:text-ink"
            >
              {l.name}
              <ArrowUpRightIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <span className="inline-flex min-h-9 items-center rounded-full border border-paper/15 px-3 text-sm text-paper/70">
              {l.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
