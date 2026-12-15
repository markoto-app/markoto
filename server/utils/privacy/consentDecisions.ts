// Purposes markoto records today. Only `essential` remains: no analytics
// or session-replay script is loaded anywhere, so there is nothing to ask
// consent for (CONSENT_VERSION 2, see shared/legal/versions.ts) and the
// cookie banner was removed. `consent_log` keeps the rows written under
// version 1 (incl. the retired `analytics` / `session_replay` purposes)
// for the Art.7(1) record; nothing writes new rows today.
// Adding a consent-based purpose again = add it here AND to
// OPTIONAL_CONSENT_PURPOSES, bump CONSENT_VERSION, bring back a banner and
// an endpoint that records decisions in `consent_log`.
export const CONSENT_PURPOSES = ['essential'] as const
export type ConsentPurpose = (typeof CONSENT_PURPOSES)[number]

/** Purposes a visitor must actively decide on. Empty: nothing to prompt for. */
export const OPTIONAL_CONSENT_PURPOSES: readonly ConsentPurpose[] = []
