import type { ProcessStepItem } from "@/components/sections/ProcessTimeline";

// "How it works" steps for the ProcessTimeline on the service pages. Written
// only from claims the site already makes elsewhere (FAQ, services, why-us) —
// keep it that way: don't add promises (warranties, durations) that aren't
// confirmed.
export const commercialProcess: ProcessStepItem[] = [
  {
    title: "Drawings & Site Review",
    description:
      "Share your design drawings, brand guidelines, and opening date. We walk the unit and review the scope with your team or appointed designer, so the plan starts from the deadline, not the other way round.",
  },
  {
    title: "Quotation & Timeline",
    description:
      "A competitively priced quote, priced against your drawings, with an agreed timeline and milestones. No design team yet? We can support with design first.",
  },
  {
    title: "Coordination & Fabrication",
    description:
      "Landlord and building management requirements are coordinated alongside the build, while custom carpentry is fabricated in our own Singapore factory.",
  },
  {
    title: "Build & Site Management",
    description:
      "One point of contact coordinates every trade on site, phasing works around your operating hours where needed, and keeps you updated without you having to chase.",
  },
  {
    title: "Handover",
    description:
      "A final walkthrough with your team against the drawings, then the keys. Ready for opening day.",
  },
];

export const residentialProcess: ProcessStepItem[] = [
  {
    title: "Consultation & Site Visit",
    description:
      "We visit your home, understand how you live, and talk through your budget and timeline, whether it's a BTO, resale flat, condo, or landed property.",
  },
  {
    title: "Space Planning & 3D Visualisation",
    description:
      "See your renovation before it's built, so you make decisions on screen, not halfway through construction.",
  },
  {
    title: "Quotation & Approvals",
    description:
      "A competitively priced, itemised quote, with HDB permits or MCST house rule approvals planned in from the start.",
  },
  {
    title: "Build & Custom Carpentry",
    description:
      "Our in-house team builds your carpentry to your unit's actual dimensions, while one project manager coordinates every trade on site.",
  },
  {
    title: "Key Handover",
    description: "A final walkthrough together before we hand over the keys to your renovated home.",
  },
];
