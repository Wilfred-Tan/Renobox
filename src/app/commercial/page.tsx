import type { Metadata } from "next";
import {
  BuildingStorefrontIcon,
  ShoppingBagIcon,
  BuildingOffice2Icon,
  ClipboardDocumentCheckIcon,
  RectangleGroupIcon,
  PencilSquareIcon,
  ArrowUpRightIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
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
import { brands, totalBrandLocations } from "@/lib/data/brands";
import { whatsappHref } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Main Contractor for Commercial Fit-Outs",
  description:
    "Main contractor for F&B chains, retailers, and corporate offices in Singapore, building to your own design team's drawings around your opening date.",
};

const services = [
  {
    icon: RectangleGroupIcon,
    title: "Built to Your Drawings",
    description:
      "We take your design team's or appointed ID's drawings and brand standards and build them faithfully, with one contract and one point of contact across every trade on site.",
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
      "Durable stores that put your brand front and centre and that hold up under daily footfall without losing their finish.",
  },
  {
    icon: BuildingOffice2Icon,
    title: "Corporate Office Fit-Outs",
    description:
      "Full floor and phased fit-outs planned around your working hours, so your team stays operational throughout.",
  },
  {
    icon: ClipboardDocumentCheckIcon,
    title: "Landlord & Building Coordination",
    description:
      "Landlord fit-out guidelines and building management requirements coordinated alongside construction, not left for you to chase separately.",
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
      "Yes, that's our core work. We regularly deliver as main contractor against designs from our clients' in-house teams and appointed architects or interior designers. If you need design as well, we offer that too.",
  },
  {
    question: "Can you handle a rollout across several outlets?",
    answer:
      "Yes, we've built outlet after outlet for brands like KFC, Pizza Hut, and Burger King. We can take on a single site or work as part of a wider rollout, scoped around your schedule.",
  },
  {
    question: "Can you refresh or refurbish an existing outlet?",
    answer:
      "Yes, from a partial refresh to a full refit. Where the outlet needs to keep trading, we can phase works after hours or across weekends.",
  },
  {
    question: "Can you build our counters, seating, and fixtures?",
    answer:
      "Yes. Custom carpentry such as counters, booth seating, and display fixtures is built in our own Singapore factory to your drawings and brand specs.",
  },
  {
    question: "Do you deal with the landlord or mall management?",
    answer:
      "Yes. We coordinate with landlords and mall management on fit-out guidelines, site access, and handover requirements, so you're not caught in the middle.",
  },
  {
    question: "Who do we deal with during the project?",
    answer:
      "One point of contact for every trade on site. We report to whoever you nominate: your operations team, your appointed designer, or your project manager.",
  },
  {
    question: "Can you work around our operating hours?",
    answer:
      "Yes, where needed. We can phase works after hours or across weekends. We'll scope this with you up front.",
  },
  {
    question: "What do you need from us to quote?",
    answer:
      "Your drawings or brand guidelines, the unit location and size, and your target opening date. Once we've reviewed them and the site, you get an itemised quote and a timeline built around that date.",
  },
];

const commercialProjects = projects.filter((p) => p.category === "commercial");

export default function CommercialPage() {
  return (
    <>
      <PageHero
        eyebrow="Main Contractor"
        title="Your brand's design, executed to the detail."
        description="We're the main contractor for F&B chains, retailers, and corporate offices. We build to your own design team's or appointed designer's drawings, around your opening date. Need design too? We can support that."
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
              description="From a single outlet to a rollout across many, the same team stays with the project from your drawings to handover."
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
              eyebrow="Brands With Multiple Outlets"
              title="Built for brands with more than one outlet."
              description={`Over ${Math.floor(totalBrandLocations / 50) * 50} locations across ${brands.length} brands. Working across multiple outlets for the same brand means we build to the same standards from one site to the next.`}
              tone="light"
            />
          </RevealOnScroll>
          <ul className="mt-14 grid grid-cols-2 border-t border-l border-paper/15 sm:grid-cols-3 lg:grid-cols-4">
            {brands.map((brand) => (
              <li key={brand.name} className="flex flex-col gap-4 border-r border-b border-paper/15 p-4 md:p-6">
                {brand.logo ? (
                  // Logos have white backgrounds, so they sit on a light tile.
                  <div className="relative h-14 w-full max-w-28 rounded-sm bg-white">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      fill
                      sizes="112px"
                      className="object-contain p-1.5"
                    />
                  </div>
                ) : (
                  // Clients that can't be named get a neutral tile so the grid stays even.
                  <div className="flex h-14 w-full max-w-28 items-center justify-center rounded-sm border border-paper/15">
                    <BuildingStorefrontIcon className="h-6 w-6 text-paper/40" aria-hidden="true" />
                  </div>
                )}
                <div className="flex items-baseline justify-between gap-2">
                  <span className="min-w-0 font-heading text-sm font-semibold sm:text-base md:text-lg">
                    {brand.name}
                  </span>
                  <span className="shrink-0 font-heading text-base font-semibold text-gold-bright sm:text-lg md:text-xl">
                    {brand.countLabel ?? brand.locations.length}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <RevealOnScroll className="mt-10">
            <Link
              href="/portfolio#track-record"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-gold-bright transition-colors hover:text-paper"
            >
              See our full track record
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </RevealOnScroll>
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
                View All Our Work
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
              Send us your drawings, the unit details, and your target opening date and we&apos;ll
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
