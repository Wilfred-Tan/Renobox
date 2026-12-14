// Multi-outlet brands for the Main Contractor page, transcribed from the
// company's project lists ("Reno Box - Co Profile", Apr 2026, merged with
// "Reno Co Profile", May 2026). Duplicates removed and obvious spelling slips
// fixed. Some clients don't allow their name to be used: list those under a
// generic description instead. A location with `slug` links to its portfolio page (only those with
// photos); the rest are listed as plain text.
//
// Counts are "locations", not strictly "outlets": a few entries are non-retail
// sites for the brand (e.g. Orange Julius' training centre).

export type BrandLocation = { name: string; slug?: string };

export type Brand = {
  name: string;
  locations: BrandLocation[];
  /**
   * Set when `locations` is only a selection — e.g. the coffee chain, where the full
   * list runs past 100. The card then shows this as the count ("100+").
   */
  countLabel?: string;
  /** Logo in /public (white background). Leave unset for clients that can't be named. */
  logo?: string;
};

const names = (list: string[]): BrandLocation[] => list.map((name) => ({ name }));

export const brands: Brand[] = [
  {
    // Unnamed at the client's request: keep the brand name off the site.
    name: "International coffee chain",
    countLabel: "100+",
    // A selection of well-known sites from the 100+ on the list.
    locations: names([
      "Changi Airport T1–T4",
      "Jewel",
      "ION Orchard",
      "Marina Bay Sands",
      "VivoCity",
      "Raffles City",
      "Takashimaya",
      "Paragon",
      "Universal Studios Singapore",
      "Resorts World Sentosa",
      "Bird Paradise Mandai",
      "River Safari",
      "Holland Village",
      "Jurong Point",
      "Suntec City Mall",
      "Ocean Financial Centre",
      "Capital Tower",
      "Fusionopolis",
      "NTU North Spine",
      "Punggol Coast Mall",
    ]),
  },
  {
    name: "Burger King",
    logo: "/images/logos/burger-king.png",
    locations: names([
      "Raffles City",
      "Midpoint",
      "Liat Tower",
      "Singapore Expo",
      "UOB Centre",
      "Thomson Plaza",
      "Orchard Cineleisure",
      "Theme Park",
      "Far East Plaza",
      "Compass Point",
      "Burlington Square",
      "Bugis Village",
      "Heartland Mall",
      "OCBC Centre East",
      "Millenia Walk",
      "Changi Airport T2",
      "Peninsula Plaza",
      "Parkway Parade",
      "Tiong Bahru",
      "Plaza Singapura",
      "Tampines Mall",
      "Sembawang",
      "Tekka Mall",
      "Pasir Ris",
    ]),
  },
  {
    name: "Orange Julius",
    logo: "/images/logos/orange-julius.png",
    locations: names([
      "Shaw Tower",
      "International Plaza",
      "Thomson Plaza",
      "Liat Tower",
      "Theme Park",
      "Takashimaya",
      "Tampines Mall",
      "Raffles City",
      "Toa Payoh",
      "United Square",
      "Compass Point",
      "Training Centre",
      "Jurong Point",
      "World Trade Centre",
      "Changi Airport T1",
      "Orchard Building",
      "Tiong Bahru",
      "Junction 8",
      "Parkway Parade",
      "Pasir Ris",
    ]),
  },
  {
    name: "KFC",
    logo: "/images/logos/kfc.png",
    locations: [
      { name: "Ang Mo Kio", slug: "kfc-amk" },
      { name: "Anchor Point" },
      { name: "Bishan Junction 8" },
      { name: "Bukit Timah Plaza" },
      { name: "Clementi Mall" },
      { name: "Compassvale", slug: "kfc-compass-vale" },
      { name: "Greenridge Shopping Centre" },
      { name: "HarbourFront Centre" },
      { name: "NEX" },
      { name: "Paya Lebar Quarter", slug: "kfc-plq" },
      { name: "Orchard Scape" },
      { name: "Singapore Polytechnic", slug: "kfc-csp" },
      { name: "Tampines Mart" },
      { name: "The Woodgrove" },
      { name: "Tengah Drive" },
      { name: "Toa Payoh" },
      { name: "Valley Point" },
      { name: "Wisteria Mall" },
      { name: "Downtown East", slug: "kfc-downtown-east" },
    ],
  },
  {
    name: "Gifts Greetings",
    logo: "/images/logos/gifts-greetings.png",
    locations: names([
      "Great World City",
      "JEM",
      "NEX",
      "Paya Lebar Quarter",
      "Raffles City",
      "Suntec City Mall",
      "Tanglin Mall",
      "Tampines 1",
      "Wisma Atria",
    ]),
  },
  {
    name: "Gingersnaps",
    logo: "/images/logos/gingersnaps.png",
    locations: names([
      "IMM",
      "NEX",
      "Paragon",
      "Raffles City",
      "Parkway Parade",
      "Tampines Mall",
      "United Square",
    ]),
  },
  {
    name: "Pizza Hut",
    logo: "/images/logos/pizza-hut.png",
    locations: [
      { name: "East Point" },
      { name: "Kreta Ayer Road" },
      { name: "Tiong Bahru Plaza", slug: "pizza-hut-tiong-bahru" },
      { name: "Downtown East", slug: "pizza-hut-downtown-east" },
      { name: "Ang Mo Kio" },
      { name: "Wisteria Mall" },
    ],
  },
  {
    name: "Gelare",
    logo: "/images/logos/gelare.png",
    locations: names([
      "Holland Village",
      "Changi Airport T1",
      "Suntec City",
      "Hougang",
      "SMU",
      "East Coast Parkway",
    ]),
  },
  {
    name: "Foto Hub",
    logo: "/images/logos/fotohub.jpg",
    locations: names([
      "Jurong Point",
      "Paya Lebar Quarter",
      "Tampines Mall",
      "Westgate",
      "NEX",
      "Raffles City",
    ]),
  },
  {
    name: "Killiney",
    logo: "/images/logos/killiney.png",
    locations: names(["Sim Lim Square", "Golden Shoe Carpark", "Lorong Telok", "Square 2", "Millenia Walk"]),
  },
  {
    name: "Tully's Coffee",
    logo: "/images/logos/tullys-coffee.png",
    locations: names(["Far East Square", "Orchard Central", "West Coast Plaza"]),
  },
  {
    name: "Häagen-Dazs",
    logo: "/images/logos/haagen-dazs.png",
    locations: names(["ION Orchard", "Tampines Mall"]),
  },
  {
    name: "Just Acia",
    logo: "/images/logos/just-acia-logo.jpg",
    locations: names(["Dhoby Ghaut", "Downtown East"]),
  },
  {
    name: "Advanced Dental",
    logo: "/images/logos/advanced-dental.png",
    locations: names(["Jurong West", "Sengkang Grand Mall"]),
  },
];

/** Lower bound on total brand locations (a "100+" count counts as 100). */
export const totalBrandLocations = brands.reduce(
  (sum, b) => sum + (b.countLabel ? parseInt(b.countLabel, 10) : b.locations.length),
  0,
);
