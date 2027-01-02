<script setup lang="ts">
import type { SimNode } from '~/components/graph/GraphCanvas.vue'
import GraphCanvas from '~/components/graph/GraphCanvas.vue'
import { useCrossWorkspaceGraph } from '~/queries/graph'
import { PLAN_FEATURE_UNAVAILABLE_CODE } from '~~/shared/config/planErrors'
import type { GraphDocNode, GraphEdge, GraphEntityNode } from '~~/shared/types/graph'

const { t } = useI18n()
const router = useRouter()
const { loggedIn } = useUserSession()
const { data, isPending, error } = useCrossWorkspaceGraph()

onMounted(() => {
  if (!loggedIn.value) void router.replace('/')
})

const selectedWorkspaceIds = ref<Set<string>>(new Set())
const searchQuery = ref('')
const canvasRef = ref<InstanceType<typeof GraphCanvas> | null>(null)

const isFeatureLocked = computed(() => {
  const err = error.value as { data?: { data?: { code?: string }, code?: string } } | null
  const code = err?.data?.data?.code ?? err?.data?.code
  return code === PLAN_FEATURE_UNAVAILABLE_CODE
})

const workspaceNameById = computed(() => {
  const map = new Map<string, string>()
  for (const w of data.value?.workspaces ?? []) map.set(w.workspaceId, w.workspaceName)
  return map
})

const activeWorkspaces = computed(() => {
  const list = data.value?.workspaces ?? []
  if (selectedWorkspaceIds.value.size === 0) return list
  return list.filter(w => selectedWorkspaceIds.value.has(w.workspaceId))
})

const mergedNodes = computed<GraphDocNode[]>(() =>
  activeWorkspaces.value.flatMap(w => w.nodes)
)

const mergedEntities = computed<GraphEntityNode[]>(() =>
  activeWorkspaces.value.flatMap(w => w.entities)
)

const activeWsIdSet = computed(() => new Set(activeWorkspaces.value.map(w => w.workspaceId)))

const visibleBridges = computed(() =>
  (data.value?.bridges ?? []).filter(
    b => activeWsIdSet.value.has(b.sourceWorkspaceId) && activeWsIdSet.value.has(b.targetWorkspaceId)
  )
)

const mergedEdges = computed<GraphEdge[]>(() => {
  const base = activeWorkspaces.value.flatMap(w => w.edges.filter(e => !e.isGhost))
  const bridgeEdges: GraphEdge[] = visibleBridges.value.map(b => ({
    source: `entity:${b.sourceEntityId}`,
    target: `entity:${b.targetEntityId}`,
    kind: 'entity_relation',
    isGhost: false,
    label: t('graph.crossWorkspace.bridgeLabel')
  }))
  return [...base, ...bridgeEdges]
})

function toggleWorkspace(wsId: string) {
  const next = new Set(selectedWorkspaceIds.value)
  if (next.has(wsId)) next.delete(wsId)
  else next.add(wsId)
  selectedWorkspaceIds.value = next
}

function onActivateNode(node: SimNode) {
  if (node.doc) void router.push(`/d/${node.doc.docId}`)
  else if (node.entity?.canonicalDocId) void router.push(`/d/${node.entity.canonicalDocId}`)
}
</script>

<template>
  <div class="min-h-screen bg-default">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      <header class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="font-serif text-2xl text-default">
            {{ t('graph.crossWorkspace.title') }}
          </h1>
          <p class="text-sm text-muted mt-0.5">
            {{ t('graph.crossWorkspace.subtitle') }}
          </p>
        </div>
        <UButton
          to="/workspaces"
          icon="i-lucide-arrow-left"
          color="neutral"
          variant="ghost"
          size="sm"
        >
          {{ t('graph.crossWorkspace.backToWorkspaces') }}
        </UButton>
      </header>

      <!-- Locked state for plans without crossWorkspaceGraph -->
      <div
        v-if="isFeatureLocked"
        class="rounded-lg border border-default bg-muted p-8 text-center space-y-3"
        data-testid="cross-workspace-locked"
      >
        <UIcon
          name="i-lucide-lock"
          class="size-7 text-muted mx-auto"
        />
        <h2 class="font-serif text-lg text-default">
          {{ t('graph.crossWorkspace.lockedTitle') }}
        </h2>
        <p class="text-sm text-muted max-w-md mx-auto">
          {{ t('graph.crossWorkspace.lockedDescription') }}
        </p>
        <UButton
          to="/pricing"
          color="neutral"
          variant="solid"
          size="sm"
        >
          {{ t('graph.crossWorkspace.upgradeCta') }}
        </UButton>
      </div>

      <template v-else>
        <!-- Workspace filter pills + search -->
        <div
          v-if="data"
          class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-muted border border-default"
        >
          <div class="flex flex-wrap items-center gap-1.5">
            <UInput
              v-model="searchQuery"
              icon="i-lucide-search"
              size="xs"
              :placeholder="t('graph.workspace.searchPlaceholder')"
              class="w-48"
            />
            <UButton
              v-for="ws in data.workspaces"
              :key="ws.workspaceId"
              size="xs"
              color="neutral"
              :variant="selectedWorkspaceIds.size === 0 || selectedWorkspaceIds.has(ws.workspaceId) ? 'soft' : 'ghost'"
              @click="toggleWorkspace(ws.workspaceId)"
            >
              {{ ws.workspaceName }}
            </UButton>
          </div>
          <div class="flex items-center gap-1">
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
        </div>

        <!-- Stats -->
        <div
          v-if="data"
          class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted px-1"
          data-testid="cross-workspace-stats"
        >
          <span>{{ t('graph.crossWorkspace.statsWorkspaces', { n: data.stats.workspaceCount }, data.stats.workspaceCount) }}</span>
          <span>{{ t('graph.stats.documents', { n: data.stats.docCount }, data.stats.docCount) }}</span>
          <span>{{ t('graph.stats.entities', { n: data.stats.entityCount }, data.stats.entityCount) }}</span>
          <span>{{ t('graph.crossWorkspace.statsBridges', { n: data.stats.bridgeCount }, data.stats.bridgeCount) }}</span>
        </div>

        <!-- Canvas + Bridge List -->
        <div class="relative flex flex-col lg:flex-row rounded-lg border border-default overflow-hidden bg-default h-[min(68vh,680px)] min-h-[420px]">
          <div class="flex-1 min-w-0 h-full relative">
            <div
              v-if="isPending && !data"
              class="h-full flex items-center justify-center text-sm text-muted"
            >
              {{ t('common.loading') }}
            </div>
            <GraphCanvas
              v-else-if="mergedNodes.length > 0 || mergedEntities.length > 0"
              ref="canvasRef"
              :nodes="mergedNodes"
              :ghost-nodes="[]"
              :entities="mergedEntities"
              :edges="mergedEdges"
              :search-query="searchQuery"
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
            </div>
          </div>

          <aside
            v-if="visibleBridges.length > 0"
            class="w-full lg:w-72 shrink-0 border-t lg:border-t-0 lg:border-l border-default bg-muted p-4 overflow-y-auto space-y-3"
            data-testid="cross-workspace-bridges"
          >
            <h3 class="font-serif text-base text-default">
              {{ t('graph.crossWorkspace.bridgesTitle') }}
            </h3>
            <ul class="space-y-2">
              <li
                v-for="b in visibleBridges"
                :key="`${b.sourceEntityId}-${b.targetEntityId}`"
                class="p-2.5 rounded bg-default border border-default space-y-1 text-xs"
              >
                <p class="font-medium text-default">
                  {{ b.sourceName }}
                  <span
                    v-if="b.sourceName !== b.targetName"
                    class="text-muted font-normal"
                  >↔ {{ b.targetName }}</span>
                </p>
                <p class="text-[11px] text-muted">
                  {{ workspaceNameById.get(b.sourceWorkspaceId) }} · {{ workspaceNameById.get(b.targetWorkspaceId) }}
                </p>
              </li>
            </ul>
          </aside>
        </div>
      </template>
    </div>
  </div>
</template>
