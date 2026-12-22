/**
 * The property life cycle: five modules on one SVLots Platform record.
 *
 * Source: "SVLots – 5 Modules for the Complete Property Life Cycle (Steps,
 * Checklists, 25 Dec launch)", 16 Dec 2026: five modules in this order on one
 * record.
 *
 * Framing (founder, 22 Dec 2026): SVLots is a software company, and the copy
 * is written for the customer: what they get, in their words, never what our
 * people do. Module names:
 *   1 Documentation and Planning: SVLots Record360
 *   2 Field Insights and Data: insights and data from field teams, on SVLots Platform
 *   3 Development and Construction: SVLots Build
 *   4 Marketing and Sales: SVLots Sales
 *   5 Ownership and Care: SVLots Platform
 * Never "Consultancy", "Field App", or a service framing.
 *
 * Deliberately left out of the public page:
 * - People's names, internal statuses, KPIs, the launch plan, risks.
 * - Geography. Document names are generic, per PRODUCT.md.
 * - Any promise on title, approvals or returns.
 */

export type ModuleKey = "document" | "planning" | "development" | "sales" | "maintain";

export type LifecycleModule = {
  key: ModuleKey;
  number: number;
  /** What the customer gets done in this module. */
  name: string;
  /** One or two words, for the progress rail above the drawing. */
  short: string;
  /** The SVLots software that runs the module; a link where it has a page. */
  product: { name: string; href?: string };
  /** The line under the step's name in the flow diagram: how the customer does it. */
  via: string;
  /** Short summary for the flow diagram. */
  gist: string;
  /** What the customer gets from the ground in this module, when it is needed. */
  field?: string;
  title: string;
  body: string;
  steps: string[];
  /** What closes the module and what it opens. */
  gate: { label: string; body: string };
};

export const modules: LifecycleModule[] = [
  {
    key: "document",
    number: 1,
    name: "Documentation and Planning",
    short: "Documents",
    product: { name: "SVLots Record360" },
    via: "With SVLots Record360",
    gist: "Know what you own and what comes next",
    title: "Know exactly what you own, and what it needs.",
    body: "Add your property and pick its type. SVLots Record360 gives you the checklist for it, holds every paper in one place, and shows you at a glance what is present, what is missing and what is unclear. Then you plan the next step with nothing hidden.",
    steps: [
      "The right checklist for revenue land, converted land, a plot, a building or a rental",
      "Every document stored on your property's record, marked present, missing or unclear",
      "A clear gap list: what is missing, where to get it, how long it takes",
      "The approvals your plan needs, laid out before you spend on them",
      "Renewal dates tracked, so your file stays complete",
    ],
    gate: {
      label: "File complete",
      body: "You move on to field insights, or straight to listing.",
    },
  },
  {
    key: "planning",
    number: 2,
    name: "Field Insights and Data",
    short: "Field data",
    product: { name: "SVLots Platform" },
    via: "Gathered by field teams",
    gist: "Ground truth and the DPR",
    field: "Insights and data from field teams",
    title: "See the land as it really is, before you build on it.",
    body: "Field teams survey your land with Total Station or DGPS, and the data reaches your record the next day. SVLots Platform sets it beside your papers, shows you where the ground and the records disagree, and turns it into your Detailed Project Report: the layout, the land-use table, the estimates and the schedule.",
    steps: [
      "Boundary, levels, contours, access road and encroachment, measured on the ground",
      "The measured boundary compared with your records, before you plan anything",
      "CAD drawing, GIS and KML plot layers, and the area statement on your record",
      "Your layout plan, land-use table, bill of quantities and cash flow",
      "Review and sign-off, recorded",
    ],
    gate: {
      label: "DPR approved",
      body: "Construction starts in SVLots Build.",
    },
  },
  {
    key: "development",
    number: 3,
    name: "Development and Construction",
    short: "Construction",
    product: { name: "SVLots Build", href: "/build" },
    via: "With SVLots Build",
    gist: "Every site day, against the DPR",
    field: "Stage checks on the ground, if you want them",
    title: "Watch your site progress, day by day, against the plan.",
    body: "Your project is set up in SVLots Build with the DPR's stages. Your site supervisor reports every day from a phone, so you see the work, the material and the money without going to site. When you want a stage confirmed on the ground, field teams measure and photograph it against the DPR.",
    steps: [
      "A daily site report: work done, labour, material received and used, photos, problems",
      "Material and contractor payments recorded as they happen",
      "Each stage checked against the DPR, with measurements and photos",
      "Any change from the DPR recorded with its reason, and approved by you",
      "Weekly progress: planned against done, stage by stage",
    ],
    gate: {
      label: "Work done",
      body: "As-built survey, plot layers updated, final photos.",
    },
  },
  {
    key: "sales",
    number: 4,
    name: "Marketing and Sales",
    short: "Sales",
    product: { name: "SVLots Sales", href: "/crm" },
    via: "With SVLots Sales",
    gist: "List, leads, booking, registry",
    title: "List it, sell it, register it.",
    body: "List your property in SVLots Sales with every plot and its status. Leads from Meta forms, WhatsApp, calls, walk-ins and partners reach your sales team at once, and each one is followed to a site visit, a booking and the registration.",
    steps: [
      "Listed only once your file is complete and RERA is in place where needed",
      "Every plot shown as Available, Reserved, Booked or Sold",
      "A project link and QR to share, leads allocated, the first call made",
      "Site visits planned around the plots each buyer liked",
      "Booking amount and receipt, then the plot is marked Booked",
      "Agreement checked, deed registered, plot marked Sold",
    ],
    gate: {
      label: "Registered",
      body: "The buyer's record moves to Ownership and Care.",
    },
  },
  {
    key: "maintain",
    number: 5,
    name: "Ownership and Care",
    short: "Care",
    product: { name: "SVLots Platform" },
    via: "With SVLots Platform",
    gist: "Your file for life, every renewal on time",
    field: "Site checks on the ground, if you want them",
    title: "Your whole file, for as long as you own it.",
    body: "After registration you keep the complete document file on SVLots Platform, with a reminder before every renewal falls due. When you want to know how the land looks, field teams visit and the photos and findings land on your record.",
    steps: [
      "Every document handed over: soft copies on your record, originals against a signed acknowledgment",
      "Reminders for property tax, EC, khata, insurance and rental renewals",
      "Site checks every six months, if you want them: fence, boundary stones, cleaning, encroachment, photos",
      "Requests for certified copies and khata updates tracked on your record",
    ],
    gate: {
      label: "Resale or rent",
      body: "Back to Module 4, on the same record.",
    },
  },
];

/** What closes each module, in order: the arrows of the flow diagram. */
export const gates = ["File complete", "DPR approved", "Work done", "Registered"];

export const flow = {
  record: "SVLots Platform: one record for your property, through all five modules",
  loop: "Resale or rent",
  label:
    "Your property's life cycle in SVLots software: SVLots Record360 for documentation and planning, then field insights and data on SVLots Platform, SVLots Build for development and construction, SVLots Sales for marketing and sales, and SVLots Platform for ownership and care. Each opens when the one before it is done, all on one record. A resale or rental goes back to SVLots Sales.",
};

/* ── The /end-to-end page ─────────────────────────────────────────────── */

export const page = {
  eyebrow: "Your property, end to end",
  title: "Five modules. One record. Your whole property.",
  accentWords: [2, 3],
  intro:
    "Whether you hold land, develop a layout, sell plots or own a home, SVLots software carries your property through its whole life: its papers, the facts on the ground, its construction, its sale and its care. Everything sits on one record, so you never enter anything twice and never lose a paper.",
  primary: { label: "Book a demo", href: "/contact" },
  secondary: { label: "See the five modules", href: "#modules" },
  rule: {
    title: "Each step opens only when the one before it is done.",
    body: "A complete file, an approved DPR, finished work, a registered sale. The software holds the gate, so you never list a property with a gap in its papers or sell off a plan nobody checked.",
  },
  field: {
    eyebrow: "Insights from the field",
    title: "The facts on the ground, on your screen.",
    body: "Some answers only the land can give. When you need them, field teams go out, and the measurements, photos and findings arrive on your property's record, ready to act on.",
    items: [
      {
        module: "Field Insights and Data",
        name: "Survey data",
        body: "Your boundary, levels, contours and access, measured by Total Station or DGPS and on your record the next day.",
      },
      {
        module: "Development and Construction",
        name: "Stage reports",
        body: "Proof that each stage matches the DPR, with measurements and photos, before the next one starts.",
      },
      {
        module: "Ownership and Care",
        name: "Site reports",
        body: "Fence, boundary stones, cleaning and encroachment, every six months, so you know your land is as you left it.",
      },
    ],
  },
  modulesHeading: {
    eyebrow: "Module by module",
    title: "What you get at each step, and what it takes to move on.",
  },
  checklists: {
    eyebrow: "Built into the software",
    title: "Every module runs on a checklist.",
    intro:
      "Your property is held to a checklist in every module, item by item, on its record. These are the lists the software works through for you.",
  },
  closing: {
    title: "Run your next property on SVLots, end to end.",
    body: "Land, a layout, a plot, a building or a rental: start in the module you need today, and let one record carry it through the rest.",
    primary: { label: "Book a demo", href: "/contact" },
  },
  gateLabel: "Gate",
  note: "Example property. Drawings and figures are illustrative.",
};

/** Read by screen readers for each stage of the parcel drawing. */
export const drawingLabels: Record<ModuleKey, string> = {
  document:
    "The example parcel as its papers describe it in SVLots Record360: a dashed recorded boundary, a survey number and the documents in its file.",
  planning:
    "The parcel surveyed: its measured boundary, the strip on record but not on the ground, the road and stream that cut into it, and a planned layout of plots and internal roads.",
  development:
    "The layout under development in SVLots Build: one internal road finished, the second part laid, and every plot pegged.",
  sales:
    "The developed layout listed in SVLots Sales, each plot marked available, reserved, booked or sold.",
  maintain:
    "The sold layout with homes going up, and one owner's plot highlighted in SVLots Platform.",
};

/** The small sheet of figures beside the drawing, per stage. Examples only. */
export const stageCards = {
  document: {
    title: "SVLots Record360",
    place: "Revenue land · 9 items",
    rows: [
      { label: "Present", value: "7" },
      { label: "Missing", value: "1" },
      { label: "Unclear", value: "1" },
    ],
  },
  planning: {
    title: "SVLots Platform · DPR",
    place: "Field data and layout plan",
    rows: [
      { label: "Usable", value: "7.86 ac" },
      { label: "Boundary vs record", value: "Mismatch" },
      { label: "Internal roads", value: "2" },
    ],
  },
  development: {
    title: "SVLots Build",
    place: "Stage 3 of 12 · Road formation",
    rows: [
      { label: "Road 2 laid", value: "62%" },
      { label: "Labour today", value: "18" },
      { label: "Photos", value: "4" },
    ],
  },
  sales: {
    title: "SVLots Sales · Inventory",
    states: {
      available: "Available",
      reserved: "Reserved",
      booked: "Booked",
      sold: "Sold",
    },
  },
  maintain: {
    title: "SVLots Platform",
    place: "Plot 14 · handed over",
    rows: [
      { label: "Property tax", value: "Due in 12 days" },
      { label: "EC update", value: "Done" },
      { label: "Site check", value: "In 2 months" },
    ],
  },
} as const;

/* ── Checklists ───────────────────────────────────────────────────────── */

export type Checklist = { name: string; items: string[] };

export const checklists: Record<ModuleKey, Checklist[]> = {
  document: [
    {
      name: "Revenue land",
      items: [
        "Record of rights, current and past years",
        "Mutation register extracts",
        "Survey sketch and village map extracts",
        "Title deed and 30-year title chain",
        "Encumbrance certificate for the title period",
        "Family tree, for inherited land",
        "Grant papers, if the land was granted",
        "Granted-land restrictions checked",
        "Owner ID and address proof",
      ],
    },
    {
      name: "Converted land or layout",
      items: [
        "Everything on the revenue land list",
        "Land conversion order",
        "Approved layout plan",
        "Site release orders, as stages are released",
        "Relinquishment deed for roads, parks and civic areas",
        "RERA registration, where the project needs it",
        "Development or JV agreement, if any",
      ],
    },
    {
      name: "Plot",
      items: [
        "Sale deed and earlier deeds",
        "Encumbrance certificate",
        "Khata or property register extract",
        "Approved layout copy showing the site number",
        "Release letter covering the site",
        "Latest property tax receipt",
      ],
    },
    {
      name: "Building",
      items: [
        "Everything on the plot list",
        "Approved building plan and licence",
        "Commencement certificate",
        "Occupancy or completion certificate",
        "Electricity and water bills",
      ],
    },
    {
      name: "Rental",
      items: [
        "Owner's khata and tax receipt",
        "Rental agreement, registered when over 11 months",
        "Tenant ID and police verification",
        "Deposit receipt",
        "Latest utility bills",
      ],
    },
  ],
  planning: [
    {
      name: "Field survey",
      items: [
        "Record of rights, mutation, survey sketch and village map collected",
        "Boundary stones found and shown by the owner",
        "Total Station or DGPS boundary survey",
        "Levels and contour survey",
        "Roads, trees, power lines, water bodies and structures marked",
        "Access road width measured",
        "Encroachment checked and photographed",
        "Survey data uploaded the day after the survey",
      ],
    },
    {
      name: "The DPR",
      items: [
        "Project summary: location, survey numbers, extent, client",
        "Document status from Module 1",
        "Survey report and contour plan, boundary compared with records",
        "Layout plan with site numbers and sizes",
        "Land-use table: sites, roads, parks, civic amenities",
        "Roads: length, width, specification, quantities",
        "Storm-water drains",
        "Kerb, footpath and lawn",
        "Underground drainage and manholes",
        "Water supply network",
        "Electrical: transformer, poles, street lights, feeder pillars",
        "Estimate and bill of quantities for each item",
        "Cost and cash-flow sheet",
        "Approvals roadmap: conversion, layout approval, RERA",
        "Stage-wise work schedule for SVLots Build",
        "KML file of all plots",
        "Risks and notes",
      ],
    },
  ],
  development: [
    {
      name: "Layout stages",
      items: [
        "Site clearing and levelling",
        "Pegging of roads and sites as per the layout plan",
        "Road formation: earthwork, sub-base, base, surface",
        "Storm-water drains",
        "Underground drainage and manholes",
        "Water supply lines",
        "Electrical: poles, cables, transformer, street lights",
        "Kerb, footpath and lawn",
        "Parks and tree planting",
        "Compound wall or fencing and entrance gate",
        "Boundary stones and number boards on every site",
        "Final cleaning and as-built survey",
      ],
    },
  ],
  sales: [
    {
      name: "Listing",
      items: [
        "Document file complete (Module 1)",
        "RERA number entered, where needed",
        "Every required property field filled",
        "Photos, flyer, layout map and KML uploaded",
        "Plot list with sizes, facing and status loaded",
        "Prices entered only after approval",
      ],
    },
    {
      name: "Booking",
      items: [
        "Buyer name, phone and ID copy",
        "Booking form signed",
        "Booking amount received and receipt issued",
        "Plot status changed to Booked",
        "Payment schedule agreed and recorded",
      ],
    },
    {
      name: "Registration",
      items: [
        "Sale deed draft checked",
        "Full payment received as agreed",
        "Latest EC and khata papers ready",
        "Registration date fixed; IDs and witnesses ready",
        "Registered deed uploaded; plot status changed to Sold",
      ],
    },
  ],
  maintain: [
    {
      name: "Handover",
      items: [
        "Registered sale deed",
        "EC after registration",
        "Khata transfer acknowledgment",
        "Latest property tax receipt",
        "Approved layout or building plan with the site number",
        "Possession letter",
        "All payment receipts",
        "Site sketch with boundaries and KML location",
        "Utility connection papers, for buildings",
        "Signed handover acknowledgment",
      ],
    },
    {
      name: "Yearly care",
      items: [
        "Property tax, before the due date each year",
        "EC update, once a year",
        "Khata update after any change",
        "Building insurance renewal",
        "Site and fence check every six months",
        "Rental agreement renewal",
        "Full document check before any sale or loan",
      ],
    },
  ],
};

/* ── The home page band ───────────────────────────────────────────────── */

export const homeBand = {
  eyebrow: "One property, end to end",
  title: "From the first document to a lifetime of care.",
  intro:
    "Five SVLots modules carry your property from its papers to the facts on the ground, its construction, its sale and its care. All of it on one record in SVLots Platform.",
  link: { label: "Walk through the five modules", href: "/end-to-end" },
};
