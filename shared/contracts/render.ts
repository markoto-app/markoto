// The app ↔ renderer wire contract: the body of POST /render, its answer,
// and the manifest the renderer writes next to a stored render.
//
// Types only; the renderer imports them too. The app parses what it receives with the schemas in `renderSchemas.ts`.

/** What a stored render holds: the PDF, per-page PNGs, or both. */
export type RenderFormat = 'pdf' | 'png' | 'both'

/** Body of POST /render. */
export interface RenderRequest {
  docId: string
  /** The `yjs_updates` row the render reflects (its cache key). */
  snapshotId: number
  /** 'html': the web snapshot for a published page, returned, not stored. */
  format: RenderFormat | 'html'
  /** Brand-kit fingerprint (16 hex chars), appended to the output folder. */
  variant?: string
}

/** The web snapshot a published page is made of (format 'html'). */
export interface WebSnapshot {
  html: string
  css: string
  fontsImport: string
  hljsTheme: string
  hljsUrl: string | null
  language: string
}

/**
 * A render the renderer refuses for a reason the user can act on (answered
 * with 422), as opposed to a failure (5xx). The app turns each reason into a
 * registered error code, so the user reads why, never a generic failure.
 */
export type RenderRejection
  = | { reason: 'too-many-pages', pages: number, max: number }
    // The published web snapshot would exceed its size cap.
    | { reason: 'web-too-large' }

/** Body of a non-200 answer of POST /render. */
export interface RenderErrorBody {
  error?: string
  rejection?: RenderRejection
}

/** Answer of POST /render (200). */
export interface RenderResponse {
  pageCount: number
  pdfKey?: string
  pageKeys: string[]
  /** format 'html' only: the print page's web snapshot. */
  web?: WebSnapshot
}

/**
 * `renders/{docId}/{folder}/manifest.json`, written LAST by the renderer as
 * the readiness sentinel of a stored render.
 */
export interface RenderManifest {
  snapshotId: number
  pageCount: number
  format: RenderFormat
  /** ISO 8601. */
  renderedAt: string
  pdfKey: string | null
  pageKeys: string[]
}
