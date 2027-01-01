<script setup lang="ts">
import type { GraphDocNode, GraphGhostNode } from '~~/shared/types/graph'

const props = defineProps<{
  selectedDoc: GraphDocNode | null
  selectedGhost: GraphGhostNode | null
  folderName: string
  outgoing: readonly GraphDocNode[]
  incoming: readonly GraphDocNode[]
  ghosts: readonly GraphGhostNode[]
  allDocs: readonly GraphDocNode[]
  canCreate: boolean
  creatingTitle: string | null
  resolvingGhost: boolean
}>()

const emit = defineEmits<{
  close: []
  openDoc: [docId: string]
  selectNode: [nodeId: string]
  createGhost: [title: string]
  draftGhost: [title: string]
  resolveGhost: [targetDocId: string]
}>()

const { t } = useI18n()
const ghostLinkTargetDocId = ref('')

const docById = computed(() => new Map(props.allDocs.map(d => [d.docId, d])))
const ghostLinkDocOptions = computed(() =>
  props.allDocs.map(d => ({ label: d.title, value: d.docId }))
)

watch(() => props.selectedGhost?.id, () => {
  ghostLinkTargetDocId.value = ''
})

function onMergeGhost() {
  if (!ghostLinkTargetDocId.value) return
  emit('resolveGhost', ghostLinkTargetDocId.value)
  ghostLinkTargetDocId.value = ''
}
</script>

<template>
  <template v-if="selectedDoc">
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <p class="text-xs text-muted">
          {{ folderName }}
        </p>
        <h3 class="font-serif text-base text-default truncate">
          {{ selectedDoc.title }}
        </h3>
      </div>
      <UButton
        icon="i-lucide-x"
        color="neutral"
        variant="ghost"
        size="xs"
        :aria-label="t('common.close')"
        @click="emit('close')"
      />
    </div>

    <div class="flex items-center gap-3 text-xs text-muted">
      <span>{{ t('graph.inspector.words', { n: selectedDoc.wordCount }, selectedDoc.wordCount) }}</span>
      <span>{{ t('graph.inspector.connections', { n: selectedDoc.outgoingCount + selectedDoc.incomingCount }, selectedDoc.outgoingCount + selectedDoc.incomingCount) }}</span>
    </div>

    <UButton
      icon="i-lucide-external-link"
      color="neutral"
      variant="soft"
      size="sm"
      block
      data-testid="graph-inspector-open"
      @click="emit('openDoc', selectedDoc.docId)"
    >
      {{ t('graph.wikilink.openDoc') }}
    </UButton>

    <div
      v-if="outgoing.length > 0"
      class="space-y-1"
    >
      <h4 class="text-xs font-medium text-muted">
        {{ t('graph.local.outgoing', { n: outgoing.length }, outgoing.length) }}
      </h4>
      <ul class="space-y-0.5">
        <li
          v-for="d in outgoing"
          :key="`i-out-${d.id}`"
        >
          <button
            type="button"
            class="w-full text-left text-xs px-2 py-1 rounded hover:bg-default truncate text-default"
            @click="emit('selectNode', d.id)"
          >
            {{ d.title }}
          </button>
        </li>
      </ul>
    </div>

    <div
      v-if="incoming.length > 0"
      class="space-y-1"
    >
      <h4 class="text-xs font-medium text-muted">
        {{ t('graph.local.backlinks', { n: incoming.length }, incoming.length) }}
      </h4>
      <ul class="space-y-0.5">
        <li
          v-for="d in incoming"
          :key="`i-in-${d.id}`"
        >
          <button
            type="button"
            class="w-full text-left text-xs px-2 py-1 rounded hover:bg-default truncate text-default"
            @click="emit('selectNode', d.id)"
          >
            {{ d.title }}
          </button>
        </li>
      </ul>
    </div>

    <div
      v-if="ghosts.length > 0"
      class="space-y-1"
    >
      <h4 class="text-xs font-medium text-muted">
        {{ t('graph.local.unresolved', { n: ghosts.length }, ghosts.length) }}
      </h4>
      <ul class="space-y-1">
        <li
          v-for="g in ghosts"
          :key="g.id"
          class="flex items-center justify-between gap-2 text-xs px-2 py-1 rounded bg-default border border-dashed border-default"
        >
          <span class="truncate text-muted">{{ g.title }}</span>
          <UButton
            v-if="canCreate"
            size="xs"
            color="neutral"
            variant="ghost"
            icon="i-lucide-plus"
            :loading="creatingTitle === g.title"
            @click="emit('createGhost', g.title)"
          />
        </li>
      </ul>
    </div>
  </template>

  <template v-else-if="selectedGhost">
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <p class="text-xs text-muted">
          {{ t('graph.wikilink.missingPage') }}
        </p>
        <h3 class="font-serif text-base text-default truncate">
          {{ selectedGhost.title }}
        </h3>
      </div>
      <UButton
        icon="i-lucide-x"
        color="neutral"
        variant="ghost"
        size="xs"
        :aria-label="t('common.close')"
        @click="emit('close')"
      />
    </div>

    <p class="text-xs text-muted">
      {{ t('graph.inspector.referencedIn', { n: selectedGhost.mentionCount }, selectedGhost.mentionCount) }}
    </p>

    <div
      v-if="canCreate"
      class="space-y-1.5"
    >
      <UButton
        color="primary"
        variant="soft"
        size="sm"
        block
        :loading="creatingTitle === selectedGhost.title"
        data-testid="graph-inspector-draft-ghost"
        @click="emit('draftGhost', selectedGhost.title)"
      >
        <CommonSeal class="size-3.5" />
        {{ t('graph.draftPage') }}
      </UButton>
      <UButton
        icon="i-lucide-file-plus"
        color="neutral"
        variant="soft"
        size="sm"
        block
        :loading="creatingTitle === selectedGhost.title"
        data-testid="graph-inspector-create-ghost"
        @click="emit('createGhost', selectedGhost.title)"
      >
        {{ t('graph.createPage') }}
      </UButton>
    </div>

    <div
      v-if="canCreate && ghostLinkDocOptions.length > 0"
      class="space-y-1.5"
    >
      <p class="text-xs font-medium text-muted">
        {{ t('graph.entities.mergeInto') }}
      </p>
      <div class="flex items-center gap-1.5">
        <USelectMenu
          v-model="ghostLinkTargetDocId"
          :items="ghostLinkDocOptions"
          value-key="value"
          :placeholder="t('graph.entities.selectTarget')"
          size="xs"
          class="flex-1 min-w-0"
        />
        <UButton
          size="xs"
          color="neutral"
          variant="soft"
          :disabled="!ghostLinkTargetDocId"
          :loading="resolvingGhost"
          @click="onMergeGhost"
        >
          {{ t('graph.entities.merge') }}
        </UButton>
      </div>
    </div>

    <ul class="space-y-0.5">
      <li
        v-for="srcId in selectedGhost.sourceDocIds"
        :key="srcId"
      >
        <button
          type="button"
          class="w-full text-left text-xs px-2 py-1 rounded hover:bg-default truncate text-default"
          @click="emit('openDoc', srcId)"
        >
          {{ docById.get(srcId)?.title ?? srcId }}
        </button>
      </li>
    </ul>
  </template>
</template>
