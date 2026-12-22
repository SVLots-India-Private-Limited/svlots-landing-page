import { aiQualificationsLabel, planFeatures } from "@/content/crm";
import type { PlanPrice, PlansResponse, PublicPlan } from "@/lib/api/crm-plans";

/**
 * Turns the CRM's price list into what a plan card shows. Every figure comes
 * from the API: amounts and GST are taken as given (the CRM rounds tax), and
 * the annual saving is worked out from the same response, never typed in.
 */

const AI_LIMIT_KEY = "limit.ai_lead_qualifications_monthly";

const inr = {
  whole: new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }),
  paise: new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
};

/** ₹ with Indian digit grouping; no decimals when the amount is whole rupees. */
export function formatInr(paise: number): string {
  return (paise % 100 === 0 ? inr.whole : inr.paise).format(paise / 100);
}

export type PeriodPrice = {
  /** Before GST. */
  price: string;
  gst: string;
  /** Annual only: the saving against twelve monthly payments, if any. */
  saving: { amount: string; percent: number } | null;
};

export type PlanCard = {
  code: string;
  name: string;
  description: string;
  isCustom: boolean;
  monthly: PeriodPrice | null;
  annual: PeriodPrice | null;
  users: string | null;
  extraSeat: string | null;
  /** "Includes" for the first plan, "Everything in X[, plus]" after it. */
  featuresIntro: string;
  /** What this plan adds over the one before it. */
  features: string[];
};

export type PricingView = {
  cards: PlanCard[];
  /**
   * The annual discount for the toggle: one figure when every list-priced plan
   * rounds to the same percentage, otherwise the largest ("up to"). Null when
   * no plan is cheaper annually.
   */
  annualDiscount: { percent: number; upTo: boolean } | null;
  gstPercent: string;
};

function featureLabels(plan: PublicPlan): string[] {
  const enabled = (key: string) => plan.entitlements[key]?.enabled === true;
  const labels = planFeatures
    .filter((feature) => feature.keys.some(enabled))
    .map((feature) => feature.label);

  // `null` is unlimited; 0 or a missing key means the plan has none.
  const aiLimit = plan.entitlements[AI_LIMIT_KEY]?.limit;
  if (aiLimit === null || (aiLimit !== undefined && aiLimit > 0)) {
    labels.push(aiQualificationsLabel(aiLimit));
  }
  return labels;
}

/** Twelve monthly payments minus one annual payment, before GST. */
function annualSavingPaise(plan: PublicPlan): number {
  if (!plan.monthly || !plan.annual) return 0;
  return plan.monthly.amountPaise * 12 - plan.annual.amountPaise;
}

/** Annual discount against twelve monthly payments, in whole percent, before GST. */
function annualDiscountPercent(plan: PublicPlan): number {
  if (!plan.monthly || !plan.annual || plan.monthly.amountPaise === 0) return 0;
  return Math.round(
    100 * (1 - plan.annual.amountPaise / (plan.monthly.amountPaise * 12)),
  );
}

function periodPrice(price: PlanPrice | null, plan?: PublicPlan): PeriodPrice | null {
  if (!price) return null;
  const savingPaise = plan ? annualSavingPaise(plan) : 0;
  return {
    price: formatInr(price.amountPaise),
    gst: formatInr(price.taxPaise),
    saving:
      plan && savingPaise > 0
        ? { amount: formatInr(savingPaise), percent: annualDiscountPercent(plan) }
        : null,
  };
}

function usersLine(count: number | null): string | null {
  if (count === null) return null;
  return count === 1 ? "1 user included" : `${count} users included`;
}

/** The toggle's discount across list-priced plans; custom plans are left out. */
function annualDiscount(plans: PublicPlan[]): PricingView["annualDiscount"] {
  const percents = plans
    .filter((plan) => !plan.isCustom && plan.monthly && plan.annual)
    .map(annualDiscountPercent);
  if (percents.length === 0) return null;

  const max = Math.max(...percents);
  if (max <= 0) return null;
  return { percent: max, upTo: percents.some((percent) => percent !== max) };
}

export function buildPricingView(data: PlansResponse): PricingView {
  const cards = data.plans.map((plan, index): PlanCard => {
    const labels = featureLabels(plan);
    const before = index > 0 ? data.plans[index - 1] : null;
    const previousLabels = before ? featureLabels(before) : [];
    const added = labels.filter((label) => !previousLabels.includes(label));
    const featuresIntro = !before
      ? "Includes"
      : added.length > 0
        ? `Everything in ${before.name}, plus`
        : `Everything in ${before.name}`;

    return {
      code: plan.code,
      name: plan.name,
      description: plan.description,
      isCustom: plan.isCustom,
      monthly: plan.isCustom ? null : periodPrice(plan.monthly),
      annual: plan.isCustom ? null : periodPrice(plan.annual, plan),
      users: usersLine(plan.includedUsers),
      extraSeat: plan.additionalSeatPrice
        ? `Extra users ${formatInr(plan.additionalSeatPrice.amountPaise)} each / month + GST`
        : null,
      featuresIntro,
      features: added,
    };
  });

  return {
    cards,
    annualDiscount: annualDiscount(data.plans),
    gstPercent: (data.taxRateBps / 100).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    }),
  };
}

/** Monthly price range of the listed plans, in rupees before GST, for JSON-LD. */
export function monthlyPriceRange(
  data: PlansResponse,
): { lowPrice: number; highPrice: number; offerCount: number } | null {
  const amounts = data.plans
    .filter((plan) => !plan.isCustom && plan.monthly)
    .map((plan) => (plan.monthly?.amountPaise ?? 0) / 100);
  if (amounts.length === 0) return null;
  return {
    lowPrice: Math.min(...amounts),
    highPrice: Math.max(...amounts),
    offerCount: amounts.length,
  };
}
