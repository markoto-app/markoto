import { createBlockAlignment } from './paged/incrementalAlign'
import { createCounterRules } from './paged/incrementalCounters'
import { createRelayout } from './paged/incrementalLayout'
import { createIncrementalPager } from './paged/incrementalPager'
import { createPagePlan } from './paged/incrementalPlan'
import { createPassRecorder } from './paged/incrementalRecorder'
import { createSourceMarks } from './paged/incrementalSource'
import { createPagedState } from './paged/incrementalState'
import { createSourceUpdate } from './paged/incrementalUpdate'

/**
 * Incremental re-pagination for the live preview: after an edit only the
 * pages from the first one the edit can change are laid out again, and old
 * pages come back wherever the new layout lines up with the old one. The
 * result is the same as a full paged.js pass; whatever can't be carried
 * over exactly falls back to one. How: `paged/incrementalPager.ts`.
 *
 * Only the preview iframe uses this. Print and the server render page run
 * full passes.
 *
 * DELIVERY. Like `pagedHandlers.ts` the parts in `paged/` are
 * self-contained and shipped as source: `buildPreviewSrcdoc` inlines
 * `INCREMENTAL_PAGINATION_SCRIPT`, a function expression that takes the
 * paged.js global and returns the pager, into the iframe bootstrap; it
 * must run after the pagination handlers registered (it wraps paged.js's
 * handler classes). `tests/dom/incrementalPagination.test.ts` evaluates
 * that string.
 */

const PARTS = {
  createSourceMarks,
  createBlockAlignment,
  createPagePlan,
  createPagedState,
  createCounterRules,
  createPassRecorder,
  createRelayout,
  createSourceUpdate,
  createIncrementalPager
}

function runIncrementalPagination(paged: unknown, parts: typeof PARTS) {
  const marks = parts.createSourceMarks()
  const align = parts.createBlockAlignment()
  const plan = parts.createPagePlan(align)
  const state = parts.createPagedState(paged)
  const counters = parts.createCounterRules(paged)
  const recorder = parts.createPassRecorder(marks, state)
  const relayout = parts.createRelayout(marks, plan, state, recorder)
  const source = parts.createSourceUpdate(marks, align, state, recorder)
  return parts.createIncrementalPager({ marks, align, plan, state, counters, recorder, relayout, source })
}

/** The pager for a window's paged.js global (the same wiring as the inlined script). */
export function installIncrementalPagination(paged: unknown) {
  return runIncrementalPagination(paged, PARTS)
}

/** Function-expression source for the iframe bootstrap (see "DELIVERY" above). */
export const INCREMENTAL_PAGINATION_SCRIPT = `function installIncrementalPagination(paged) {
  return (${runIncrementalPagination.toString()})(paged, {
${Object.entries(PARTS).map(([name, fn]) => `    ${name}: ${fn.toString()}`).join(',\n')}
  })
}`
