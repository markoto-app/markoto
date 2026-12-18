import { describe, expect, it } from 'vitest'
import { PREVIEW_DEBOUNCE_MAX_MS, PREVIEW_DEBOUNCE_MIN_MS, previewDebounceMs } from '../../../app/utils/preview/previewDebounce'

describe('previewDebounceMs', () => {
  it('waits the full time before the first render and after an unreadable one', () => {
    expect(previewDebounceMs(null)).toBe(PREVIEW_DEBOUNCE_MAX_MS)
    expect(previewDebounceMs(Number.NaN)).toBe(PREVIEW_DEBOUNCE_MAX_MS)
  })

  it('follows the cost of the last render between the bounds', () => {
    expect(previewDebounceMs(30)).toBe(PREVIEW_DEBOUNCE_MIN_MS)
    expect(previewDebounceMs(180.4)).toBe(180)
    expect(previewDebounceMs(3200)).toBe(PREVIEW_DEBOUNCE_MAX_MS)
  })
})
