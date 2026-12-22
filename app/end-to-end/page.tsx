import type { Metadata } from "next";
import {
  ChecklistSection,
  FieldTeams,
  GateRule,
  LifecycleClosing,
  LifecycleHero,
  ModuleChapters,
} from "@/components/lifecycle/sections";
import { ScrollProgress } from "@/components/motion/scroll-progress";

const description =
  "SVLots software for your property's whole life, on one record: SVLots Record360 for documentation and planning, field insights and data on SVLots Platform, SVLots Build for development and construction, SVLots Sales for marketing and sales, and SVLots Platform for ownership and care.";

export const metadata: Metadata = {
  title: "End to end: the property life cycle",
  description,
  alternates: { canonical: "/end-to-end" },
  openGraph: { description },
};

/**
 * The property life cycle, from the 16 Dec 2026 five-module plan: the whole
 * flow at a glance, the gate rule, each module told on the example parcel,
 * insights from the field, the checklists, and the close. Copy lives in
 * content/lifecycle.ts.
 */
export default function EndToEndPage() {
  return (
    <>
      <ScrollProgress />
      <LifecycleHero />
      <GateRule />
      <ModuleChapters />
      <FieldTeams />
      <ChecklistSection />
      <LifecycleClosing />
    </>
  );
}
