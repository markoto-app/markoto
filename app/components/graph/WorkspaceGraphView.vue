<script setup lang="ts">
import type { SimNode } from './GraphCanvas.vue'
import GraphCanvas from './GraphCanvas.vue'
import EntityInspector from './EntityInspector.vue'
import GraphListView from './GraphListView.vue'
import { useExtractWorkspaceEntities, useInvalidateGraph, useUpdateGraphEntity, useWorkspaceGraph } from '~/queries/graph'
import { apiFetch } from '~/utils/api/client'
import type { GraphDocNode, GraphEntityNode, GraphGhostNode } from '~~/shared/types/graph'

const props = defineProps<{
  workspaceId: string
  myRole: 'admin' | 'editor' | 'viewer' | null
}>()

const { t } = useI18n()
const router = useRouter()
const { showError } = useErrorHandler()
const invalidateGraph = useInvalidateGraph()

const canvasRef = ref<InstanceType<typeof GraphCanvas> | null>(null)
const searchQuery = ref('')
const selectedFolderId = ref<string | null>(null)
const includeOrphans = ref(true)
const includeGhosts = ref(true)
const showContextLinks = ref(true)
const groupByFolder = ref(false)
const viewMode = ref<'canvas' | 'list'>('canvas')
const lens = ref<'hybrid' | 'documents' | 'entities'>('hybrid')
const selectedNodeId = ref<string | null>(null)
const creatingTitle = ref<string | null>(null)

const canCreate = computed(() => props.myRole === 'admin' || props.myRole === 'editor')
const { mutateAsync: extractEntities, isLoading: extracting } = useExtractWorkspaceEntities()
const { mutateAsync: updateEntity } = useUpdateGraphEntity()

const { data, isPending, refetch } = useWorkspaceGraph(
  () => props.workspaceId,
  {
    folderId: selectedFolderId,
    includeOrphans,
    includeGhosts
  }
)

const visibleDocs = computed(() => (lens.value === 'entities' ? [] : (data.value?.nodes ?? [])))
const visibleGhosts = computed(() => (lens.value === 'entities' ? [] : (data.value?.ghostNodes ?? [])))
const visibleEntities = computed(() => (lens.value === 'documents' ? [] : (data.value?.entities ?? [])))

const visibleEdges = computed(() => {
  const edges = data.value?.edges ?? []
  const filtered = showContextLinks.value ? edges : edges.filter(e => e.kind !== 'context_link')
  if (lens.value === 'documents') return filtered.filter(e => e.kind !== 'entity_mention' && e.kind !== 'entity_relation')
  if (lens.value === 'entities') return filtered.filter(e => e.kind === 'entity_relation')
  return filtered
})

const folderNameById = computed(() => {
  const map = new Map<string, string>()
  for (const f of data.value?.folders ?? []) map.set(f.folderId, f.name)
  return map
})

const folderOptions = computed(() => {
  const base = [{ label: t('graph.workspace.allFolders'), value: '__all__' }]
  for (const f of data.value?.folders ?? []) {
    base.push({ label: f.name, value: f.folderId })
  }
  return base
})

const folderModel = computed({
  get: () => selectedFolderId.value ?? '__all__',
  set: (v: string) => {
    selectedFolderId.value = v === '__all__' ? null : v
  }
})

const docById = computed(() => {
  const map = new Map<string, GraphDocNode>()
  for (const n of data.value?.nodes ?? []) map.set(n.id, n)
  return map
})

const ghostById = computed(() => {
  const map = new Map<string, GraphGhostNode>()
  for (const g of data.value?.ghostNodes ?? []) map.set(g.id, g)
  return map
})

const entityById = computed(() => {
  const map = new Map<string, GraphEntityNode>()
  for (const e of data.value?.entities ?? []) map.set(e.id, e)
  return map
})

const selectedDoc = computed(() => (selectedNodeId.value ? (docById.value.get(selectedNodeId.value) ?? null) : null))
const selectedGhost = computed(() => (selectedNodeId.value ? (ghostById.value.get(selectedNodeId.value) ?? null) : null))
const selectedEntity = computed(() => (selectedNodeId.value ? (entityById.value.get(selectedNodeId.value) ?? null) : null))

function lookupDocs(ids: string[]): GraphDocNode[] {
  return ids.map(id => docById.value.get(id)).filter((d): d is GraphDocNode => Boolean(d))
}

const selectedDocConnections = computed(() => {
  const doc = selectedDoc.value
  if (!doc) return { outgoing: [] as GraphDocNode[], incoming: [] as GraphDocNode[], ghosts: [] as GraphGhostNode[] }
  const outIds = visibleEdges.value.filter(e => e.source === doc.id && !e.isGhost).map(e => e.target)
  const inIds = visibleEdges.value.filter(e => e.target === doc.id).map(e => e.source)
  const ghosts = visibleEdges.value
    .filter(e => e.source === doc.id && e.isGhost)
    .map(e => ghostById.value.get(e.target))
    .filter((g): g is GraphGhostNode => Boolean(g))
  return { outgoing: lookupDocs(outIds), incoming: lookupDocs(inIds), ghosts }
})

const filteredListDocs = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const list = [...(data.value?.nodes ?? [])]
  const filtered = q ? list.filter(d => d.title.toLowerCase().includes(q)) : list
  return filtered.sort((a, b) => (b.incomingCount + b.outgoingCount) - (a.incomingCount + a.outgoingCount) || a.title.localeCompare(b.title))
})

const filteredListGhosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  const list = data.value?.ghostNodes ?? []
  return q ? list.filter(g => g.title.toLowerCase().includes(q)) : list
})

function openDocument(docId: string) {
  void router.push(`/d/${docId}`)
}

function onSelectNode(node: SimNode | null) {
  selectedNodeId.value = node?.id ?? null
}

function onActivateNode(node: SimNode) {
  if (node.isGhost && node.ghost) {
    if (canCreate.value) void createGhostPage(node.ghost.title)
  } else if (node.doc) {
    openDocument(node.doc.docId)
  }
}

async function onExtractWorkspaceEntities() {
  if (!canCreate.value || extracting.value) return
  try {
    await extractEntities({ workspaceId: props.workspaceId })
    await refetch()
  } catch (e) {
    showError('graph.extractFailed', e)
  }
}

async function createEntityPage(entity: GraphEntityNode) {
  if (!canCreate.value || creatingTitle.value) return
  creatingTitle.value = entity.canonicalName
  try {
    const res = await apiFetch('/api/docs', {
      method: 'post',
      body: {
        title: entity.canonicalName,
        workspaceId: props.workspaceId,
        ...(selectedFolderId.value ? { folderId: selectedFolderId.value } : {})
      }
    })
    await updateEntity({
      workspaceId: props.workspaceId,
      entityId: entity.entityId,
      canonicalName: entity.canonicalName,
      canonicalDocId: res.docId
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
        workspaceId: props.workspaceId,
        ...(selectedFolderId.value ? { folderId: selectedFolderId.value } : {})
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
</script>

<template>
  <div
    class="space-y-4"
    data-testid="workspace-graph-view"
  >
    <!-- Controls bar -->
    <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-muted border border-default">
      <div class="flex flex-wrap items-center gap-2 flex-1 min-w-0">
        <UInput
          v-model="searchQuery"
          icon="i-lucide-search"
          size="xs"
          :placeholder="t('graph.workspace.searchPlaceholder')"
          class="w-48 sm:w-56"
          data-testid="graph-search-input"
        />
        <USelect
          v-if="(data?.folders.length ?? 0) > 0"
          v-model="folderModel"
          :items="folderOptions"
          size="xs"
          class="w-40"
          data-testid="graph-folder-filter"
        />
        <UButton
          size="xs"
          color="neutral"
          :variant="includeOrphans ? 'soft' : 'ghost'"
          data-testid="graph-toggle-orphans"
          @click="includeOrphans = !includeOrphans"
        >
          {{ t('graph.workspace.showOrphans') }}
        </UButton>
        <UButton
          size="xs"
          color="neutral"
          :variant="includeGhosts ? 'soft' : 'ghost'"
          data-testid="graph-toggle-ghosts"
          @click="includeGhosts = !includeGhosts"
        >
          {{ t('graph.workspace.showUnresolved') }}
        </UButton>
        <UButton
          size="xs"
          color="neutral"
          :variant="showContextLinks ? 'soft' : 'ghost'"
          data-testid="graph-toggle-context"
          @click="showContextLinks = !showContextLinks"
        >
          {{ t('graph.workspace.showContext') }}
        </UButton>
        <UButton
          v-if="(data?.folders.length ?? 0) > 0 && viewMode === 'canvas'"
          size="xs"
          color="neutral"
          :variant="groupByFolder ? 'soft' : 'ghost'"
          data-testid="graph-toggle-folders"
          @click="groupByFolder = !groupByFolder"
        >
          {{ t('graph.workspace.groupByFolder') }}
        </UButton>
        <div
          v-if="viewMode === 'canvas'"
          class="inline-flex items-center rounded-md border border-default bg-default p-0.5 text-xs"
        >
          <button
            type="button"
            class="px-2 py-0.5 rounded transition-colors"
            :class="lens === 'hybrid' ? 'bg-elevated text-default font-medium' : 'text-muted hover:text-default'"
            data-testid="graph-lens-hybrid"
            @click="lens = 'hybrid'"
          >
            {{ t('graph.lenses.hybrid') }}
          </button>
          <button
            type="button"
            class="px-2 py-0.5 rounded transition-colors"
            :class="lens === 'documents' ? 'bg-elevated text-default font-medium' : 'text-muted hover:text-default'"
            data-testid="graph-lens-documents"
            @click="lens = 'documents'"
          >
            {{ t('graph.lenses.documents') }}
          </button>
          <button
            type="button"
            class="px-2 py-0.5 rounded transition-colors"
            :class="lens === 'entities' ? 'bg-elevated text-default font-medium' : 'text-muted hover:text-default'"
            data-testid="graph-lens-entities"
            @click="lens = 'entities'"
          >
            {{ t('graph.lenses.entities') }}
          </button>
        </div>
      </div>

      <div class="flex items-center gap-1.5 shrink-0">
        <UButton
          v-if="canCreate"
          size="xs"
          color="primary"
          variant="soft"
          :loading="extracting"
          data-testid="graph-extract-entities"
          @click="onExtractWorkspaceEntities"
        >
          <CommonSeal class="size-3" />
          {{ t('graph.entities.extract') }}
        </UButton>
        <div
          v-if="viewMode === 'canvas'"
          class="flex items-center gap-0.5 mr-1"
        >
          <UButton
            icon="i-lucide-zoom-in"
            color="neutral"
            variant="ghost"
            size="xs"
            :aria-label="t('graph.workspace.zoomIn')"
            @click="canvasRef?.zoomBy(1.25)"
          />
          <UButton
            icon="i-lucide-zoom-out"
            color="neutral"
            variant="ghost"
            size="xs"
            :aria-label="t('graph.workspace.zoomOut')"
            @click="canvasRef?.zoomBy(0.8)"
          />
          <UButton
            icon="i-lucide-maximize-2"
            color="neutral"
            variant="ghost"
            size="xs"
            :aria-label="t('graph.workspace.fitView')"
            @click="canvasRef?.fitToView()"
          />
        </div>
        <div class="inline-flex items-center rounded-md border border-default bg-default p-0.5 text-xs">
          <button
            type="button"
            class="px-2 py-0.5 rounded transition-colors"
            :class="viewMode === 'canvas' ? 'bg-elevated text-default font-medium' : 'text-muted hover:text-default'"
            data-testid="graph-mode-canvas"
            @click="viewMode = 'canvas'"
          >
            {{ t('graph.workspace.canvasMode') }}
          </button>
          <button
            type="button"
            class="px-2 py-0.5 rounded transition-colors"
            :class="viewMode === 'list' ? 'bg-elevated text-default font-medium' : 'text-muted hover:text-default'"
            data-testid="graph-mode-list"
            @click="viewMode = 'list'"
          >
            {{ t('graph.workspace.listMode') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Stats line -->
    <div
      v-if="data"
      class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted px-1"
      data-testid="graph-stats"
    >
      <span>{{ t('graph.stats.documents', { n: data.stats.docCount }, data.stats.docCount) }}</span>
      <span>{{ t('graph.stats.links', { n: data.stats.linkCount }, data.stats.linkCount) }}</span>
      <span v-if="data.stats.contextLinkCount > 0">
        {{ t('graph.stats.contextLinks', { n: data.stats.contextLinkCount }, data.stats.contextLinkCount) }}
      </span>
      <span>{{ t('graph.stats.orphans', { n: data.stats.orphanCount }, data.stats.orphanCount) }}</span>
      <span v-if="data.stats.ghostCount > 0">
        {{ t('graph.stats.unresolved', { n: data.stats.ghostCount }, data.stats.ghostCount) }}
      </span>
      <span v-if="data.stats.entityCount > 0">
        {{ t('graph.stats.entities', { n: data.stats.entityCount }, data.stats.entityCount) }}
      </span>
    </div>

    <!-- Canvas + Inspector -->
    <div
      v-if="viewMode === 'canvas'"
      class="relative flex flex-col lg:flex-row rounded-lg border border-default overflow-hidden bg-default h-[min(68vh,680px)] min-h-[420px]"
    >
      <div class="flex-1 min-w-0 h-full relative">
        <div
          v-if="isPending && !data"
          class="h-full flex items-center justify-center text-sm text-muted"
        >
          {{ t('common.loading') }}
        </div>
        <GraphCanvas
          v-else-if="data && (visibleDocs.length > 0 || visibleGhosts.length > 0 || visibleEntities.length > 0)"
          ref="canvasRef"
          :nodes="visibleDocs"
          :ghost-nodes="visibleGhosts"
          :entities="visibleEntities"
          :edges="visibleEdges"
          :selected-node-id="selectedNodeId"
          :search-query="searchQuery"
          :group-by-folder="groupByFolder"
          @select="onSelectNode"
          @activate="onActivateNode"
        />
        <div
          v-else
          class="h-full flex flex-col items-center justify-center p-8 text-center gap-2"
        >
          <UIcon
            name="i-lucide-network"
            class="size-8 text-muted"
          />
          <p class="text-sm font-medium text-default">
            {{ t('graph.workspace.emptyTitle') }}
          </p>
          <p class="text-xs text-muted max-w-sm">
            {{ t('graph.workspace.emptyDescription') }}
          </p>
        </div>
      </div>

      <!-- Node Inspector -->
      <aside
        v-if="selectedDoc || selectedGhost || selectedEntity"
        class="w-full lg:w-72 shrink-0 border-t lg:border-t-0 lg:border-l border-default bg-muted p-4 overflow-y-auto space-y-4"
        data-testid="graph-inspector"
      >
        <EntityInspector
          v-if="selectedEntity"
          :workspace-id="workspaceId"
          :entity="selectedEntity"
          :all-entities="data?.entities ?? []"
          :can-edit="canCreate"
          @close="selectedNodeId = null"
          @open-doc="openDocument"
          @create-page="createEntityPage"
          @merged-into="id => { selectedNodeId = id }"
        />
        <template v-else-if="selectedDoc">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <p class="text-xs text-muted">
                {{ selectedDoc.folderId ? (folderNameById.get(selectedDoc.folderId) ?? t('graph.wikilink.rootFolder')) : t('graph.wikilink.rootFolder') }}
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
              @click="selectedNodeId = null"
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
            @click="openDocument(selectedDoc.docId)"
          >
            {{ t('graph.wikilink.openDoc') }}
          </UButton>

          <div
            v-if="selectedDocConnections.outgoing.length > 0"
            class="space-y-1"
          >
            <h4 class="text-xs font-medium text-muted">
              {{ t('graph.local.outgoing', { n: selectedDocConnections.outgoing.length }, selectedDocConnections.outgoing.length) }}
            </h4>
            <ul class="space-y-0.5">
              <li
                v-for="d in selectedDocConnections.outgoing"
                :key="`i-out-${d.id}`"
              >
                <button
                  type="button"
                  class="w-full text-left text-xs px-2 py-1 rounded hover:bg-default truncate text-default"
                  @click="selectedNodeId = d.id"
                >
                  {{ d.title }}
                </button>
              </li>
            </ul>
          </div>

          <div
            v-if="selectedDocConnections.incoming.length > 0"
            class="space-y-1"
          >
            <h4 class="text-xs font-medium text-muted">
              {{ t('graph.local.backlinks', { n: selectedDocConnections.incoming.length }, selectedDocConnections.incoming.length) }}
            </h4>
            <ul class="space-y-0.5">
              <li
                v-for="d in selectedDocConnections.incoming"
                :key="`i-in-${d.id}`"
              >
                <button
                  type="button"
                  class="w-full text-left text-xs px-2 py-1 rounded hover:bg-default truncate text-default"
                  @click="selectedNodeId = d.id"
                >
                  {{ d.title }}
                </button>
              </li>
            </ul>
          </div>

          <div
            v-if="selectedDocConnections.ghosts.length > 0"
            class="space-y-1"
          >
            <h4 class="text-xs font-medium text-muted">
              {{ t('graph.local.unresolved', { n: selectedDocConnections.ghosts.length }, selectedDocConnections.ghosts.length) }}
            </h4>
            <ul class="space-y-1">
              <li
                v-for="g in selectedDocConnections.ghosts"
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
                  @click="createGhostPage(g.title)"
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
              @click="selectedNodeId = null"
            />
          </div>

          <p class="text-xs text-muted">
            {{ t('graph.inspector.referencedIn', { n: selectedGhost.mentionCount }, selectedGhost.mentionCount) }}
          </p>

          <UButton
            v-if="canCreate"
            icon="i-lucide-file-plus"
            color="neutral"
            variant="soft"
            size="sm"
            block
            :loading="creatingTitle === selectedGhost.title"
            data-testid="graph-inspector-create-ghost"
            @click="createGhostPage(selectedGhost.title)"
          >
            {{ t('graph.createPage') }}
          </UButton>

          <ul class="space-y-0.5">
            <li
              v-for="srcId in selectedGhost.sourceDocIds"
              :key="srcId"
            >
              <button
                type="button"
                class="w-full text-left text-xs px-2 py-1 rounded hover:bg-default truncate text-default"
                @click="openDocument(srcId)"
              >
                {{ docById.get(srcId)?.title ?? srcId }}
              </button>
            </li>
          </ul>
        </template>
      </aside>
    </div>

    <!-- Accessible list view -->
    <GraphListView
      v-else
      :docs="filteredListDocs"
      :ghosts="filteredListGhosts"
      :include-ghosts="includeGhosts"
      :can-create="canCreate"
      :creating-title="creatingTitle"
      @open-doc="openDocument"
      @create-ghost="createGhostPage"
    />
  </div>
</template>
