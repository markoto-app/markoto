import { eq, sql } from 'drizzle-orm'
import { users } from '../db/schema'
import { useDatabase } from '../db/client'
import type { AdminActor, SystemActor, UserScope } from './proofs'

// Users repository: the account row, lookups and the session epoch. Sign-in
// (OAuth upsert) is `userSignIn.ts`, policy acceptance `userPolicies.ts`,
// the deletion request `userDeletionRequests.ts`, Stripe / plan columns
// `userBilling.ts`.

export interface UserRow {
  id: number
  githubId: string | null
  googleId: string | null
  oidcIssuer: string | null
  oidcSubject: string | null
  login: string | null
  name: string
  email: string | null
  stripeCustomerId: string | null
  isAdmin: boolean
  createdAt: Date
  /** Onboarding / policy acceptance, read by the server-side onboarding gate. */
  ageConfirmedAt: Date | null
  privacyVersionAccepted: number | null
  tosVersionAccepted: number | null
  /** Preferred locale (NULL = never chosen). */
  locale: string | null
  /** Session revocation counter, see `server/utils/auth/sessionPolicy.ts`. */
  sessionEpoch: number
  /** Last UTC day with a signed-in request (`YYYY-MM-DD`), NULL = not seen yet. */
  lastActiveOn: string | null
}

/** The account row (email, locale, Stripe customer, admin flag) of the proof's user. */
export async function findUserById(user: UserScope): Promise<UserRow | null> {
  return readUserRow(user.userId)
}

/**
 * The account row behind a session cookie, read while the session is being
 * validated (and by the admin check that follows it): it decides who the
 * caller is, so no proof for them exists yet. Nothing else uses it.
 */
export async function findSessionUser(sessionUserId: number): Promise<UserRow | null> {
  return readUserRow(sessionUserId)
}

async function readUserRow(id: number): Promise<UserRow | null> {
  const db = useDatabase()
  const row = (await db.select().from(users).where(eq(users.id, id)).limit(1))[0]
  return row ?? null
}

/**
 * Record `day` as the session user's last active day. Called while the
 * session is validated, only when the row holds an older day, so a user
 * costs at most one write per day; the WHERE never moves the day back.
 */
export async function markSessionUserActive(sessionUserId: number, day: string): Promise<void> {
  await useDatabase().update(users)
    .set({ lastActiveOn: day })
    .where(sql`${users.id} = ${sessionUserId} AND (${users.lastActiveOn} IS NULL OR ${users.lastActiveOn} < ${day}::date)`)
}

/**
 * Store the language the user picked in the UI, which is what emails sent
 * outside a request (invites, billing, exports) are written in. Called only
 * when the pick differs from the stored value, so it costs a write per change.
 */
export async function setSessionUserLocale(sessionUserId: number, locale: string): Promise<void> {
  await useDatabase().update(users)
    .set({ locale })
    .where(eq(users.id, sessionUserId))
}

/** The user's current session epoch (0 for a missing user). */
export async function getSessionEpoch(userId: number): Promise<number> {
  const db = useDatabase()
  const row = (await db
    .select({ sessionEpoch: users.sessionEpoch })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1))[0]
  return row?.sessionEpoch ?? 0
}

/**
 * Increment the session epoch, invalidating every session cookie sealed
 * before this call. Returns the new epoch (null when the user is gone).
 */
export async function bumpSessionEpoch(self: UserScope): Promise<number | null> {
  const userId = self.userId
  const db = useDatabase()
  const row = (await db
    .update(users)
    .set({ sessionEpoch: sql`${users.sessionEpoch} + 1` })
    .where(eq(users.id, userId))
    .returning({ sessionEpoch: users.sessionEpoch }))[0]
  return row?.sessionEpoch ?? null
}

/** The user's current display name (what their AI session and their MCP client show as them). */
export async function findUserName(user: UserScope): Promise<string | null> {
  const db = useDatabase()
  const row = (await db
    .select({ name: users.name })
    .from(users)
    .where(eq(users.id, user.userId))
    .limit(1))[0]
  return row?.name ?? null
}

/**
 * Set the `is_admin` flag. Mutation only: the caller writes the audit-log entry.
 * Returns the previous value so the caller can skip auditing no-op flips.
 */
export async function setAdminFlag(_by: AdminActor | SystemActor, userId: number, value: boolean): Promise<{ previous: boolean } | null> {
  const db = useDatabase()
  const before = (await db
    .select({ isAdmin: users.isAdmin })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1))[0]
  if (!before) return null
  if (before.isAdmin === value) return { previous: before.isAdmin }
  await db.update(users)
    .set({ isAdmin: value })
    .where(eq(users.id, userId))
  return { previous: before.isAdmin }
}

/** What creating a workspace checks about the creator: their plan and DPA acceptance. */
export async function getWorkspaceCreationFacts(self: UserScope): Promise<{ plan: 'free' | 'pro', planValidUntil: Date | null, dpaVersionAccepted: number | null } | null> {
  return (await useDatabase().select({
    plan: users.plan,
    planValidUntil: users.planValidUntil,
    dpaVersionAccepted: users.dpaVersionAccepted
  }).from(users).where(eq(users.id, self.userId)).limit(1))[0] ?? null
}

/** Whether the AI suggests (instead of editing) by default for this user. */
export async function setAiSuggestEdits(self: UserScope, on: boolean): Promise<void> {
  await useDatabase().update(users).set({ aiSuggestEdits: on }).where(eq(users.id, self.userId))
}

export async function getAiSuggestEdits(user: UserScope): Promise<boolean> {
  return (await useDatabase().select({ on: users.aiSuggestEdits }).from(users).where(eq(users.id, user.userId)).limit(1))[0]?.on ?? false
}

/** The user's platform chat model pick (`fast` / `strong`). */
export async function setAiModelTier(self: UserScope, tier: 'fast' | 'strong'): Promise<void> {
  await useDatabase().update(users).set({ aiModelTier: tier }).where(eq(users.id, self.userId))
}

/** The stored pick, read when resolving the providers for that user's own AI calls. */
export async function getAiModelTier(user: UserScope): Promise<'fast' | 'strong' | null> {
  return (await useDatabase().select({ tier: users.aiModelTier }).from(users).where(eq(users.id, user.userId)).limit(1))[0]?.tier ?? null
}

/** The user's personal explorer change counter (bumped by a trigger on every change to their personal folders / documents). */
export async function getUserExplorerVersion(self: UserScope): Promise<number> {
  const row = (await useDatabase().select({ v: users.explorerVersion }).from(users).where(eq(users.id, self.userId)).limit(1))[0]
  return Number(row?.v ?? 0)
}
