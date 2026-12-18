// Is the page on its way out? Safari (WebKit) rejects every fetch still in
// flight when the page navigates away ("Load failed"), where Chromium just
// drops the old page's scripts: without this, each of those rejections
// toasts "Network error" on the page the user is leaving.
//
// `beforeunload` comes before WebKit cancels the requests. It also fires
// for a download link and for a navigation the user cancels, when the page
// stays: so the flag clears itself after UNLOAD_GRACE_MS.

const UNLOAD_GRACE_MS = 3000

let unloadingUntil = 0

/** Starts listening; call once on the client. */
export function trackPageUnload(target: Pick<Window, 'addEventListener'> = globalThis): void {
  const mark = () => {
    unloadingUntil = Date.now() + UNLOAD_GRACE_MS
  }
  target.addEventListener('beforeunload', mark)
  target.addEventListener('pagehide', mark)
}

/** True while a navigation away from this page is under way. */
export function isPageUnloading(now: number = Date.now()): boolean {
  return now < unloadingUntil
}
