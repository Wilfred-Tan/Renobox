import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { StatCounter } from "@/components/ui/StatCounter";
import { BrandCard, ExpandableLocations } from "@/components/cards/BrandCard";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { projects } from "@/lib/data/projects";
import { brands, totalBrandLocations } from "@/lib/data/brands";
import { trackRecord } from "@/lib/data/trackRecord";
import { site } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Fit-outs for F&B chains, retailers, corporate offices, and developers across Singapore. Featured projects and our full track record.",
};

// Rounded down so the headline figure never overstates the list below.
const brandLocationsFloor = Math.floor(totalBrandLocations / 50) * 50;

const headlineStats = [
  { value: brandLocationsFloor, suffix: "+", label: "Brand Locations" },
  { value: brands.length, suffix: "", label: "Brands With Multiple Outlets" },
  ...site.stats.slice().reverse(),
];

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Built across Singapore, outlet by outlet."
        description={`${brandLocationsFloor}+ brand locations and ${site.stats[1].value}+ projects over ${site.stats[0].value}+ years. A selection is photographed in detail below, followed by our full track record.`}
        imageSrc="/images/portfolio/pizza-hut-tiong-bahru/2.jpg"
      />

      {/* Headline figures + jump links */}
      <section className="border-b border-paper/10 bg-ink text-paper">
        <Container size="wide" className="py-12 md:py-14">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {headlineStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-paper/60">{stat.label}</dt>
                <dd className="font-heading text-4xl font-semibold text-gold-bright md:text-5xl">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>
          <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-3">
            <a
              href="#featured"
              className="inline-flex min-h-11 items-center rounded-full border border-paper/20 px-5 text-sm font-medium transition-colors hover:border-gold-bright hover:text-gold-bright"
            >
              Featured Projects
            </a>
            <a
              href="#track-record"
              className="inline-flex min-h-11 items-center rounded-full border border-paper/20 px-5 text-sm font-medium transition-colors hover:border-gold-bright hover:text-gold-bright"
            >
              Full Track Record
            </a>
          </nav>
        </Container>
      </section>

      {/* Featured projects (the ones with photos) */}
      <section id="featured" className="scroll-mt-20 py-24 md:py-32">
        <Container size="wide">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Featured Projects"
              title="A closer look."
              description="A recent selection we've photographed in detail. Filter by category to see relevant work."
            />
          </RevealOnScroll>
          <div className="mt-12">
            <PortfolioGrid projects={projects} />
          </div>
          <p className="mt-16 text-center text-sm text-muted">
            We&apos;re adding photos of more projects over time. The full list is below.
          </p>
        </Container>
      </section>

      {/* Full track record */}
      <section id="track-record" className="scroll-mt-20 bg-ink py-24 text-paper md:py-32">
        <Container size="wide">
          <RevealOnScroll>
            <SectionHeading
              eyebrow="Full Track Record"
              title="Brands we've built for, outlet by outlet."
              description={`${brandLocationsFloor}+ locations across ${brands.length} brands with multiple outlets. Gold locations have a photo gallery.`}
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

          <RevealOnScroll className="mt-24">
            <h3 className="font-heading text-3xl font-semibold md:text-4xl">Other notable work</h3>
          </RevealOnScroll>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {trackRecord.map((category, i) => (
              <RevealOnScroll key={category.title} delay={(i % 2) * 100}>
                <div className="flex h-full flex-col border border-paper/15 p-6 md:p-8">
                  <p className="font-heading text-5xl font-semibold text-gold-bright">
                    {category.items.length}
                  </p>
                  <p className="mt-1 font-heading text-xl font-semibold">{category.title}</p>
                  <p className="text-sm text-paper/50">{category.description}</p>
                  <ExpandableLocations locations={category.items} />
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
