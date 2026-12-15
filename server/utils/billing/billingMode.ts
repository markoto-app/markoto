// Server-side accessors for the deployment's billing mode. See
// `shared/config/billingMode.ts` for the matrix of deployment shapes.
//
// Reads the typed env (shared/env), which works outside a Nitro context:
// the enforcement utils that consult it (billing resolver, knowledge
// quotas, account deletion, data export) run in the repos/unit test tiers.

import { resolveBillingMode, type BillingMode } from '~~/shared/config/billingMode'
import type { PlanName } from '~~/shared/config/tiers'
import { apiError } from '../api/apiError'

export function getBillingMode(): BillingMode {
  return resolveBillingMode()
}

export function isBillingEnabled(): boolean {
  return getBillingMode().billingEnabled
}

/** Stable machine code for every "billing is switched off" refusal. */
const BILLING_DISABLED_CODE = 'billing/disabled'

/**
 * Guard for every billing-only HTTP surface (checkout, portal, Stripe
 * webhook). When billing is off the feature
 * does not exist on this deployment, so the answer is 404, not 503:
 * 503 means "temporarily unavailable, retry", which would make Stripe
 * (or any client) retry forever against a permanent configuration
 * state. The `code` lets the client tell "billing is off" apart from
 * an ordinary missing route.
 */
export function assertBillingEnabled(): void {
  if (isBillingEnabled()) return
  throw createError({
    statusCode: 404,
    statusMessage: 'Not Found',
    message: 'Billing is not enabled on this deployment.',
    data: { code: BILLING_DISABLED_CODE }
  })
}

/** AI credit top-ups can be bought: billing on and `NUXT_BILLING_TOPUPS_ENABLED` not off. */
export function topupsAvailable(): boolean {
  const mode = getBillingMode()
  return mode.billingEnabled && mode.topupsEnabled !== false
}

/**
 * Guard of the top-up checkouts (personal and workspace). With billing on
 * but top-ups switched off they do not exist on this deployment: 404
 * `billing/topups-disabled`, like `billing/disabled` for billing itself.
 */
export function assertTopupsEnabled(): void {
  if (getBillingMode().topupsEnabled === false) throw apiError('billing/topups-disabled')
}

/**
 * The plan whose limits actually apply to a user.
 *
 * - Billing off → always `free`. Nobody can buy a plan, so a stale paid
 *   row (e.g. left over from a test period) must not grant paid caps.
 *   Operators raise limits for everyone via the `TIER_FREE_*` env vars.
 * - Billing on → the stored plan, unless a paid plan has lapsed
 *   (`planValidUntil` in the past), which falls back to `free`.
 */
export function effectivePlan(
  storedPlan: PlanName,
  planValidUntil: Date | null,
  now: Date = new Date()
): PlanName {
  if (!isBillingEnabled()) return 'free'
  if (storedPlan !== 'free' && planValidUntil !== null && planValidUntil.getTime() <= now.getTime()) {
    return 'free'
  }
  return storedPlan
}

/** Recovery hint shape understood by `app/composables/platform/useErrorHandler.ts`. */
export interface LimitRecovery {
  kind: 'link'
  href: string
  labelKey: string
}

/** Where a Pro user buys extra AI Points (`BUY_AI_POINTS_ROUTE` on the client). */
const BUY_AI_POINTS_PATH = '/settings/profile#ai-points'

const isWorkspacePlan = (plan: PlanName | undefined): boolean => plan === 'team' || plan === 'business'

/**
 * The client-side recovery affordance to attach to a "limit reached"
 * error. Billing on → "Upgrade" link to /pricing. Plans coming soon →
 * a "See upcoming plans" link (the pricing page shows the waitlist).
 * Plain self-hosted → none: there is nothing to buy, so we don't point
 * anywhere.
 */
export function limitRecovery(): LimitRecovery | undefined {
  const mode = getBillingMode()
  if (mode.billingEnabled) return { kind: 'link', href: '/pricing', labelKey: 'ai.upgradeCta' }
  if (mode.plansComingSoon) return { kind: 'link', href: '/pricing', labelKey: 'billing.comingSoonCta' }
  return undefined
}

/**
 * The recovery affordance of a used-up AI Points budget. Pro is the top
 * personal plan: its way forward is buying AI Points where they are sold,
 * else none (they refill). A workspace's members ask an admin. Free (and
 * an unknown plan) get `limitRecovery()`.
 */
export function budgetExhaustedRecovery(plan?: PlanName): LimitRecovery | undefined {
  if (isBillingEnabled() && plan === 'pro') {
    return topupsAvailable() ? { kind: 'link', href: BUY_AI_POINTS_PATH, labelKey: 'ai.buyPointsCta' } : undefined
  }
  if (isBillingEnabled() && isWorkspacePlan(plan)) return undefined
  return limitRecovery()
}

/**
 * English sentence appended to server-side "limit reached" messages
 * (the raw message is the fallback when the client has no i18n key).
 * Never mentions a purchase that doesn't exist on this deployment, and
 * never tells a workspace member to upgrade a plan only an admin manages.
 */
export function limitUpgradeHint(plan?: PlanName): string {
  const mode = getBillingMode()
  if (mode.billingEnabled) {
    if (plan === 'free') return 'Upgrade your plan at /pricing to get more.'
    if (isWorkspacePlan(plan)) return 'Ask a workspace admin about the workspace\'s plan.'
    return 'See the plan options at /pricing.'
  }
  if (mode.plansComingSoon) return 'Paid plans with higher limits are coming soon.'
  return 'Contact the operator of this instance if you need a higher limit.'
}

const REFILL = 'They refill when the next period starts.'

/**
 * Plain-English "AI Points exhausted" sentence for server-side surfaces
 * (tool results, error fallbacks), worded for the plan whose points ran
 * out: Free upgrades, Pro buys AI Points (only where they are sold) or
 * waits for the refill, a workspace asks its admin. Without the plan the
 * sentence holds for everyone. Points at /pricing only when there is
 * something to buy.
 */
export function budgetExhaustedMessage(plan?: PlanName): string {
  const mode = getBillingMode()
  if (mode.billingEnabled) {
    if (plan === 'free') return 'AI Points exhausted. Upgrade your plan at /pricing to continue.'
    if (plan === 'pro') {
      return topupsAvailable()
        ? 'AI Points exhausted for this period. Buy extra AI Points in your profile settings to continue.'
        : `AI Points exhausted for this period. ${REFILL}`
    }
    if (isWorkspacePlan(plan)) return 'This workspace\'s AI Points for this period are used up. Ask a workspace admin for more.'
    return `AI Points exhausted for this period. ${REFILL} See the plan options at /pricing.`
  }
  const base = `AI Points exhausted for this period. ${REFILL}`
  return mode.plansComingSoon ? `${base} Paid plans with more AI Points are coming soon.` : base
}

/**
 * Markdown variant written into the document as the AI's breadcrumb,
 * worded per plan like `budgetExhaustedMessage`.
 */
export function budgetExhaustedBreadcrumb(plan: PlanName): string {
  const mode = getBillingMode()
  if (mode.billingEnabled) {
    if (plan === 'free') return `\n\n_AI Points exhausted for this billing period (plan: ${plan}). [Upgrade your plan](/pricing) to continue._\n`
    if (plan === 'pro' && topupsAvailable()) return `\n\n_AI Points exhausted for this billing period (plan: ${plan}). [Buy extra AI Points](${BUY_AI_POINTS_PATH}) to continue._\n`
    if (isWorkspacePlan(plan)) return `\n\n_This workspace's AI Points for this period are used up. Ask a workspace admin for more._\n`
    return `\n\n_AI Points exhausted for this billing period (plan: ${plan}). ${REFILL}_\n`
  }
  const suffix = mode.plansComingSoon ? ' Paid plans with more AI Points are [coming soon](/pricing).' : ''
  return `\n\n_AI Points exhausted for this period. ${REFILL}${suffix}_\n`
}

/** i18n key the client renders for a budget-exhausted error, per plan like `budgetExhaustedMessage`. */
export function budgetExhaustedMessageKey(plan?: PlanName): string {
  const mode = getBillingMode()
  if (mode.billingEnabled) {
    if (plan === 'free') return 'ai.budgetExhaustedDescription'
    if (plan === 'pro') return topupsAvailable() ? 'ai.budgetExhaustedProDescription' : 'ai.budgetExhaustedResetDescription'
    if (isWorkspacePlan(plan)) return 'ai.workspaceBudgetExhaustedDescription'
    return 'ai.budgetExhaustedPlansDescription'
  }
  return mode.plansComingSoon ? 'ai.budgetExhaustedComingSoonDescription' : 'ai.budgetExhaustedResetDescription'
}
