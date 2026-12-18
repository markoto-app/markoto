/**
 * How long the live preview waits after the last edit before it renders:
 * a quarter of what the last render cost, between `MIN` and `MAX`. Incremental
 * passes after small edits take tens of milliseconds, so the preview
 * follows typing within a frame or two; a document that needed a long
 * (full) pass waits as long as before, so a pause between two words
 * doesn't start seconds of layout that the next keystroke makes stale.
 */
export const PREVIEW_DEBOUNCE_MIN_MS = 30
export const PREVIEW_DEBOUNCE_MAX_MS = 250

/** The debounce for the next render, given how long the last one took (null before the first). */
export function previewDebounceMs(lastPassMs: number | null): number {
  if (lastPassMs === null || !Number.isFinite(lastPassMs)) return PREVIEW_DEBOUNCE_MAX_MS
  return Math.round(Math.min(PREVIEW_DEBOUNCE_MAX_MS, Math.max(PREVIEW_DEBOUNCE_MIN_MS, lastPassMs / 4)))
}
