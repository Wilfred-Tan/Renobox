export type Client = {
  name: string;
  logo: string;
  /** Extra classes to visually balance a logo that reads too large or small. */
  logoClassName?: string;
};

export const clients: Client[] = [
  // Wide wordmark with no built-in whitespace, so it needs extra padding.
  { name: "KFC", logo: "/images/logos/kfc.png", logoClassName: "md:px-6 md:py-7" },
  { name: "Pizza Hut", logo: "/images/logos/pizza-hut.png" },
  { name: "Burger King", logo: "/images/logos/burger-king.png" },
  { name: "Häagen-Dazs", logo: "/images/logos/haagen-dazs.png" },
  // Wide wordmark trimmed tight, so it gets the same extra padding as KFC.
  { name: "Muted", logo: "/images/logos/muted.png", logoClassName: "md:px-6 md:py-7" },
  { name: "September Coffee", logo: "/images/logos/september-coffee.jpg" },
  { name: "June Coffee", logo: "/images/logos/june-coffee.png" },
  { name: "Tully's Coffee", logo: "/images/logos/tullys-coffee.png" },
  { name: "Killiney", logo: "/images/logos/killiney.png" },
  { name: "Gelare", logo: "/images/logos/gelare.png" },
  { name: "Orange Julius", logo: "/images/logos/orange-julius.png" },
  { name: "Black Angus Steakhouse", logo: "/images/logos/black-angus-steakhouse.jpg" },
  { name: "Gingersnaps", logo: "/images/logos/gingersnaps.png" },
  { name: "Far East Organization", logo: "/images/logos/far-east-organization.png" },
  { name: "Advanced Dental", logo: "/images/logos/advanced-dental.png" },
  { name: "Fotohub", logo: "/images/logos/fotohub.jpg" },
  { name: "Gifts & Greetings", logo: "/images/logos/gifts-greetings.png" },
  { name: "Just Acia", logo: "/images/logos/just-acia-logo.jpg" },
  { name: "Maser Miller", logo: "/images/logos/maser-miller.png" },
];
