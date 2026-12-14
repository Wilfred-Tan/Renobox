import Link from "next/link";
import Image from "next/image";
import { ArrowUpRightIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { Badge } from "@/components/ui/Badge";
import { ProjectPlaceholder } from "@/components/cards/ProjectPlaceholder";
import type { Project } from "@/lib/data/projects";

// Desktop (hover-capable devices): the cover zooms and cross-fades to the
// project's second photo, and a "View project" bar slides up. Tailwind v4's
// `hover:` only applies under `(hover: hover)`, so touch devices never get a
// stuck hover state — they get the always-visible photo-count badge instead.
export function ProjectCard({ project }: { project: Project }) {
  const [cover, second] = project.images;
  const sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw";
  const photoCount = project.images.length;

  return (
    <Link href={`/portfolio/${project.slug}`} className="group flex flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
        {cover ? (
          <>
            <Image
              src={cover}
              alt={project.title}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
            {second && (
              <Image
                src={second}
                alt=""
                fill
                sizes={sizes}
                className="object-cover opacity-0 transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <ProjectPlaceholder project={project} size="card" />
        )}
        <span className="absolute top-4 left-4">
          <Badge tone="dark">{project.category === "commercial" ? "Commercial" : "Residential"}</Badge>
        </span>
        {photoCount > 1 && (
          <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-ink/60 px-2.5 py-1 text-xs font-medium text-paper backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-0">
            <PhotoIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {photoCount}
            <span className="sr-only">photos</span>
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-gradient-to-t from-ink/90 to-transparent px-5 pt-10 pb-5 text-sm font-semibold text-paper transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
          View project
          <ArrowUpRightIcon className="h-4 w-4 text-gold-bright" aria-hidden="true" />
        </span>
      </div>
      <div>
        <h3 className="font-heading text-xl font-semibold text-ink transition-colors group-hover:text-gold-deep">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted">
          {project.location} &middot; {project.year}
        </p>
      </div>
    </Link>
  );
}
