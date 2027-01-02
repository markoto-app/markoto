<script setup lang="ts">
import LocalGraphPanel from '~/components/graph/LocalGraphPanel.vue'

defineProps<{
  docId: string
  workspaceId: string
  role: 'admin' | 'editor' | 'viewer'
}>()
const emit = defineEmits<{ close: [] }>()
const { t } = useI18n()
</script>

<template>
  <div class="h-full flex flex-col bg-muted">
    <div class="p-3 border-b border-default/60 flex items-center justify-between shrink-0">
      <div class="flex items-center gap-2">
        <UIcon
          name="i-lucide-network"
          class="size-4 text-muted"
        />
        <h3 class="font-serif text-base font-normal tracking-tight">
          {{ t('graph.local.title') }}
        </h3>
      </div>
      <UButton
        icon="i-lucide-x"
        color="neutral"
        variant="ghost"
        size="xs"
        class="mk-panel-close"
        data-testid="panel-close"
        :aria-label="t('common.close')"
        @click="emit('close')"
      />
    </div>
    <div class="flex-1 overflow-hidden p-3 min-h-0">
      <LocalGraphPanel
        :doc-id="docId"
        :workspace-id="workspaceId"
        :role="role"
      />
    </div>
  </div>
</template>
