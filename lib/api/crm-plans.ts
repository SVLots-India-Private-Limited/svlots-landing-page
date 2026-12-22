import "server-only";

import { cache } from "react";
import { z } from "zod";
import { site } from "@/lib/site";

/**
 * Server-only client for SVLots Sales CRM's public price list, GET /api/v1/plans.
 *
 * Prices are never typed into this site: they come from the CRM, and the page
 * regenerates at most once an hour. If the CRM is unreachable, slow, answers
 * anything but 200, or returns a shape we don't recognise, this returns null
 * and /crm falls back to a pricing section with no prices. A marketing page
 * must never fail to build or render because the CRM is down.
 *
 * CRM_API_URL overrides the CRM origin (for a local CRM or a fixture server).
 */

const CRM_BASE = (process.env.CRM_API_URL?.trim() || site.crm.url).replace(/\/+$/, "");

/** Seconds between refetches. The page sets the same `revalidate`. */
export const CRM_PLANS_REVALIDATE = 3600;

const TIMEOUT_MS = 5000;

/** Used whenever the CRM has not told us the trial length. */
export const DEFAULT_TRIAL_DAYS = 14;

const paise = z.number().int().nonnegative();

const planPriceSchema = z.object({
  amountPaise: paise,
  taxPaise: paise,
  totalPaise: paise,
});

/**
 * `{enabled}`, `{level}` or `{limit}`. Parsed leniently so that a new kind of
 * entitlement in the CRM cannot hide every price on the site.
 */
const entitlementSchema = z.object({
  enabled: z.boolean().optional(),
  level: z.string().optional(),
  limit: z.number().nullable().optional(),
});

const planSchema = z
  .object({
    code: z.string().min(1),
    name: z.string().min(1),
    description: z.string(),
    isCustom: z.boolean(),
    includedUsers: z.number().int().positive().nullable(),
    additionalSeatPrice: planPriceSchema.nullable(),
    monthly: planPriceSchema.nullable(),
    annual: planPriceSchema.nullable(),
    entitlements: z.record(z.string(), entitlementSchema),
  })
  // A listed price plan must carry both prices; only a custom plan may omit them.
  .refine((plan) => plan.isCustom || (plan.monthly !== null && plan.annual !== null), {
    message: "A non-custom plan must have monthly and annual prices",
  });

const plansResponseSchema = z.object({
  currency: z.literal("INR"),
  taxRateBps: z.number().int().nonnegative(),
  trialDays: z.number().int().positive(),
  plans: z.array(planSchema).min(1),
});

export type PlanPrice = z.infer<typeof planPriceSchema>;
export type PublicPlan = z.infer<typeof planSchema>;
export type PlansResponse = z.infer<typeof plansResponseSchema>;

/**
 * The CRM's plans, cheapest first, or null when they are unavailable.
 *
 * Wrapped in React's cache() so metadata, the page and its JSON-LD share one
 * request per render (the timeout signal opts fetch out of Next's own
 * memoisation). Only a 200 enters Next's data cache, so a fallback page is
 * retried on the next regeneration.
 */
export const getCrmPlans = cache(async (): Promise<PlansResponse | null> => {
  const url = `${CRM_BASE}/api/v1/plans`;
  try {
    const response = await fetch(url, {
      headers: { accept: "application/json" },
      next: { revalidate: CRM_PLANS_REVALIDATE },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      console.warn(`CRM plans unavailable: HTTP ${response.status} from ${url}`);
      return null;
    }

    const parsed = plansResponseSchema.safeParse(await response.json());
    if (!parsed.success) {
      console.error("CRM plans returned an unexpected shape", parsed.error.issues);
      return null;
    }

    return parsed.data;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    console.warn(`CRM plans request failed for ${url}: ${reason}`);
    return null;
  }
});

/** Trial length to advertise: the CRM's when known, otherwise the default. */
export async function getTrialDays(): Promise<number> {
  return (await getCrmPlans())?.trialDays ?? DEFAULT_TRIAL_DAYS;
}
