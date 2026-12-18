// Parsers for what the app receives from the renderer (types in `render.ts`,
// which the renderer imports). The renderer is our own
// container, but its answer crosses a process boundary: a version skew
// during a deploy must surface as a clear error, not as a crash on a field
// that isn't there.
import { z } from 'zod'
import type { RenderErrorBody, RenderManifest, RenderRejection, RenderResponse, WebSnapshot } from './render'

const webSnapshotSchema = z.object({
  html: z.string(),
  css: z.string(),
  fontsImport: z.string(),
  hljsTheme: z.string(),
  hljsUrl: z.string().nullable(),
  language: z.string()
}) satisfies z.ZodType<WebSnapshot>

export const renderResponseSchema = z.object({
  pageCount: z.number().int().nonnegative(),
  pdfKey: z.string().optional(),
  pageKeys: z.array(z.string()),
  web: webSnapshotSchema.optional()
}) satisfies z.ZodType<RenderResponse>

export const renderManifestSchema = z.object({
  snapshotId: z.number(),
  pageCount: z.number().int().nonnegative(),
  format: z.enum(['pdf', 'png', 'both']),
  renderedAt: z.string(),
  pdfKey: z.string().nullable(),
  pageKeys: z.array(z.string())
}) satisfies z.ZodType<RenderManifest>

const renderRejectionSchema = z.discriminatedUnion('reason', [
  z.object({ reason: z.literal('too-many-pages'), pages: z.number().int().positive(), max: z.number().int().positive() }),
  z.object({ reason: z.literal('web-too-large') })
]) satisfies z.ZodType<RenderRejection>

/** The body of a failed or refused render. */
export const renderErrorSchema = z.object({
  error: z.string().optional(),
  // An unknown reason (version skew during a deploy) parses as a failure, not a crash.
  rejection: renderRejectionSchema.optional().catch(undefined)
}) satisfies z.ZodType<RenderErrorBody>
