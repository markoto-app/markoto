import type { WikilinkAssistSource } from '~/utils/editor/wikilinkAssist'
import { useDocumentGraph, useInvalidateGraph, useWikilinkTargets } from '~/queries/graph'
import { apiFetch } from '~/utils/api/client'

/**
 * Bridges workspace wikilink targets (`GET /api/workspaces/:wsId/wikilink-targets`)
 * and document navigation/creation into the CodeMirror 6 `wikilinkAssist`
 * extension. Everything is read through getter callbacks so CodeMirror never
 * needs to be reconfigured when targets load or change.
 */
export function useWikilinkSource(
  docId: Readonly<Ref<string>>,
  workspaceId: Readonly<Ref<string | null>>,
  role: Readonly<Ref<'admin' | 'editor' | 'viewer' | null>>
): WikilinkAssistSource {
  const { t } = useI18n()
  const router = useRouter()
  const { showError } = useErrorHandler()
  const invalidateGraph = useInvalidateGraph()

  const enabled = computed(() => Boolean(workspaceId.value) && role.value !== null)
  const { data } = useWikilinkTargets(workspaceId, enabled)
  const { data: docGraph } = useDocumentGraph(docId, 1, enabled)
  const canCreate = computed(() => role.value === 'admin' || role.value === 'editor')

  async function createDoc(title: string) {
    const wsId = workspaceId.value
    if (!wsId || !canCreate.value) return
    try {
      const res = await apiFetch('/api/docs', {
        method: 'post',
        body: { title, workspaceId: wsId }
      })
      await invalidateGraph(wsId)
      void router.push(`/d/${res.docId}`)
    } catch (e) {
      showError('graph.createFailed', e)
    }
  }

  return {
    targets: () => data.value?.targets ?? [],
    entities: () => docGraph.value?.mentionedEntities ?? [],
    currentDocId: () => docId.value,
    canCreate: () => canCreate.value,
    openDoc: (targetDocId: string) => { void router.push(`/d/${targetDocId}`) },
    createDoc: (title: string) => { void createDoc(title) },
    labels: {
      openDoc: () => t('graph.wikilink.openDoc'),
      createDoc: () => t('graph.createPage'),
      missingPage: () => t('graph.wikilink.missingPage'),
      rootFolder: () => t('graph.wikilink.rootFolder'),
      entityTypeLabel: (type: string) => t(`graph.entityTypes.${type}`)
    }
  }
}
