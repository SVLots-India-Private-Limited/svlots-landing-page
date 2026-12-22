/**
 * Home page copy.
 *
 * Positioning (23 Nov 2026): SVLots is a product that does the hard work on a
 * property. Give it a survey number; it reads every document, tests every
 * combination of them against each other and against the map, and builds one
 * property graph of what is known and what is missing. The page does not walk
 * through the steps of a check and does not present people doing the work.
 * No geography is named here.
 *
 * Nothing on this page is a customer claim. Every figure shown in a drawing,
 * the graph or the sample record is an example, and the page says so where it
 * appears. Do not add customer names, counts, prices or accuracy numbers
 * until the business supplies real ones.
 */

/** The example parcel used by every drawing on the page. */
export const exampleParcel = {
  surveyNo: "Survey No. 112/3",
  recordAcres: 10.0,
  measuredAcres: 9.42,
  roadAcres: 0.86,
  waterAcres: 0.7,
  usableAcres: 7.86,
  note: "Example parcel. Figures are illustrative.",
};

export const hero = {
  title: "Know the land before the money moves.",
  /** index of the word rendered in gold */
  accentWords: [2],
  lede: "Give SVLots a survey number. It reads every document, maps every boundary and tests every combination against the others, then returns one answer you can act on.",
  primary: { label: "Book a demo", href: "/contact" },
  secondary: { label: "See what it does", href: "#engine" },
  readout: {
    record: "On record",
    measured: "Measured",
    usable: "Usable",
    unit: "ac",
  },
  drawingLabel:
    "A land parcel as SVLots resolves it: its recorded boundary, its measured boundary, a road right of way and a stream buffer, leaving the usable area.",
};

export type EngineDocument = { label: string; missing?: boolean };
export type GraphNode = {
  label: string;
  state: "known" | "conflict" | "missing";
};

/**
 * The scroll scene. The copy below says "twelve" and "sixty-six": that is the
 * length of `documents` and the number of pairs it makes, n(n-1)/2. If the
 * list changes, change the words in `beats` and in `statement` with it.
 */
export const engine = {
  /** Read by screen readers; the captions below are the visible headings. */
  heading: "What SVLots does with a survey number",
  documents: [
    { label: "Record of rights" },
    { label: "Mutation register" },
    { label: "Encumbrance certificate" },
    { label: "Sale deed" },
    { label: "Parent deed" },
    { label: "Survey sketch" },
    { label: "Village map", missing: true },
    { label: "Land-use map" },
    { label: "Conversion order" },
    { label: "Tax receipts" },
    { label: "Court records" },
    { label: "Road alignment" },
  ] satisfies EngineDocument[],
  graph: {
    centre: "Property",
    /**
     * Ten nodes placed clockwise from the top. The conflicts sit at the top
     * and bottom and the gap at the lower left, where their labels have room
     * on a phone.
     */
    nodes: [
      { label: "Extent", state: "conflict" },
      { label: "Owner", state: "known" },
      { label: "Road", state: "known" },
      { label: "Water", state: "known" },
      { label: "Land use", state: "known" },
      { label: "Encumbrance", state: "conflict" },
      { label: "Approvals", state: "missing" },
      { label: "Tax", state: "known" },
      { label: "Access", state: "known" },
      { label: "Boundary", state: "known" },
    ] satisfies GraphNode[],
    legend: { known: "Known", conflict: "In conflict", missing: "Missing" },
  },
  beats: {
    start: {
      title: "It starts with one survey number.",
      body: "No forms to fill and no file to assemble. SVLots finds the property and goes to work.",
    },
    documents: {
      title: "Every document, read.",
      body: "Records, registers, deeds, sketches and maps. SVLots takes in whatever exists for the property and reads all of it.",
      unit: "documents",
    },
    combinations: {
      title: "Every combination, tested.",
      body: "Each document is checked against every other, field by field. Twelve documents make sixty-six pairs, and the software works through every one.",
      unit: "combinations",
    },
    graph: {
      title: "One property graph.",
      body: "What the documents agree on becomes the graph of the property. What they contradict, and what is missing, stays visible on it.",
    },
    answer: {
      title: "One answer.",
      body: "Usable area, open conflicts and missing records, ready before you commit.",
      figures: [
        { value: "7.86 ac", label: "Usable" },
        { value: "2", label: "Conflicts" },
        { value: "1", label: "Missing record" },
      ],
    },
  },
  drawingLabel:
    "An animation: one survey number becomes twelve documents, every pair of documents is compared, and the result is a graph of the property showing what is known, what conflicts and what is missing.",
  note: "Example property. Documents and figures are illustrative.",
};

export type RecordRow = {
  question: string;
  answer: string;
  from: string;
  state: "resolved" | "conflict" | "missing";
};

export const record = {
  title: "One property. One record.",
  intro:
    "Everything SVLots worked out about the property, and everything it could not. A solid line is resolved. A dashed line needs your attention.",
  columns: {
    question: "Question",
    answer: "Answer",
    from: "Drawn from",
    state: "Status",
  },
  states: { resolved: "Resolved", conflict: "Conflict", missing: "Missing" },
  rows: [
    {
      question: "How much land is there?",
      answer: "9.42 ac measured, 10.00 ac on record",
      from: "4 documents and the boundary",
      state: "conflict",
    },
    {
      question: "How much can be used?",
      answer: "7.86 ac",
      from: "Boundary, road and water layers",
      state: "resolved",
    },
    {
      question: "Who owns it?",
      answer: "Matches the seller",
      from: "3 documents",
      state: "resolved",
    },
    {
      question: "Is anything charged on it?",
      answer: "One open charge",
      from: "1 document",
      state: "conflict",
    },
    {
      question: "Does a road take any of it?",
      answer: "0.86 ac affected",
      from: "Road alignment and boundary",
      state: "resolved",
    },
    {
      question: "Does water take any of it?",
      answer: "0.70 ac affected",
      from: "Water layer and boundary",
      state: "resolved",
    },
    {
      question: "Is it approved for development?",
      answer: "No record found",
      from: "No document",
      state: "missing",
    },
  ] satisfies RecordRow[],
  note: "Example record. Values are illustrative.",
};

export const statement = {
  title: "Twelve documents. Sixty-six ways to disagree. One answer.",
  body: "The hard part of land is not any single paper. It is that every paper has to agree with every other, and with the ground. SVLots does that work in the background, on every property, every time.",
};

export type Audience = {
  key: "developers" | "landowners" | "lenders";
  name: string;
  moment: string;
  body: string;
  gets: string[];
  link?: { label: string; href: string };
};

export const audiences = {
  title: "For the people who put money against land",
  items: [
    {
      key: "developers",
      name: "Developers",
      moment: "Before the advance",
      body: "An owner wants a decision in days. Know how much of the land you can actually use, what the papers disagree on and what is missing from the file.",
      gets: [
        "Usable area before you negotiate",
        "Every conflict with its evidence",
        "Every gap in the file, named",
      ],
    },
    {
      key: "landowners",
      name: "Landowners",
      moment: "Before the buyer looks",
      body: "See what a buyer's checks will find before they run them. Close the gaps you can, and offer land with a complete record.",
      gets: [
        "A sale-ready record of the property",
        "Conflicts found before a buyer finds them",
        "Missing papers listed, so you can get them",
      ],
    },
    {
      key: "lenders",
      name: "Lenders",
      moment: "Before disbursal, and after",
      body: "Run every property through the same checks before you lend. Keep it under watch for as long as the loan runs.",
      gets: [
        "The same check on every loan",
        "A record your credit team can reuse",
        "An alert when anything changes",
      ],
      link: { label: "See land watch", href: "#lenders" },
    },
  ] satisfies Audience[],
};

export const watch = {
  title: "Land watch keeps every record current.",
  body: "A property does not stand still after the first answer. SVLots keeps checking each one for a new encumbrance, a changed record, a court case, a road or canal alignment, or a boundary that has moved.",
  lender: "For a lender, that is the whole loan book under watch.",
  alerts: [
    "New encumbrance registered",
    "Record of rights changed",
    "Road alignment notified",
    "Boundary moved on the ground",
  ],
  drawingLabel:
    "A portfolio of land parcels being scanned; four are flagged because something about them has changed.",
  note: "Example portfolio.",
};

export type PlatformItem = {
  key: "documents" | "combinations" | "graph" | "map" | "watch";
  name: string;
  body: string;
};

export const platform = {
  title: "What it does on its own",
  items: [
    {
      key: "documents",
      name: "Document engine",
      body: "Reads scanned and digital property documents and turns each one into structured fields it can compare.",
    },
    {
      key: "combinations",
      name: "Combination checks",
      body: "Compares every document with every other, and with the map, and lists each disagreement with the lines that show it.",
    },
    {
      key: "graph",
      name: "Property graph",
      body: "Holds everything known about a property, every conflict and every gap, as one connected record.",
    },
    {
      key: "map",
      name: "Map intelligence",
      body: "Lays the boundary over roads, water, zones and planned alignments to work out what can actually be used.",
    },
    {
      key: "watch",
      name: "Land watch",
      body: "Keeps checking after the first answer and tells you when something about the property changes.",
    },
  ] satisfies PlatformItem[],
};

export const closing = {
  title: "Give it a survey number.",
  body: "Tell us where the land is. SVLots does the reading, the mapping and the checking, and shows you what it finds.",
  primary: { label: "Book a demo", href: "/contact" },
  experience:
    "Built with more than three decades of surveying and property development knowledge inside.",
  cells: { call: "Call", whatsapp: "WhatsApp", email: "Email" },
};
