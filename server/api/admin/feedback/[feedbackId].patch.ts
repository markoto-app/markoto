import { setFeedbackStatus } from '../../../repos/feedback'
import { updateFeedbackBody, updateFeedbackParams } from '~~/shared/api/feedback'

// Mark feedback done or reopen it. No audit entry: feedback carries no
// access or content decision, the status is only the admins' to-do state.

export default defineApiHandler({
  access: allow.admin(),
  params: updateFeedbackParams,
  body: updateFeedbackBody,
  handler: async ({ adminActor, params: { feedbackId }, body }) => {
    if (!(await setFeedbackStatus(adminActor, feedbackId, body.status))) throw apiError('feedback/not-found')
    return { ok: true, status: body.status }
  }
})
