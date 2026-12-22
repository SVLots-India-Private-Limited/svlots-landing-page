import type { Metadata } from "next";
import { Automations } from "@/components/crm/automations";
import { ChaosScene } from "@/components/crm/chaos-scene";
import { Channels } from "@/components/crm/channels";
import {
  CrmClosing,
  Faq,
  Pricing,
  Steps,
  TalkToUs,
  Trust,
} from "@/components/crm/closing-sections";
import { CrmHero } from "@/components/crm/crm-hero";
import { Developers } from "@/components/crm/developers";
import { InventoryShowcase } from "@/components/crm/inventory-showcase";
import { Journey } from "@/components/crm/journey";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { SoftwareApplicationJsonLd } from "@/components/seo/json-ld";
import { trialOffer } from "@/content/crm";
import { DEFAULT_TRIAL_DAYS, getCrmPlans } from "@/lib/api/crm-plans";
import { monthlyPriceRange } from "@/lib/crm-pricing";
import { site } from "@/lib/site";

/**
 * Regenerate at most hourly, matching the plans fetch. Route segment config
 * must be a literal, so this mirrors CRM_PLANS_REVALIDATE in lib/api/crm-plans.ts.
 */
export const revalidate = 3600;

const describe = (trialDays: number) =>
  `${site.crm.name} is the CRM for Indian real-estate consultants: leads from ads and portals, WhatsApp, SMS and calls, site visits, inventory and bookings in one workspace. ${trialOffer(trialDays)}, no card required.`;

export async function generateMetadata(): Promise<Metadata> {
  const plans = await getCrmPlans();
  const description = describe(plans?.trialDays ?? DEFAULT_TRIAL_DAYS);
  return {
    title: `${site.crm.name} — CRM for real-estate consultants`,
    description,
    alternates: { canonical: "/crm" },
    openGraph: { description },
    keywords: [
      "real estate CRM India",
      "CRM for real estate consultants",
      "channel partner CRM",
      "WhatsApp CRM real estate",
      site.crm.name,
    ],
  };
}

/**
 * The SVLots Sales CRM story, in four acts: the chaos of scattered enquiries, one
 * buyer's journey through the product, the workspace around it, and how to
 * start. Copy lives in content/crm.ts; plans and prices come from the CRM
 * (lib/api/crm-plans.ts), and the page still renders, without prices, when
 * they can't be fetched.
 */
export default async function CrmPage() {
  const plans = await getCrmPlans();
  const trialDays = plans?.trialDays ?? DEFAULT_TRIAL_DAYS;

  return (
    <>
      <ScrollProgress />
      <SoftwareApplicationJsonLd
        description={describe(trialDays)}
        offers={plans ? monthlyPriceRange(plans) : null}
      />
      <CrmHero trialDays={trialDays} />
      <ChaosScene />
      <Journey />
      <Channels />
      <InventoryShowcase />
      <Automations />
      <Developers />
      <Trust />
      <Steps />
      <Pricing plans={plans} trialDays={trialDays} />
      <Faq trialDays={trialDays} />
      <TalkToUs trialDays={trialDays} />
      <CrmClosing trialDays={trialDays} />
    </>
  );
}
