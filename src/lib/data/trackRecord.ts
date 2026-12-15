import type { BrandLocation } from "@/lib/data/brands";

// Other notable work beyond the multi-outlet brands (from the company profile).
//
// Corporate office clients are described generically on purpose — we haven't
// confirmed that each company is happy to be named. Only swap in a real name
// once the client has agreed to it. The same applies to any new entry here:
// if in doubt, describe the client rather than naming it.
//
// Don't add unconfirmed claims (warranties, timelines, capacity) to this copy.

export type TrackRecordCategory = {
  title: string;
  description: string;
  items: BrandLocation[];
};

export const trackRecord: TrackRecordCategory[] = [
  {
    title: "Corporate Offices",
    description: "Office fit-outs for multinationals, financial firms, and public-sector clients.",
    items: [
      { name: "Global shipping line — MBFC Tower 3" },
      { name: "Shipping & logistics group — MBFC Tower 2" },
      { name: "Commercial vehicle maker — Metropolis Tower 2" },
      { name: "Insurance company — UE BizHub West" },
      { name: "Corporate office — One Raffles Quay" },
      { name: "Logistics company — Changi Business Park" },
      { name: "Media group — Toa Payoh North", slug: "office-toa-payoh" },
      { name: "Public-sector agency office" },
      { name: "Telecommunications company — Thomson Road" },
      { name: "Networking technology company" },
      { name: "Law firm — International Plaza" },
      { name: "Bank — OUE Bayfront" },
      { name: "Corporate office — IOI Central Boulevard Towers" },
      { name: "Self-storage operator — Commonwealth Drive" },
      { name: "Investment firm — Orchard" },
      { name: "Corporate office — Jalan Sultan" },
      { name: "Venture firm — Penang Road" },
      { name: "Corporate office — Republic Plaza" },
      { name: "Multiple office units — Grantral Complex" },
    ],
  },
  {
    title: "Restaurants & Cafés",
    description: "Single-site F&B fit-outs, from coffee bars to steakhouses.",
    items: [
      { name: "Muted", slug: "muted-joo-chiat" },
      { name: "September Coffee", slug: "september-coffee" },
      { name: "Black Angus Steakhouse" },
      { name: "Dean & DeLuca" },
      { name: "Cold Stone & Quiznos" },
      { name: "Jamaica Blue" },
      { name: "Luckin Coffee" },
      { name: "Kebuke" },
      { name: "Corney & Borrow" },
      { name: "Crown Coffee" },
      { name: "June Coffee" },
      { name: "Ochre" },
      { name: "Sumo & Salta" },
      { name: "Club Me @ iFly Sentosa" },
      { name: "Makan Pandang" },
      { name: "Kebab Express" },
    ],
  },
  {
    title: "Fitness, Wellness & Care",
    description: "Studios, beauty, clinics, and childcare.",
    items: [
      { name: "Club Pilates — Wood Square" },
      { name: "Club Pilates — The Riverwalk" },
      { name: "Gravity — SingPost Centre" },
      { name: "Blossom Beauty — Wisteria Mall" },
      { name: "Aesthetic clinic — International Building" },
      { name: "Childcare centre — Pasir Ris" },
    ],
  },
  {
    title: "Show Flats & Sales Galleries",
    description: "Show units and sales galleries for property developers.",
    items: [
      { name: "Far East Organization — Orchard New Space" },
      { name: "Far East Organization — Florida Park" },
      { name: "57 Meyer Road" },
      { name: "Alexis" },
      { name: "Water Wave" },
      { name: "Pavilion Park" },
      { name: "Orange Grove" },
      { name: "Elmira Heights" },
      { name: "Waterfront Key" },
      { name: "Lentor Hill" },
      { name: "Sloane Residences" },
      { name: "Bernam" },
      { name: "Ardor" },
      { name: "Sales gallery — Serangoon Road" },
    ],
  },
];
