<script setup lang="ts">
// Product feedback from signed-in users (the feedback form). Admin-only
// endpoints; `useAdminGate` keeps others off the page. Each item: thumbs,
// category, message, the page and error it came from, the author's name,
// and their email only when they allowed contact. "Done" is the admins'
// to-do state, nothing is sent to the author.

import type { ApiResponse } from '~/utils/api/client'

type FeedbackItem = ApiResponse<'/api/admin/feedback', 'get'>[number]
type StatusFilter = 'new' | 'done' | 'all'

definePageMeta({ layout: 'admin' })

const { t, locale } = useI18n()
const { isAdmin } = useAdminGate()
const toast = useToast()
const { extractError } = useErrorHandler()

useHead({ title: () => `${t('admin.feedback.title')} · ${t('admin.title')}` })

const filter = ref<StatusFilter>('new')
const items = ref<FeedbackItem[]>([])
const loading = ref(false)
const loaded = ref(false)
const acting = ref<Record<string, boolean>>({})

async function refresh(): Promise<void> {
  if (!isAdmin.value) return
  loading.value = true
  try {
    items.value = await apiFetch('/api/admin/feedback', { query: { status: filter.value } })
    loaded.value = true
  } catch (e) {
    toast.add({ title: t('admin.feedback.loadFailed'), description: extractError(e).message, icon: 'i-lucide-alert-circle', color: 'error' })
  } finally {
    loading.value = false
  }
}

watch(filter, () => {
  void refresh()
})
onMounted(() => {
  watch(isAdmin, (admin) => {
    if (admin && !loaded.value && !loading.value) void refresh()
  }, { immediate: true })
})

async function setStatus(item: FeedbackItem, status: 'new' | 'done'): Promise<void> {
  if (acting.value[item.feedbackId]) return
  acting.value[item.feedbackId] = true
  try {
    await apiFetch('/api/admin/feedback/:feedbackId', { method: 'patch', path: { feedbackId: item.feedbackId }, body: { status } })
    await refresh()
  } catch (e) {
    toast.add({ title: t('admin.feedback.updateFailed'), description: extractError(e).message, icon: 'i-lucide-alert-circle', color: 'error' })
  } finally {
    acting.value[item.feedbackId] = false
  }
}

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleString(locale.value, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

function mailHref(email: string, feedbackId: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(t('admin.feedback.mailSubject', { id: feedbackId }))}`
}

const filterOptions = computed(() => ([
  { value: 'new', label: t('admin.feedback.status.new') },
  { value: 'done', label: t('admin.feedback.status.done') },
  { value: 'all', label: t('admin.feedback.filterAll') }
] satisfies Array<{ value: StatusFilter, label: string }>))
</script>

<template>
  <div data-testid="admin-feedback-page">
    <AdminPageHeader
      :title="t('admin.feedback.title')"
      :intro="t('admin.feedback.intro')"
    >
      <template #actions>
        <USelect
          v-model="filter"
          :items="filterOptions"
          value-key="value"
          size="sm"
          class="w-36"
          :aria-label="t('admin.feedback.filterLabel')"
          data-testid="admin-feedback-filter"
        />
        <UButton
          size="sm"
          variant="outline"
          icon="i-lucide-refresh-cw"
          :loading="loading"
          @click="refresh"
        >
          {{ t('admin.feedback.refresh') }}
        </UButton>
      </template>
    </AdminPageHeader>

    <div
      v-if="loading && items.length === 0"
      class="text-sm text-muted py-12 text-center"
    >
      <UIcon
        name="i-lucide-loader-2"
        class="size-5 animate-spin mb-3 mx-auto"
      />
      {{ t('admin.feedback.loading') }}
    </div>

    <div
      v-else-if="items.length === 0"
      class="rounded-md bg-default px-6 py-12 text-center text-sm text-muted"
      data-testid="admin-feedback-empty"
    >
      {{ t('admin.feedback.empty') }}
    </div>

    <ul
      v-else
      class="space-y-4"
    >
      <li
        v-for="item in items"
        :key="item.feedbackId"
        class="rounded-md bg-default overflow-hidden"
        :data-testid="`admin-feedback-${item.feedbackId}`"
      >
        <header class="border-b border-default px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          <UIcon
            v-if="item.sentiment"
            :name="item.sentiment === 'positive' ? 'i-lucide-thumbs-up' : 'i-lucide-thumbs-down'"
            class="size-4 text-default"
            :aria-label="t(`feedback.${item.sentiment}`)"
          />
          <span class="text-sm text-default">{{ t(`feedback.category.${item.category}`) }}</span>
          <span
            class="font-mono uppercase tracking-wider text-xs"
            :class="item.status === 'new' ? 'text-default' : 'text-muted'"
          >
            {{ t(`admin.feedback.status.${item.status}`) }}
          </span>
          <span class="font-mono text-xs text-muted">{{ fmtDate(item.createdAt) }}</span>
          <span class="font-mono text-xs text-muted sm:ml-auto break-all">{{ item.feedbackId }}</span>
        </header>

        <div class="px-4 py-4 space-y-3">
          <p class="text-sm whitespace-pre-wrap break-words">
            {{ item.message }}
          </p>

          <dl class="text-xs grid gap-x-3 gap-y-1 sm:grid-cols-[max-content_1fr]">
            <dt class="font-mono uppercase tracking-wider text-muted">
              {{ t('admin.feedback.author') }}
            </dt>
            <dd
              class="flex flex-wrap gap-x-3"
              data-testid="admin-feedback-author"
            >
              <span>{{ item.author.name ?? t('admin.feedback.noName') }}</span>
              <a
                v-if="item.author.email"
                :href="mailHref(item.author.email, item.feedbackId)"
                class="font-mono text-muted hover:text-default underline break-all"
              >{{ item.author.email }}</a>
              <span
                v-else
                class="text-muted"
              >{{ t('admin.feedback.noContact') }}</span>
            </dd>
            <template v-if="item.pagePath">
              <dt class="font-mono uppercase tracking-wider text-muted">
                {{ t('admin.feedback.page') }}
              </dt>
              <dd class="font-mono break-all">
                {{ item.pagePath }}
              </dd>
            </template>
            <template v-if="item.errorCode">
              <dt class="font-mono uppercase tracking-wider text-muted">
                {{ t('admin.feedback.errorCode') }}
              </dt>
              <dd class="font-mono break-all">
                {{ item.errorCode }}
              </dd>
            </template>
            <template v-if="item.locale">
              <dt class="font-mono uppercase tracking-wider text-muted">
                {{ t('admin.feedback.language') }}
              </dt>
              <dd class="font-mono">
                {{ item.locale }}
              </dd>
            </template>
          </dl>

          <div class="flex justify-end border-t border-default pt-3">
            <UButton
              v-if="item.status === 'new'"
              size="sm"
              variant="outline"
              icon="i-lucide-check"
              :loading="acting[item.feedbackId]"
              data-testid="admin-feedback-done"
              @click="setStatus(item, 'done')"
            >
              {{ t('admin.feedback.markDone') }}
            </UButton>
            <UButton
              v-else
              size="sm"
              variant="ghost"
              icon="i-lucide-rotate-ccw"
              :loading="acting[item.feedbackId]"
              data-testid="admin-feedback-reopen"
              @click="setStatus(item, 'new')"
            >
              {{ t('admin.feedback.reopen') }}
            </UButton>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>
