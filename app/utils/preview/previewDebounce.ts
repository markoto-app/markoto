/**
 * How long the live preview waits after the last edit before it renders.
 * The wait follows what the last render cost: incremental passes after
 * small edits take tens of milliseconds, so the preview follows typing
 * closely; a document that needed a long (full) pass waits as long as
 * before, so a pause between two words doesn't start seconds of layout
 * that the next keystroke makes stale. Never shorter than `MIN`: passes
 * share the main thread with the editor in most browsers.
 */
export const PREVIEW_DEBOUNCE_MIN_MS = 120
export const PREVIEW_DEBOUNCE_MAX_MS = 250

/** The debounce for the next render, given how long the last one took (null before the first). */
export function previewDebounceMs(lastPassMs: number | null): number {
  if (lastPassMs === null || !Number.isFinite(lastPassMs)) return PREVIEW_DEBOUNCE_MAX_MS
  return Math.round(Math.min(PREVIEW_DEBOUNCE_MAX_MS, Math.max(PREVIEW_DEBOUNCE_MIN_MS, lastPassMs)))
}
