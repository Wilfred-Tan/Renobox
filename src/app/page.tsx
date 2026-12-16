import {
  ClipboardDocumentCheckIcon,
  HomeModernIcon,
  PencilSquareIcon,
  UserGroupIcon,
  BuildingOfficeIcon,
  SparklesIcon,
  CubeIcon,
  ArrowUpRightIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ScrollParallax } from "@/components/ui/ScrollParallax";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { FeatureItem } from "@/components/cards/FeatureItem";
import { ClientLogoMarquee } from "@/components/sections/ClientLogoMarquee";
import { site } from "@/lib/data/site";
import { projects } from "@/lib/data/projects";

// Hand-picked to lead with brand and corporate work (our core market as a main
// contractor) — residential lives on its own page. Suntec City has no photos
// yet, so it's excluded.
const featuredSlugs = [
  "muted-joo-chiat",
  "kfc-plq",
  "office-mbfc",
  "pizza-hut-tiong-bahru",
  "september-coffee",
  "office-toa-payoh",
];
const featuredProjects = featuredSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

// Hand-picked across all projects in each category — not a generic slice —
// for the "What We Do" slideshow cards. Update if a stronger shot turns up.
// Ordered so no two neighbouring slides come from the same outlet, which
// makes the run read as many projects rather than a few.
const commercialShowcase = [
  "/images/portfolio/muted-joo-chiat/muted-03.jpg",
  "/images/portfolio/kfc-plq/5.jpg",
  "/images/portfolio/september-coffee/1.jpg",
  "/images/portfolio/pizza-hut-tiong-bahru/1.jpg",
  "/images/portfolio/kfc-amk/1.jpg",
  "/images/portfolio/muted-joo-chiat/muted-01.jpg",
  "/images/portfolio/kfc-downtown-east/2.jpg",
  "/images/portfolio/september-coffee/11.jpg",
  "/images/portfolio/pizza-hut-tiong-bahru/5.jpg",
  "/images/portfolio/kfc-csp/2.jpg",
  "/images/portfolio/muted-joo-chiat/muted-06.jpg",
  "/images/portfolio/september-coffee/5.jpg",
];
const officeShowcase = [
  "/images/portfolio/office-mbfc/1.jpg",
  "/images/portfolio/office-toa-payoh/1.jpg",
  "/images/portfolio/office-mbfc/3.jpg",
  "/images/portfolio/office-toa-payoh/2.jpg",
  "/images/portfolio/office-mbfc/2.jpg",
];

const whyUsItems = [
  {
    icon: ClipboardDocumentCheckIcon,
    title: "Built to Your Drawings",
    description:
      "We execute your design and brand standards as drawn, down to the materials, finishes and details, working alongside your in-house design team or appointed interior designer.",
  },
  {
    icon: BuildingOfficeIcon,
    title: "Our In-House Factory",
    description:
      "A 20-strong in-house team of carpenters, painters, and masons works out of our own Singapore factory, so we're not waiting on outside trade schedules.",
  },
  {
    icon: SparklesIcon,
    title: "Trusted by Major F&B Brands",
    description:
      "KFC, Pizza Hut, Burger King, an international coffee chain and more. Outlet after outlet, to exacting brand standards, landlord requirements, and opening dates that don't move.",
  },
  {
    icon: UserGroupIcon,
    title: "One Point of Contact",
    description:
      "A dedicated project manager coordinates every trade, the landlord, and authority submissions, and keeps your team updated without you having to chase.",
  },
];

// Lighter-weight paths alongside the two primary crafts above — same "pick
// your path" idea, without the full slideshow-card treatment.
const secondarySegments = [
  {
    href: "/partnerships",
    icon: UserGroupIcon,
    title: "Design Firm Partnerships",
    description: "Main contractor support for interior design firms executing their clients' projects.",
  },
  {
    href: "/contact",
    icon: PencilSquareIcon,
    title: "Design Support",
    description: "No design team? We can prepare the design and drawings, then build them under one contract.",
  },
  {
    href: "/residential",
    icon: HomeModernIcon,
    title: "Residential Renovation",
    description: "HDB, condo and landed homes, with the same team and standards.",
  },
  {
    href: "/contact",
    icon: CubeIcon,
    title: "Bespoke Furniture",
    description: "Custom furniture and joinery, sized and finished for your space.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92dvh] items-end overflow-hidden bg-ink">
        {/* Background drifts down slower than the page (parallax) while slowly
            zooming in (ken-burns) — two transforms, so two wrappers. */}
        <ScrollParallax speed={0.35} className="absolute inset-0">
          <div className="absolute inset-0 animate-ken-burns">
            <Image
              src="/images/portfolio/september-coffee/11.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </ScrollParallax>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/70 to-ink/40" />
        <ScrollParallax speed={-0.12} fade className="relative z-10 w-full">
        <Container size="wide" className="pt-40 pb-20 md:pt-48 md:pb-28">
          <p className="mb-6 flex animate-fade-up items-center gap-3 text-xs font-semibold tracking-[0.25em] text-gold-bright uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            <span className="h-px w-8 bg-gold-bright" />
            Main Contractor &middot; Singapore
          </p>
          <h1 className="max-w-4xl animate-fade-up text-5xl leading-[1.02] font-semibold tracking-tight text-balance text-paper [animation-delay:120ms] font-heading md:text-7xl lg:text-8xl">
            Your design,{" "}
            <span className="text-gold-bright drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              built to spec.
            </span>
          </h1>
          <p className="mt-8 max-w-xl animate-fade-up text-lg leading-relaxed text-paper/70 [animation-delay:240ms] md:text-xl">
            {site.name}{" "}is the main contractor for F&amp;B chains, retailers, and corporate
            offices across Singapore. We build to your own design team&apos;s drawings, backed by
            our in-house factory. Design support available when you need it.
          </p>
          <div className="mt-10 flex animate-fade-up flex-col gap-4 [animation-delay:360ms] sm:flex-row">
            <Button href="/contact" size="lg">
              Send Us Your Drawings
            </Button>
            <Button href="/portfolio" size="lg" variant="on-dark">
              View Our Work
            </Button>
          </div>
          <div className="mt-16 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-3 border-t border-paper/10 pt-8 text-xs font-medium tracking-wide text-paper/50 uppercase [animation-delay:480ms]">
            {site.certifications.map((c) => (
              <span key={c.label}>{c.label}</span>
            ))}
          </div>
        </Container>
        </ScrollParallax>
      </section>

      {/* Corporate clients — our strongest proof, so it comes straight after the hero */}
      <section className="py-20 md:py-24">
        <Container size="wide">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Trusted By"
              title="The brands who trust us to build."
            />
          </RevealOnScroll>
          <RevealOnScroll delay={100} className="mt-12">
            <ClientLogoMarquee />
          </RevealOnScroll>
        </Container>
      </section>

      {/* Stat bar */}
      <section className="bg-ink-soft py-14">
        <Container size="wide">
          <div className="grid grid-cols-2 gap-8 sm:flex sm:items-center sm:justify-center sm:gap-24">
            {site.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-4xl font-bold text-paper md:text-5xl">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-paper/50">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section className="bg-ink py-24 text-paper md:py-32">
        <Container size="wide">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Why Us"
              title="Built for clients who can't afford surprises."
              tone="light"
            />
          </RevealOnScroll>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {whyUsItems.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 100}>
                <FeatureItem
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  tone="light"
                />
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* Dual path intro */}
      <section className="py-24 md:py-32">
        <Container size="wide">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="What We Do"
              title="Main contractor for brands, first."
              description="Our core work is executing commercial fit-outs designed by our clients' own teams or appointed interior designers: F&B outlets, retail stores, and corporate offices with opening dates that can't slip."
            />
          </RevealOnScroll>
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <RevealOnScroll delay={80}>
              <ServiceCard
                href="/commercial"
                title="F&B & Retail Fit-Outs"
                imageLabel="F&B & Retail"
                images={commercialShowcase}
                description="Restaurants, cafes, and retail outlets for brand teams and their designers, built to your drawings and around your opening date."
              />
            </RevealOnScroll>
            <RevealOnScroll delay={160}>
              <ServiceCard
                href="/commercial"
                title="Corporate Office Fit-Outs"
                imageLabel="Corporate Offices"
                images={officeShowcase}
                description="Full floor and phased office fit-outs for corporate clients, planned around your working hours so your team stays operational."
              />
            </RevealOnScroll>
          </div>

          <p className="mt-14 text-sm font-semibold tracking-wide text-muted uppercase">
            We Also Offer
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {secondarySegments.map((item, i) => (
              <RevealOnScroll key={item.title} delay={(i % 2) * 100}>
                <Link
                  href={item.href}
                  className="group flex items-start gap-4 border border-ink/10 p-6 transition-colors duration-300 hover:border-gold/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink/5 text-gold-deep">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{item.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-deep">
                      Learn more
                      <ArrowUpRightIcon
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      {/* Portfolio teaser */}
      <section className="bg-paper-dim py-24 md:py-32">
        <Container size="wide">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <RevealOnScroll>
              <SectionHeading
                eyebrow="Selected Work"
                title="Recent projects across Singapore."
                description={`What's below is our more recent work, the projects we have the best photos of. For most of our ${site.stats[0].value}+ years, word of mouth was all the marketing this business needed. We're only now growing beyond that to reach a wider audience, so don't hesitate to ask about the projects that came before.`}
                className="max-w-xl"
              />
            </RevealOnScroll>
            <RevealOnScroll delay={100}>
              <Button href="/portfolio" variant="secondary">
                View All Our Work
              </Button>
            </RevealOnScroll>
          </div>
          {/* Phones: a horizontal swipe row that snaps card-by-card and bleeds
              to the screen edges. sm: and up: the usual grid. */}
          <div className="-mx-6 mt-14 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 no-scrollbar sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <RevealOnScroll
                key={project.slug}
                delay={(i % 3) * 100}
                className="w-[80%] shrink-0 snap-start sm:w-auto"
              >
                <ProjectCard project={project} />
              </RevealOnScroll>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-2 text-xs font-medium tracking-wide text-muted uppercase sm:hidden">
            Swipe for more
            <span aria-hidden="true">&rarr;</span>
          </p>
        </Container>
      </section>

      {/* Reviews CTA — no published reviews yet; this collects submissions for
          our team to vet before anything goes live (see ReviewForm). */}
      <section className="border-y border-ink/10 py-16">
        <Container size="default">
          <div className="flex flex-col items-center gap-4 text-center">
            <p className="font-heading text-2xl font-semibold text-ink md:text-3xl">
              Worked with us on a project?
            </p>
            <p className="max-w-md text-muted">
              We&apos;d love to hear how it went. Every submission is read by our team before
              it&apos;s published.
            </p>
            <Button href="/leave-a-review" variant="secondary" size="lg">
              Leave a Review
            </Button>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="bg-ink-soft py-24 md:py-28">
        <Container size="default" className="text-center">
          <RevealOnScroll>
            <h2 className="font-heading text-4xl font-semibold text-balance text-paper md:text-5xl">
              Have drawings ready?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-paper/60">
              Send us your drawings, scope and opening date, and we&apos;ll come back with a clear,
              competitively priced quote.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" size="lg">
                Send Us Your Drawings
              </Button>
              <Button href={site.landlinePhoneHref} size="lg" variant="on-dark">
                Call {site.landlinePhoneDisplay}
              </Button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
