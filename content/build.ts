/**
 * SVLots Build page copy.
 *
 * Every capability named here exists in the product (svlots-build
 * docs/PRODUCT_SPEC.md, module status in docs/IMPLEMENTATION_PLAN.md, and the
 * TECH-71 to TECH-79 work on main). Keep it that way. Not built yet, so not
 * mentioned: voice entry, BOQ and progress against it, the progress map,
 * PDF and Excel exports, the Kannada interface, offline use.
 *
 * Build runs as a paid pilot with a small group of contractors (D-140), so the
 * page asks people to talk to us rather than promising open sign-up, a trial
 * or a price. Figures in the dashboard sheet are examples and say so.
 */

import { site } from "@/lib/site";

/** Enquiry type the "Talk to us" form sends, and how the lead is titled. */
export const buildEnquiry = { slug: "svlots-build", title: "SVLots Build" } as const;

export const buildHero = {
  eyebrow: "SVLots Build",
  title: "Every site, every day, in one place.",
  accentWords: [1, 2],
  intro:
    "Construction operations for contractors and developers running more than one site. Site staff report the day from a phone. The owner sees the work, the materials and the money owed across every site.",
  primary: { label: "Talk to us about Build", href: "#talk-to-us" },
  secondary: { label: "Sign in", href: site.build.url },
  assurances: [
    "Built for layout development first",
    "Works on any phone",
    "Your sites, your roles",
  ],
};

/** The example owner dashboard drawn in the hero. Every figure is illustrative. */
export const dashboardSheet = {
  title: "Owner dashboard",
  period: "This month · All sites",
  tiles: [
    { label: "Spent", value: "₹18.4 L" },
    { label: "Money owed", value: "₹6.2 L" },
    { label: "Paid", value: "₹12.1 L" },
    { label: "Reports filed", value: "26 / 28" },
  ],
  attentionTitle: "Needs you today",
  attention: [
    { tone: "cut", text: "Green Valley: no report yesterday" },
    { tone: "gold", text: "Cement below low-stock level at Phase 2" },
    { tone: "gold", text: "3 supplier bills over 30 days" },
    { tone: "ink", text: "Petty cash owed to the site supervisor" },
  ],
  weeks: [
    { label: "W1", materials: 42, labour: 30, expenses: 8 },
    { label: "W2", materials: 55, labour: 34, expenses: 10 },
    { label: "W3", materials: 38, labour: 36, expenses: 6 },
    { label: "W4", materials: 61, labour: 40, expenses: 12 },
  ],
  legend: { materials: "Materials", labour: "Labour", expenses: "Expenses" },
  note: "Example dashboard. Sites and figures are illustrative.",
} as const;

export const problem = {
  eyebrow: "The problem",
  title: "Sites run on phone calls, photos and a notebook.",
  body: "The day's work arrives as WhatsApp photos. Cement is counted when it runs out. Supplier bills sit in a drawer, labour advances in a supervisor's diary, and the owner learns what is owed when someone asks to be paid.",
  answer:
    "SVLots Build gives every site one daily report, one stock ledger and one account of what is owed, and puts them all in front of the owner.",
};

export type BuildCapability = {
  key:
    | "report"
    | "areas"
    | "materials"
    | "bills"
    | "labour"
    | "expenses"
    | "dashboard"
    | "team";
  name: string;
  body: string;
};

export const capabilities = {
  eyebrow: "What it runs",
  title: "The whole site, not just the progress photo",
  items: [
    {
      key: "report",
      name: "Daily report",
      body: "One report per site per day, filled from a phone: work done by quantity, milestone or status, labour by category, photos, issues and tomorrow's plan. Copy yesterday's in one tap.",
    },
    {
      key: "areas",
      name: "Work areas",
      body: "Each site defines its own levels, such as phase, road and survey area for a layout, or block, floor and flat for a building, so work is reported where it happened.",
    },
    {
      key: "materials",
      name: "Material ledger",
      body: "Receipts, consumption, transfers between sites, wastage and corrections, with stock worked out from the ledger and a warning when a site runs low.",
    },
    {
      key: "bills",
      name: "Suppliers and bills",
      body: "Challans and bills with their photos, unit costs, part payments by cash, UPI, bank transfer or cheque, and the balance owed to each supplier.",
    },
    {
      key: "labour",
      name: "Labour contractors",
      body: "Gangs, daily rates by worker category with site overrides, advances, payments and a weekly wage sheet with the balance for each contractor.",
    },
    {
      key: "expenses",
      name: "Expenses and petty cash",
      body: "Site expenses with receipts, and a daily petty-cash balance for each site and each person holding cash.",
    },
    {
      key: "dashboard",
      name: "Owner dashboard",
      body: "What was spent, what is owed and by how long, what was paid, which sites missed a report and which materials are low. Every number opens the list behind it.",
    },
    {
      key: "team",
      name: "Team and access",
      body: "Invite staff with a single-use code tied to their mobile number. Roles and site access decide what each person sees, and site staff never see money unless you allow it.",
    },
  ] satisfies BuildCapability[],
};

export const shells = {
  eyebrow: "Two screens, one app",
  title: "A phone for the site. A desk for the office.",
  items: [
    {
      name: "On site",
      body: "A Today screen with the report's status, the planned work and what is missing. A Record sheet that shows only what the person is allowed to enter, and remembers their last supplier, unit and work area.",
    },
    {
      name: "In the office",
      body: "A desktop workspace with a site switcher, search across sites, suppliers, contractors, bills and people, and tables with filters, totals and a side panel for detail.",
    },
  ],
};

export const setup = {
  eyebrow: "Getting started",
  title: "Guided from the first site to the first daily report.",
  steps: [
    {
      name: "Create your first site",
      body: "Pick layout development and set its work-area levels.",
    },
    {
      name: "Paste in your areas",
      body: "Paste phases, roads and survey areas as a list.",
    },
    {
      name: "Check the starter lists",
      body: "Materials with units, activities, worker and expense categories, ready to edit.",
    },
    {
      name: "Bring in suppliers and gangs",
      body: "Paste them from Excel, with duplicates and missing units flagged before you save.",
    },
    {
      name: "Invite your site team",
      body: "Each person gets a code for their own phone.",
    },
    {
      name: "File the first report",
      body: "A checklist on the dashboard shows what is left.",
    },
  ],
};

export const connected = {
  eyebrow: "Module 3 of 5",
  title: "Development, in the property life cycle.",
  body: "The approved DPR sets the stages of the work; SVLots Build is where each day of that work is reported, stocked and paid for. When the work is done, the property moves on to sale in SVLots Sales.",
  links: [
    { label: "See all five modules", href: "/end-to-end" },
    { label: "SVLots Sales CRM", href: "/crm" },
  ],
};

export const talkToUs = {
  eyebrow: "Talk to us",
  title: "We are opening Build to contractors in small groups.",
  body: "Tell us how many sites you run and what kind of work they are. We will set Build up with you and stay close while your team starts reporting.",
  messagePlaceholder:
    "How many sites do you run, and what kind of work: layout development, houses, apartments or something else?",
};

export const buildClosing = {
  title: "See every site before the day is out.",
  primary: { label: "Talk to us about Build", href: "#talk-to-us" },
};
