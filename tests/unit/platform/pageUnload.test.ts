// Network errors while the page navigates away (Safari cancels in-flight
// requests) are not toasted; the flag clears if the page stays.
import { describe, expect, it } from 'vitest'
import { isPageUnloading, trackPageUnload } from '../../../app/utils/platform/pageUnload'

function fakeWindow() {
  const listeners = new Map<string, () => void>()
  return {
    target: { addEventListener: (type: string, fn: () => void) => listeners.set(type, fn) } as unknown as Pick<Window, 'addEventListener'>,
    fire: (type: string) => listeners.get(type)?.()
  }
}

describe('page unload tracking', () => {
  it('is false until the page starts to unload', () => {
    trackPageUnload(fakeWindow().target)
    expect(isPageUnloading(Date.now() + 10_000)).toBe(false)
  })

  it('turns on with beforeunload or pagehide and clears itself when the page stays', () => {
    for (const event of ['beforeunload', 'pagehide']) {
      const w = fakeWindow()
      trackPageUnload(w.target)
      w.fire(event)
      expect(isPageUnloading()).toBe(true)
      expect(isPageUnloading(Date.now() + 5000)).toBe(false)
    }
  })
})
