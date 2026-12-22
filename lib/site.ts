/**
 * Single source of truth for company facts used across metadata, JSON-LD,
 * the footer and contact surfaces. All values carried over from the Angular
 * site's shell template and About page.
 */

export const site = {
  name: "SV Lots",
  legalName: "SV Lots India Pvt Ltd",
  tagline: "From property records to property outcomes",
  description:
    "Software for a property's whole life: SVLots Record360, SVLots Platform, SVLots Build and SVLots Sales carry its documents, survey and plan, development, sale and upkeep on one record.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://svlots.com",

  email: "info@svlots.com",

  /**
   * Recovered from the company's own carousel1.png marketing banner and
   * confirmed by the client. The Angular site never surfaced a phone number
   * anywhere, in a market that converts on calls.
   */
  phone: {
    display: "+91 72045 13996",
    /** E.164, for tel: and wa.me links */
    e164: "+917204513996",
  },
  whatsapp: "917204513996",

  address: {
    line1: '"Omkara", 5th Cross, SIT Extension',
    city: "Tumkur",
    region: "Karnataka",
    postalCode: "572102",
    country: "IN",
  },

  mapsUrl: "https://www.google.com/maps/place/Chirantana",

  developer: {
    name: "AppsNxt Cloud Solutions",
  },

  /**
   * The CRM SV Lots operates for itself and for other real-estate businesses.
   * The legal pages cover it, and the SV Lots Meta app (WhatsApp, Lead Ads)
   * points its privacy, terms and data-deletion URLs at this site.
   */
  crm: {
    name: "SVLots Sales CRM",
    url: "https://crm.svlots.com",
  },

  /** Construction operations for contractors; in a paid pilot (Build D-140). */
  build: {
    name: "SVLots Build",
    url: "https://build.svlots.com",
  },

  /** Sibling products the "Get Access" CTAs point at. */
  external: {
    revenueModel: "https://sathyananda.balajitransports.in",
    layoutModel: "https://layout.balajitransports.in",
    rentalModel: "https://rentalproperty.balajitransports.in",
  },
} as const;

export const telHref = `tel:${site.phone.e164}`;
export const whatsappHref = `https://wa.me/${site.whatsapp}`;

/** WhatsApp chat with a message already typed in. */
export const whatsappMessageHref = (text: string) =>
  `${whatsappHref}?text=${encodeURIComponent(text)}`;

export const formattedAddress = [
  site.address.line1,
  `${site.address.city} - ${site.address.postalCode}`,
  site.address.region,
].join(", ");

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const primaryNav: NavItem[] = [
  {
    label: "Platform",
    href: "/end-to-end",
    children: [
      {
        label: "End to end",
        href: "/end-to-end",
        description:
          "Five software modules on one record, from first document to lifelong care",
      },
      {
        label: "SVLots Sales",
        href: "/crm",
        description: "The CRM that sells every plot and flat",
      },
      {
        label: "SVLots Build",
        href: "/build",
        description: "Daily reports, materials, labour and money across sites",
      },
    ],
  },
  { label: "The record", href: "/#record" },
  { label: "For lenders", href: "/#lenders" },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About", href: "/about", description: "Who is behind SV Lots" },
      { label: "Projects", href: "/projects", description: "Layouts and developments" },
      {
        label: "Property models",
        href: "/property-models",
        description: "Revenue, layout, sites, building and rental models",
      },
      { label: "Gallery", href: "/gallery" },
      { label: "Insights", href: "/insights" },
    ],
  },
];

export const footerNav = {
  product: [
    { label: "End to end", href: "/end-to-end" },
    { label: "The record", href: "/#record" },
    { label: "For lenders", href: "/#lenders" },
    { label: "SVLots Sales", href: "/crm" },
    { label: "SVLots Build", href: "/build" },
    { label: "Area calculator", href: "/tools/area-calculator" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Property models", href: "/property-models" },
    { label: "Gallery", href: "/gallery" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-of-use" },
    { label: "Data Deletion", href: "/data-deletion" },
  ],
};
