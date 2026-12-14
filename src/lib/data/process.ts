import type { ProcessStepItem } from "@/components/sections/ProcessTimeline";

// "How it works" steps for the ProcessTimeline on the service pages. Written
// only from claims the site already makes elsewhere (FAQ, services, why-us) —
// keep it that way: don't add promises (warranties, durations) that aren't
// confirmed.
export const commercialProcess: ProcessStepItem[] = [
  {
    title: "Consultation & Site Visit",
    description:
      "We walk the unit with you and go through your brief, brand guidelines, and opening date — so the plan starts from the deadline, not the other way round.",
  },
  {
    title: "Design & Quotation",
    description:
      "Working from our in-house design or your own architect's drawings, we prepare a competitively priced quote with an agreed timeline and milestones.",
  },
  {
    title: "Approvals & Fabrication",
    description:
      "SFA, URA, and fire safety coordination runs alongside the build, while custom carpentry is fabricated in our own Singapore factory.",
  },
  {
    title: "Build & Site Management",
    description:
      "One point of contact coordinates every trade on site, phasing works around your operating hours where needed, and keeps you updated without you having to chase.",
  },
  {
    title: "Handover",
    description: "A final walkthrough together, then the keys — ready for opening day.",
  },
];

export const residentialProcess: ProcessStepItem[] = [
  {
    title: "Consultation & Site Visit",
    description:
      "We visit your home, understand how you live, and talk through your budget and timeline — whether it's a BTO, resale flat, condo, or landed property.",
  },
  {
    title: "Space Planning & 3D Visualisation",
    description:
      "See your renovation before it's built, so decisions are made on-screen rather than mid-construction.",
  },
  {
    title: "Quotation & Approvals",
    description:
      "A competitively priced, itemised quote, with HDB permits or MCST house-rule approvals planned in from the start.",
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
