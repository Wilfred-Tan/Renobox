import type { Metadata } from "next";
import {
  BuildingStorefrontIcon,
  ShoppingBagIcon,
  BuildingOffice2Icon,
  ClipboardDocumentCheckIcon,
  RectangleGroupIcon,
  PencilSquareIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { FeatureItem } from "@/components/cards/FeatureItem";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { PageHero } from "@/components/sections/PageHero";
import { Faq } from "@/components/sections/Faq";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { commercialProcess } from "@/lib/data/process";
import { projects } from "@/lib/data/projects";
import { brands, totalBrandLocations, type Brand } from "@/lib/data/brands";
import { whatsappHref } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Main Contractor for Commercial Fit-Outs",
  description:
    "Main contractor for F&B chains, retailers, and corporate offices in Singapore — executing your own design team's drawings, built around your opening date.",
};

const services = [
  {
    icon: RectangleGroupIcon,
    title: "Built to Your Drawings",
    description:
      "We take your design team's or appointed ID's drawings and brand standards and build them faithfully — one contract and one point of contact across every trade on site.",
  },
  {
    icon: BuildingStorefrontIcon,
    title: "F&B & Restaurant Fit-Outs",
    description:
      "Quick-service outlets, full-service restaurants, and specialty cafes, with kitchens and back-of-house built to your operational requirements.",
  },
  {
    icon: ShoppingBagIcon,
    title: "Retail Fit-Outs",
    description:
      "Durable, brand-forward store environments that hold up under daily footfall without losing their finish.",
  },
  {
    icon: BuildingOffice2Icon,
    title: "Corporate Office Fit-Outs",
    description:
      "Full-floor and phased fit-outs planned around your working hours, so your team stays operational throughout.",
  },
  {
    icon: ClipboardDocumentCheckIcon,
    title: "Licensing & Compliance Support",
    description:
      "SFA, URA, and fire safety coordination handled alongside construction, not left for you to chase separately.",
  },
  {
    icon: PencilSquareIcon,
    title: "Design Support, If You Need It",
    description:
      "No design team on this one? We can prepare the design and drawings too, then build them under the same contract.",
  },
];

const faqItems = [
  {
    question: "We already have our own design. Can you just build it?",
    answer:
      "Yes — that's our core work. We regularly deliver as main contractor against designs from our clients' in-house teams and appointed architects or interior designers. If you need design as well, we offer that too.",
  },
  {
    question: "Can you work around our operating hours?",
    answer:
      "Yes — for office and retail renovations we regularly phase works across weekends or after-hours to keep you operational. We'll scope this at the consultation stage.",
  },
  {
    question: "Do you handle F&B licensing and compliance?",
    answer:
      "We coordinate SFA kitchen requirements, URA change-of-use where applicable, and fire safety certification as part of the build, so it isn't a separate workstream for you to manage.",
  },
  {
    question: "What happens if there's a delay?",
    answer:
      "Our competitively priced quote includes an agreed timeline with milestones. If a delay originates on our side, we absorb the cost of catching back up — we don't pass site inefficiency on to you.",
  },
];

const commercialProjects = projects.filter((p) => p.category === "commercial");

export default function CommercialPage() {
  return (
    <>
      <PageHero
        eyebrow="Main Contractor"
        title="Your brand's design, executed to the detail."
        description="We're the main contractor for F&B chains, retailers, and corporate offices — building to your own design team's or appointed designer's drawings, around your opening date. Need design too? We can support that."
        imageSrc="/images/portfolio/kfc-downtown-east/1.jpg"
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button href="/contact" size="lg">
            Send Us Your Drawings
          </Button>
          <Button href="#portfolio" size="lg" variant="on-dark">
            View Commercial Projects
          </Button>
        </div>
      </PageHero>

      {/* Services */}
      <section className="py-24 md:py-32">
        <Container size="wide">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Services"
              title="What we deliver for brands and corporates."
              description="From a single outlet to a multi-outlet rollout, the same team stays with the project from your drawings to handover."
            />
          </RevealOnScroll>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <RevealOnScroll key={service.title} delay={(i % 3) * 100}>
                <FeatureItem
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="border-t border-ink/10 py-24 md:py-32">
        <Container size="wide">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <RevealOnScroll className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading
                eyebrow="How It Works"
                title="From your drawings to opening day."
                description="A clear sequence with one team accountable at every stage, so nothing falls between trades."
              />
            </RevealOnScroll>
            <ProcessTimeline steps={commercialProcess} />
          </div>
        </Container>
      </section>

      {/* Multi-outlet brands */}
      <section className="bg-ink py-24 text-paper md:py-32">
        <Container size="wide">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Multi-Outlet Brands"
              title="Built for brands with more than one outlet."
              description={`Over ${Math.floor(totalBrandLocations / 50) * 50} locations across ${brands.length} brands — working across multiple outlets for the same brand means we build to the same standards from one site to the next.`}
              tone="light"
            />
          </RevealOnScroll>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand, i) => (
              <RevealOnScroll key={brand.name} delay={(i % 3) * 100}>
                <BrandCard brand={brand} />
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="bg-paper-dim py-24 md:py-32">
        <Container size="wide">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <RevealOnScroll>
              <SectionHeading
                eyebrow="Recent Work"
                title="Commercial & F&B projects."
                className="max-w-xl"
              />
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <Button href="/portfolio" variant="secondary">
                View Full Portfolio
              </Button>
            </RevealOnScroll>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {commercialProjects.map((project, i) => (
              <RevealOnScroll key={project.slug} delay={(i % 3) * 100}>
                <ProjectCard project={project} />
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32">
        <Container size="narrow">
          <RevealOnScroll>
            <SectionHeading eyebrow="Common Questions" title="Before you get in touch." />
          </RevealOnScroll>
          <RevealOnScroll delay={100} className="mt-12">
            <Faq items={faqItems} />
          </RevealOnScroll>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-ink py-24 text-center md:py-28">
        <Container size="default">
          <RevealOnScroll>
            <h2 className="font-heading text-4xl font-semibold text-balance text-paper md:text-5xl">
              Have drawings and a deadline?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-paper/60">
              Send us your drawings, the unit details, and your target opening date — we&apos;ll
              respond with a scoped timeline.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" size="lg">
                Request a Quote
              </Button>
              <Button href={whatsappHref} target="_blank" rel="noopener noreferrer" size="lg" variant="on-dark">
                Chat on WhatsApp
              </Button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}

// How many locations show before the "Show all" toggle.
const PREVIEW_COUNT = 6;

function BrandCard({ brand }: { brand: Brand }) {
  const count = brand.countLabel ?? String(brand.locations.length);
  const preview = brand.locations.slice(0, PREVIEW_COUNT);
  const rest = brand.locations.slice(PREVIEW_COUNT);
  return (
    <div className="flex h-full flex-col border border-paper/15 p-6 md:p-8">
      <p className="font-heading text-5xl font-semibold text-gold-bright">{count}</p>
      <p className="mt-1 font-heading text-xl font-semibold">{brand.name}</p>
      <p className="text-sm text-paper/50">
        {brand.countLabel ? "locations — a selection below" : "locations"}
      </p>
      <LocationList locations={preview} />
      {rest.length > 0 && (
        // Native <details>: works without JS and is keyboard accessible.
        <details className="group mt-3">
          <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-gold-bright [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">
              {brand.countLabel ? `Show ${rest.length} more` : `Show all ${brand.locations.length}`}
            </span>
            <span className="hidden group-open:inline">Show fewer</span>
            <ChevronDownIcon className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <LocationList locations={rest} />
        </details>
      )}
    </div>
  );
}

function LocationList({ locations }: { locations: Brand["locations"] }) {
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
