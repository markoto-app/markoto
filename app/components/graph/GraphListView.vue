<script setup lang="ts">
import type { GraphDocNode, GraphGhostNode } from '~~/shared/types/graph'

defineProps<{
  docs: readonly GraphDocNode[]
  ghosts: readonly GraphGhostNode[]
  includeGhosts: boolean
  canCreate: boolean
  creatingTitle: string | null
}>()

const emit = defineEmits<{
  openDoc: [docId: string]
  createGhost: [title: string]
}>()

const { t } = useI18n()
</script>

<template>
  <div
    class="grid grid-cols-1 lg:grid-cols-2 gap-4"
    data-testid="graph-list-view"
  >
    <div class="rounded-lg border border-default bg-default p-4 space-y-2">
      <h3 class="text-sm font-medium text-default">
        {{ t('graph.stats.documents', { n: docs.length }, docs.length) }}
      </h3>
      <ul class="divide-y divide-default/60">
        <li
          v-for="d in docs"
          :key="d.id"
          class="py-2 flex items-center justify-between gap-3"
        >
          <button
            type="button"
            class="text-left text-sm text-default hover:underline truncate"
            @click="emit('openDoc', d.docId)"
          >
            {{ d.title }}
          </button>
          <span class="text-xs text-muted shrink-0">
            {{ d.isOrphan
              ? t('graph.inspector.orphan')
              : t('graph.inspector.connections', { n: d.outgoingCount + d.incomingCount }, d.outgoingCount + d.incomingCount) }}
          </span>
        </li>
      </ul>
    </div>

    <div
      v-if="includeGhosts"
      class="rounded-lg border border-default bg-default p-4 space-y-2"
    >
      <h3 class="text-sm font-medium text-default">
        {{ t('graph.stats.unresolved', { n: ghosts.length }, ghosts.length) }}
      </h3>
      <p
        v-if="ghosts.length === 0"
        class="text-xs text-muted"
      >
        {{ t('graph.workspace.noUnresolved') }}
      </p>
      <ul
        v-else
        class="divide-y divide-default/60"
      >
        <li
          v-for="g in ghosts"
          :key="g.id"
          class="py-2 flex items-center justify-between gap-3"
        >
          <div class="min-w-0">
            <p class="text-sm text-default truncate">
              {{ g.title }}
            </p>
            <p class="text-xs text-muted">
              {{ t('graph.inspector.referencedIn', { n: g.mentionCount }, g.mentionCount) }}
            </p>
          </div>
          <UButton
            v-if="canCreate"
            size="xs"
            color="neutral"
            variant="soft"
            icon="i-lucide-plus"
            :loading="creatingTitle === g.title"
            :data-testid="`list-create-ghost-${g.titleNorm}`"
            @click="emit('createGhost', g.title)"
          >
            {{ t('graph.createPage') }}
          </UButton>
        </li>
      </ul>
    </div>
  </div>
</template>
