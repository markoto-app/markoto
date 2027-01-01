// Server state for the workspace knowledge graph, local document graph, and
// `[[` wikilink autocomplete targets.
import { useQuery, useQueryCache, type QueryCache } from '@pinia/colada'
import { apiFetch } from '~/utils/api/client'
import { invalidate } from './invalidate'

const graphKeys = {
  root: ['graph'] as const,
  workspace: (wsId: string) => [...graphKeys.root, 'workspace', wsId] as const,
  workspaceFiltered: (wsId: string, folderId: string | null, includeOrphans: boolean, includeGhosts: boolean) =>
    [...graphKeys.workspace(wsId), folderId ?? '', includeOrphans ? '1' : '0', includeGhosts ? '1' : '0'] as const,
  wikilinkTargets: (wsId: string) => [...graphKeys.root, 'targets', wsId] as const,
  document: (docId: string, depth: 1 | 2) => [...graphKeys.root, 'doc', docId, depth] as const
}

export function useWorkspaceGraph(
  wsId: MaybeRefOrGetter<string | null>,
  opts: {
    folderId?: MaybeRefOrGetter<string | null>
    includeOrphans?: MaybeRefOrGetter<boolean>
    includeGhosts?: MaybeRefOrGetter<boolean>
    enabled?: MaybeRefOrGetter<boolean>
  } = {}
) {
  const { loggedIn } = useUserSession()
  return useQuery(() => {
    const id = toValue(wsId)
    const folderId = toValue(opts.folderId) ?? null
    const includeOrphans = toValue(opts.includeOrphans) ?? true
    const includeGhosts = toValue(opts.includeGhosts) ?? true
    const want = toValue(opts.enabled) ?? true
    return {
      key: graphKeys.workspaceFiltered(id ?? '', folderId, includeOrphans, includeGhosts),
      query: ({ signal }) => apiFetch('/api/workspaces/:wsId/graph', {
        path: { wsId: id ?? '' },
        query: {
          ...(folderId ? { folderId } : {}),
          includeOrphans: includeOrphans ? 'true' : 'false',
          includeGhosts: includeGhosts ? 'true' : 'false'
        },
        signal
      }),
      enabled: import.meta.client && loggedIn.value && Boolean(id) && want,
      staleTime: 10_000
    }
  })
}

export function useDocumentGraph(
  docId: MaybeRefOrGetter<string | null>,
  depth: MaybeRefOrGetter<1 | 2> = 1,
  enabled: MaybeRefOrGetter<boolean> = true
) {
  const { loggedIn } = useUserSession()
  return useQuery(() => {
    const id = toValue(docId)
    const d = toValue(depth)
    const want = toValue(enabled)
    return {
      key: graphKeys.document(id ?? '', d),
      query: ({ signal }) => apiFetch('/api/docs/:docId/graph', {
        path: { docId: id ?? '' },
        query: { depth: String(d) as '1' | '2' },
        signal
      }),
      enabled: import.meta.client && loggedIn.value && Boolean(id) && want,
      staleTime: 5_000
    }
  })
}

export function useWikilinkTargets(
  wsId: MaybeRefOrGetter<string | null>,
  enabled: MaybeRefOrGetter<boolean> = true
) {
  const { loggedIn } = useUserSession()
  return useQuery(() => {
    const id = toValue(wsId)
    const want = toValue(enabled)
    return {
      key: graphKeys.wikilinkTargets(id ?? ''),
      query: ({ signal }) => apiFetch('/api/workspaces/:wsId/wikilink-targets', {
        path: { wsId: id ?? '' },
        signal
      }),
      enabled: import.meta.client && loggedIn.value && Boolean(id) && want,
      staleTime: 30_000
    }
  })
}

export function useInvalidateGraph() {
  const cache = useQueryCache()
  return (wsId?: string | null) => invalidateGraph(cache, wsId)
}

function invalidateGraph(cache: QueryCache, wsId?: string | null) {
  if (wsId) {
    return invalidate(cache, graphKeys.workspace(wsId), graphKeys.wikilinkTargets(wsId))
  }
  return invalidate(cache, graphKeys.root)
}
