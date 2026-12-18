// Error codes `feedback/*`. Texts: `apiErrors.feedback.<slug>` in i18n/locales/errors/<locale>.json.
import { z } from 'zod'
import { defineErrors, fieldIssue } from './define'

export const feedbackErrors = defineErrors('feedback', {
  'invalid': { status: 400, params: z.object({ field: z.string().optional(), fields: z.array(fieldIssue).optional() }) },
  'not-found': { status: 404 },
  'rate-limited': { status: 429 }
})
