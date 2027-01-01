<script setup lang="ts">
import type { SimNode } from './GraphCanvas.vue'
import GraphCanvas from './GraphCanvas.vue'
import { useDocumentGraph, useDraftEntityPage, useExtractWorkspaceEntities, useInvalidateGraph, useUpdateGraphEntity } from '~/queries/graph'
import { apiFetch } from '~/utils/api/client'
import type { DocumentEntityMentionItem } from '~~/shared/types/graph'
import { collapseHybridGraph } from '~~/shared/utils/graph/collapseHybridGraph'

const props = defineProps<{
  docId: string
  workspaceId: string
  role: 'admin' | 'editor' | 'viewer'
}>()

const { t } = useI18n()
const router = useRouter()
const toast = useToast()
const { showError } = useErrorHandler()
const invalidateGraph = useInvalidateGraph()

const depth = ref<1 | 2>(1)
const creatingTitle = ref<string | null>(null)
const canCreate = computed(() => props.role === 'admin' || props.role === 'editor')
const { mutateAsync: extractEntities, isLoading: extracting } = useExtractWorkspaceEntities()
const { mutateAsync: updateEntity } = useUpdateGraphEntity()
const { mutateAsync: draftPage } = useDraftEntityPage()

const { data, isPending, refetch } = useDocumentGraph(
  () => props.docId,
  depth
)

// Poll the local graph every 5s while the sidebar is open and the tab is
// visible so newly typed [[wikilinks]] (indexed after Hocuspocus's 2s save
// debounce) and background entity extractions appear without a manual reload.
const visibility = useDocumentVisibility()
useIntervalFn(() => {
  if (visibility.value === 'visible') void refetch()
}, 5_000)

const collapsedLocal = computed(() => {
  const g = data.value
  if (!g) return { nodes: [], ghostNodes: [], entities: [], edges: [] }
  return collapseHybridGraph({
    nodes: g.nodes,
    ghostNodes: g.ghostNodes,
    entities: g.entities,
    edges: g.edges
  })
})

const hasConnections = computed(() => {
  const g = data.value
  if (!g) return false
  return g.outgoingLinks.length > 0
    || g.backlinks.length > 0
    || g.contextLinks.length > 0
    || g.unresolvedLinks.length > 0
    || g.mentionedEntities.length > 0
})

async function onExtractDocEntities() {
  if (!canCreate.value || extracting.value) return
  try {
    const res = await extractEntities({ workspaceId: props.workspaceId, docId: props.docId, force: true })
    await refetch()
    if (res.skippedReason === 'ai_unavailable') {
      toast.add({ title: t('graph.entities.aiUnavailable'), color: 'warning' })
    } else if (res.entitiesResolved > 0) {
      toast.add({ title: t('graph.entities.extractedCount', { n: res.entitiesResolved }, res.entitiesResolved), color: 'success' })
    } else {
      toast.add({ title: t('graph.entities.noneFound'), color: 'neutral' })
    }
  } catch (e) {
    showError('graph.extractFailed', e)
  }
}

async function createEntityPage(ent: DocumentEntityMentionItem) {
  if (!canCreate.value || creatingTitle.value) return
  creatingTitle.value = ent.canonicalName
  try {
    const res = await apiFetch('/api/docs', {
      method: 'post',
      body: { title: ent.canonicalName, workspaceId: props.workspaceId }
    })
    await updateEntity({
      workspaceId: props.workspaceId,
      entityId: ent.entityId,
      canonicalName: ent.canonicalName,
      canonicalDocId: res.docId
    })
    await invalidateGraph(props.workspaceId)
    void router.push(`/d/${res.docId}`)
  } catch (e) {
    showError('graph.createFailed', e)
  } finally {
    creatingTitle.value = null
  }
}

function openDocument(targetDocId: string) {
  if (targetDocId === props.docId) return
  void router.push(`/d/${targetDocId}`)
}

async function draftNewPage(title: string, entityId?: string) {
  if (!canCreate.value || creatingTitle.value) return
  creatingTitle.value = title
  try {
    const res = await draftPage({
      workspaceId: props.workspaceId,
      title,
      entityId: entityId ?? null,
      draftWithAi: true
    })
    await invalidateGraph(props.workspaceId)
    await refetch()
    void router.push(`/d/${res.docId}`)
  } catch (e) {
    showError('graph.createFailed', e)
  } finally {
    creatingTitle.value = null
  }
}

async function createGhostPage(title: string) {
  if (!canCreate.value || creatingTitle.value) return
  creatingTitle.value = title
  try {
    const res = await apiFetch('/api/docs', {
      method: 'post',
      body: {
        title,
        workspaceId: props.workspaceId
      }
    })
    await invalidateGraph(props.workspaceId)
    await refetch()
    void router.push(`/d/${res.docId}`)
  } catch (e) {
    showError('graph.createFailed', e)
  } finally {
    creatingTitle.value = null
  }
}

function onNodeSelect(node: SimNode | null) {
  if (!node) return
  if (node.isGhost && node.ghost) {
    if (canCreate.value) void createGhostPage(node.ghost.title)
  } else if (node.doc && node.doc.docId !== props.docId) {
    openDocument(node.doc.docId)
  }
}
</script>

<template>
  <div
    class="flex flex-col h-full gap-3"
    data-testid="local-graph-panel"
  >
    <!-- Depth toggle + workspace graph link -->
    <div class="flex items-center justify-between gap-2 shrink-0">
      <div class="inline-flex items-center rounded-md border border-default bg-default p-0.5 text-xs">
        <button
          type="button"
          class="px-2 py-0.5 rounded transition-colors"
          :class="depth === 1 ? 'bg-elevated text-default font-medium' : 'text-muted hover:text-default'"
          data-testid="local-graph-depth-1"
          @click="depth = 1"
        >
          {{ t('graph.local.depth1') }}
        </button>
        <button
          type="button"
          class="px-2 py-0.5 rounded transition-colors"
          :class="depth === 2 ? 'bg-elevated text-default font-medium' : 'text-muted hover:text-default'"
          data-testid="local-graph-depth-2"
          @click="depth = 2"
        >
          {{ t('graph.local.depth2') }}
        </button>
      </div>
      <UButton
        :to="`/w/${encodeURIComponent(workspaceId)}?tab=graph`"
        icon="i-lucide-maximize-2"
        color="neutral"
        variant="ghost"
        size="xs"
        data-testid="open-workspace-graph-link"
      >
        {{ t('graph.local.openWorkspace') }}
      </UButton>
    </div>

    <!-- Mini force-directed graph -->
    <div class="h-48 rounded-lg border border-default overflow-hidden bg-default shrink-0">
      <div
        v-if="isPending && !data"
        class="h-full flex items-center justify-center text-xs text-muted"
      >
        {{ t('common.loading') }}
      </div>
      <GraphCanvas
        v-else-if="data && (collapsedLocal.nodes.length > 0 || collapsedLocal.ghostNodes.length > 0 || collapsedLocal.entities.length > 0)"
        :nodes="collapsedLocal.nodes"
        :ghost-nodes="collapsedLocal.ghostNodes"
        :entities="collapsedLocal.entities"
        :edges="collapsedLocal.edges"
        :active-node-id="docId"
        compact
        @select="onNodeSelect"
        @activate="onNodeSelect"
      />
      <div
        v-else
        class="h-full flex items-center justify-center p-4 text-center text-xs text-muted"
      >
        {{ t('graph.local.emptyHint') }}
      </div>
    </div>

    <!-- Link lists -->
    <div
      v-if="data"
      class="flex-1 overflow-y-auto space-y-4 min-h-0"
    >
      <p
        v-if="!hasConnections"
        class="text-xs text-muted leading-relaxed"
      >
        {{ t('graph.local.emptyDescription') }}
      </p>

      <section
        v-if="data.outgoingLinks.length > 0"
        class="space-y-1"
        data-testid="local-graph-outgoing"
      >
        <h4 class="text-xs font-medium text-muted">
          {{ t('graph.local.outgoing', { n: data.outgoingLinks.length }, data.outgoingLinks.length) }}
        </h4>
        <ul class="space-y-0.5">
          <li
            v-for="item in data.outgoingLinks"
            :key="`out-${item.docId}-${item.kind}`"
          >
            <button
              type="button"
              class="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-xs text-default hover:bg-default transition-colors"
              @click="openDocument(item.docId)"
            >
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-3.5 text-muted shrink-0"
              />
              <span class="truncate">{{ item.title }}</span>
            </button>
          </li>
        </ul>
      </section>

      <section
        v-if="data.backlinks.length > 0"
        class="space-y-1"
        data-testid="local-graph-backlinks"
      >
        <h4 class="text-xs font-medium text-muted">
          {{ t('graph.local.backlinks', { n: data.backlinks.length }, data.backlinks.length) }}
        </h4>
        <ul class="space-y-0.5">
          <li
            v-for="item in data.backlinks"
            :key="`in-${item.docId}-${item.kind}`"
          >
            <button
              type="button"
              class="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-xs text-default hover:bg-default transition-colors"
              @click="openDocument(item.docId)"
            >
              <UIcon
                name="i-lucide-arrow-down-left"
                class="size-3.5 text-muted shrink-0"
              />
              <span class="truncate">{{ item.title }}</span>
            </button>
          </li>
        </ul>
      </section>

      <section
        v-if="data.contextLinks.length > 0"
        class="space-y-1"
        data-testid="local-graph-context"
      >
        <h4 class="text-xs font-medium text-muted">
          {{ t('graph.local.contextLinks', { n: data.contextLinks.length }, data.contextLinks.length) }}
        </h4>
        <ul class="space-y-0.5">
          <li
            v-for="item in data.contextLinks"
            :key="`ctx-${item.docId}`"
          >
            <button
              type="button"
              class="w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-xs text-default hover:bg-default transition-colors"
              @click="openDocument(item.docId)"
            >
              <UIcon
                name="i-lucide-book-open"
                class="size-3.5 text-muted shrink-0"
              />
              <span class="truncate">{{ item.title }}</span>
            </button>
          </li>
        </ul>
      </section>

      <section
        v-if="data.mentionedEntities.length > 0 || canCreate"
        class="space-y-1.5"
        data-testid="local-graph-entities"
      >
        <div class="flex items-center justify-between gap-2">
          <h4 class="text-xs font-medium text-muted">
            {{ t('graph.entities.title', { n: data.mentionedEntities.length }, data.mentionedEntities.length) }}
          </h4>
          <UButton
            v-if="canCreate"
            size="xs"
            color="primary"
            variant="ghost"
            :loading="extracting"
            data-testid="local-graph-extract-entities"
            @click="onExtractDocEntities"
          >
            <CommonSeal class="size-3" />
            {{ t('graph.entities.extract') }}
          </UButton>
        </div>
        <ul
          v-if="data.mentionedEntities.length > 0"
          class="space-y-1"
        >
          <li
            v-for="ent in data.mentionedEntities"
            :key="ent.entityId"
            class="flex items-center justify-between gap-2 px-2 py-1.5 rounded-md bg-default border border-default"
          >
            <div class="min-w-0">
              <button
                v-if="ent.canonicalDocId"
                type="button"
                class="text-left text-xs text-default hover:underline truncate block w-full"
                @click="openDocument(ent.canonicalDocId)"
              >
                {{ ent.canonicalName }}
              </button>
              <span
                v-else
                class="text-xs text-default truncate block"
              >{{ ent.canonicalName }}</span>
              <span class="text-[11px] text-muted">
                {{ t(`graph.entityTypes.${ent.entityType}`) }}
                <template v-if="ent.aliases.length > 0">
                  · {{ ent.aliases.slice(0, 2).join(', ') }}
                </template>
              </span>
            </div>
            <div
              v-if="!ent.canonicalDocId && canCreate"
              class="flex items-center gap-1 shrink-0"
            >
              <UButton
                size="xs"
                color="primary"
                variant="ghost"
                :aria-label="t('graph.draftPage')"
                :loading="creatingTitle === ent.canonicalName"
                @click="draftNewPage(ent.canonicalName, ent.entityId)"
              >
                <CommonSeal class="size-3" />
              </UButton>
              <UButton
                size="xs"
                color="neutral"
                variant="soft"
                icon="i-lucide-plus"
                :loading="creatingTitle === ent.canonicalName"
                @click="createEntityPage(ent)"
              >
                {{ t('graph.createPage') }}
              </UButton>
            </div>
          </li>
        </ul>
      </section>

      <section
        v-if="data.unresolvedLinks.length > 0"
        class="space-y-1"
        data-testid="local-graph-unresolved"
      >
        <h4 class="text-xs font-medium text-muted">
          {{ t('graph.local.unresolved', { n: data.unresolvedLinks.length }, data.unresolvedLinks.length) }}
        </h4>
        <ul class="space-y-1">
          <li
            v-for="ghost in data.unresolvedLinks"
            :key="ghost.id"
            class="flex items-center justify-between gap-2 px-2 py-1.5 rounded-md bg-default border border-dashed border-default"
          >
            <span class="text-xs text-muted truncate">{{ ghost.title }}</span>
            <div
              v-if="canCreate"
              class="flex items-center gap-1 shrink-0"
            >
              <UButton
                size="xs"
                color="primary"
                variant="ghost"
                :aria-label="t('graph.draftPage')"
                :loading="creatingTitle === ghost.title"
                @click="draftNewPage(ghost.title)"
              >
                <CommonSeal class="size-3" />
              </UButton>
              <UButton
                size="xs"
                color="neutral"
                variant="soft"
                icon="i-lucide-plus"
                :loading="creatingTitle === ghost.title"
                :data-testid="`create-ghost-${ghost.titleNorm}`"
                @click="createGhostPage(ghost.title)"
              >
                {{ t('graph.createPage') }}
              </UButton>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
