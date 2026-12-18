<script setup lang="ts">
// The feedback form (`useFeedback().openFeedback()`): an optional thumbs up
// or down, what it is about, the message and whether we may reply. Sent to
// POST /api/feedback with the page it was opened on and, from an error,
// that error's code. Can open over a docs page, so its texts come from
// useAreaI18n (English there, like the rest of the docs chrome).
import { FEEDBACK_CATEGORIES, FEEDBACK_MESSAGE_MAX, type FeedbackCategory, type FeedbackSentiment } from '~~/shared/config/feedback'

const { t, locale } = useAreaI18n()
const toast = useToast()
const { showError } = useErrorHandler()
const { state, closeFeedback } = useFeedback()

const sentiment = ref<FeedbackSentiment | null>(null)
const category = ref<FeedbackCategory>('bug')
const message = ref('')
const contactOk = ref(false)
const sending = ref(false)

const open = computed({
  get: () => state.value.open,
  set: (v: boolean) => {
    if (!v) closeFeedback()
  }
})

// A fresh form on every open, with the caller's prefill.
watch(() => state.value.opened, () => {
  sentiment.value = null
  category.value = state.value.prefill.category ?? 'bug'
  message.value = ''
  contactOk.value = false
}, { immediate: true })

const length = computed(() => message.value.trim().length)
const canSend = computed(() => length.value > 0 && length.value <= FEEDBACK_MESSAGE_MAX && !sending.value)

const categoryItems = computed(() => FEEDBACK_CATEGORIES.map(value => ({ value, label: t(`feedback.category.${value}`) })))

function toggleSentiment(value: FeedbackSentiment): void {
  sentiment.value = sentiment.value === value ? null : value
}

async function send(): Promise<void> {
  if (!canSend.value) return
  sending.value = true
  try {
    await apiFetch('/api/feedback', {
      method: 'post',
      body: {
        sentiment: sentiment.value,
        category: category.value,
        message: message.value.trim(),
        contactOk: contactOk.value,
        pagePath: state.value.pagePath,
        errorCode: state.value.prefill.errorCode ?? null,
        locale: locale.value
      }
    })
    toast.add({ title: t('feedback.sent'), description: t('feedback.sentDescription'), icon: 'i-lucide-check', color: 'success' })
    closeFeedback()
  } catch (e) {
    showError('feedback.failed', e)
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <UModal
    v-model:open="open"
    :title="t('feedback.title')"
    :description="t('feedback.description')"
    :content="initialFocus('feedback-message')"
  >
    <template #body>
      <form
        class="space-y-5"
        data-testid="feedback-modal"
        @submit.prevent="send"
      >
        <div
          class="flex items-center gap-3"
          role="group"
          :aria-label="t('feedback.sentimentLabel')"
        >
          <span class="text-sm text-muted">{{ t('feedback.sentimentLabel') }}</span>
          <UButton
            type="button"
            :variant="sentiment === 'positive' ? 'solid' : 'outline'"
            icon="i-lucide-thumbs-up"
            :aria-label="t('feedback.positive')"
            :aria-pressed="sentiment === 'positive'"
            data-testid="feedback-positive"
            @click="toggleSentiment('positive')"
          />
          <UButton
            type="button"
            :variant="sentiment === 'negative' ? 'solid' : 'outline'"
            icon="i-lucide-thumbs-down"
            :aria-label="t('feedback.negative')"
            :aria-pressed="sentiment === 'negative'"
            data-testid="feedback-negative"
            @click="toggleSentiment('negative')"
          />
        </div>

        <UFormField :label="t('feedback.categoryLabel')">
          <URadioGroup
            v-model="category"
            :items="categoryItems"
            orientation="horizontal"
            data-testid="feedback-category"
          />
        </UFormField>

        <UFormField
          :label="t('feedback.messageLabel')"
          :hint="t('feedback.counter', { n: length, max: FEEDBACK_MESSAGE_MAX })"
          :error="length > FEEDBACK_MESSAGE_MAX ? t('feedback.tooLong', { max: FEEDBACK_MESSAGE_MAX }) : undefined"
        >
          <UTextarea
            id="feedback-message"
            v-model="message"
            :placeholder="t(`feedback.placeholder.${category}`)"
            :rows="6"
            autoresize
            class="w-full"
            :ui="{ base: 'w-full' }"
            data-testid="feedback-message"
          />
        </UFormField>

        <UCheckbox
          v-model="contactOk"
          :label="t('feedback.contactOk')"
          :description="t('feedback.contactOkHint')"
          data-testid="feedback-contact-ok"
        />

        <div class="flex justify-end gap-2">
          <UButton
            type="button"
            variant="ghost"
            :disabled="sending"
            @click="closeFeedback"
          >
            {{ t('common.cancel') }}
          </UButton>
          <UButton
            type="submit"
            :loading="sending"
            :disabled="!canSend"
            data-testid="feedback-send"
          >
            {{ t('feedback.send') }}
          </UButton>
        </div>
      </form>
    </template>
  </UModal>
</template>
