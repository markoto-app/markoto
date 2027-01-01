// Server state for the workspace knowledge graph, local document graph,
// extracted entities, and `[[` wikilink autocomplete targets.
import { useMutation, useQuery, useQueryCache, type QueryCache } from '@pinia/colada'
import { apiFetch } from '~/utils/api/client'
import type { GraphEntityType } from '~~/shared/types/graph'
import { invalidate } from './invalidate'

const graphKeys = {
  root: ['graph'] as const,
  workspace: (wsId: string) => [...graphKeys.root, 'workspace', wsId] as const,
  workspaceFiltered: (wsId: string, folderId: string | null, includeOrphans: boolean, includeGhosts: boolean) =>
    [...graphKeys.workspace(wsId), folderId ?? '', includeOrphans ? '1' : '0', includeGhosts ? '1' : '0'] as const,
  wikilinkTargets: (wsId: string) => [...graphKeys.root, 'targets', wsId] as const,
  document: (docId: string, depth: 1 | 2) => [...graphKeys.root, 'doc', docId, depth] as const,
  entityDossier: (wsId: string, entityId: string) => [...graphKeys.root, 'dossier', wsId, entityId] as const,
  gaps: (wsId: string) => [...graphKeys.root, 'gaps', wsId] as const,
  crossWorkspace: () => [...graphKeys.root, 'cross-workspace'] as const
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

export function useEntityDossier(
  wsId: MaybeRefOrGetter<string | null>,
  entityId: MaybeRefOrGetter<string | null>
) {
  const { loggedIn } = useUserSession()
  return useQuery(() => {
    const w = toValue(wsId)
    const e = toValue(entityId)
    return {
      key: graphKeys.entityDossier(w ?? '', e ?? ''),
      query: ({ signal }) => apiFetch('/api/workspaces/:wsId/graph/entities/:entityId', {
        path: { wsId: w ?? '', entityId: e ?? '' },
        signal
      }),
      enabled: import.meta.client && loggedIn.value && Boolean(w) && Boolean(e),
      staleTime: 5_000
    }
  })
}

export function useExtractWorkspaceEntities() {
  const cache = useQueryCache()
  return useMutation({
    mutation: (args: { workspaceId: string, docId?: string, force?: boolean }) =>
      apiFetch('/api/workspaces/:wsId/graph/extract', {
        method: 'post',
        path: { wsId: args.workspaceId },
        body: {
          ...(args.docId ? { docId: args.docId } : {}),
          ...(args.force !== undefined ? { force: args.force } : {})
        }
      }),
    onSuccess: (_res, args) => { void invalidateGraph(cache, args.workspaceId) }
  })
}

export function useUpdateGraphEntity() {
  const cache = useQueryCache()
  return useMutation({
    mutation: (args: {
      workspaceId: string
      entityId: string
      canonicalName: string
      entityType?: GraphEntityType
      aliases?: string[]
      summary?: string
      canonicalDocId?: string | null
    }) =>
      apiFetch('/api/workspaces/:wsId/graph/entities/:entityId', {
        method: 'patch',
        path: { wsId: args.workspaceId, entityId: args.entityId },
        body: {
          canonicalName: args.canonicalName,
          entityType: args.entityType,
          aliases: args.aliases,
          summary: args.summary,
          canonicalDocId: args.canonicalDocId,
          isPinned: true
        }
      }),
    onSuccess: (_res, args) => { void invalidateGraph(cache, args.workspaceId) }
  })
}

export function useMergeGraphEntities() {
  const cache = useQueryCache()
  return useMutation({
    mutation: (args: { workspaceId: string, sourceEntityId: string, targetEntityId: string }) =>
      apiFetch('/api/workspaces/:wsId/graph/entities/merge', {
        method: 'post',
        path: { wsId: args.workspaceId },
        body: {
          sourceEntityId: args.sourceEntityId,
          targetEntityId: args.targetEntityId
        }
      }),
    onSuccess: (_res, args) => { void invalidateGraph(cache, args.workspaceId) }
  })
}

export function useSplitEntityAlias() {
  const cache = useQueryCache()
  return useMutation({
    mutation: (args: { workspaceId: string, entityId: string, alias: string }) =>
      apiFetch('/api/workspaces/:wsId/graph/entities/:entityId/split', {
        method: 'post',
        path: { wsId: args.workspaceId, entityId: args.entityId },
        body: { alias: args.alias, createStandalone: true }
      }),
    onSuccess: (_res, args) => { void invalidateGraph(cache, args.workspaceId) }
  })
}

export function useResolveGhostToDoc() {
  const cache = useQueryCache()
  return useMutation({
    mutation: (args: { workspaceId: string, targetTitleNorm: string, targetDocId: string }) =>
      apiFetch('/api/workspaces/:wsId/graph/resolve-ghost', {
        method: 'post',
        path: { wsId: args.workspaceId },
        body: {
          targetTitleNorm: args.targetTitleNorm,
          targetDocId: args.targetDocId
        }
      }),
    onSuccess: (_res, args) => { void invalidateGraph(cache, args.workspaceId) }
  })
}

export function useWorkspaceGraphGaps(
  wsId: MaybeRefOrGetter<string | null>,
  enabled: MaybeRefOrGetter<boolean> = true
) {
  const { loggedIn } = useUserSession()
  return useQuery(() => {
    const id = toValue(wsId)
    const want = toValue(enabled)
    return {
      key: graphKeys.gaps(id ?? ''),
      query: ({ signal }) => apiFetch('/api/workspaces/:wsId/graph/gaps', {
        path: { wsId: id ?? '' },
        signal
      }),
      enabled: import.meta.client && loggedIn.value && Boolean(id) && want,
      staleTime: 10_000
    }
  })
}

export function useDraftEntityPage() {
  const cache = useQueryCache()
  return useMutation({
    mutation: (args: {
      workspaceId: string
      title: string
      entityId?: string | null
      folderId?: string | null
      draftWithAi?: boolean
    }) =>
      apiFetch('/api/workspaces/:wsId/graph/draft-page', {
        method: 'post',
        path: { wsId: args.workspaceId },
        body: {
          title: args.title,
          ...(args.entityId ? { entityId: args.entityId } : {}),
          ...(args.folderId ? { folderId: args.folderId } : {}),
          draftWithAi: args.draftWithAi ?? true
        }
      }),
    onSuccess: (_res, args) => { void invalidateGraph(cache, args.workspaceId) }
  })
}

export function useCrossWorkspaceGraph(enabled: MaybeRefOrGetter<boolean> = true) {
  const { loggedIn } = useUserSession()
  return useQuery(() => {
    const want = toValue(enabled)
    return {
      key: graphKeys.crossWorkspace(),
      query: ({ signal }) => apiFetch('/api/graph/cross-workspace', { signal }),
      enabled: import.meta.client && loggedIn.value && want,
      staleTime: 15_000
    }
  })
}

export function useInvalidateGraph() {
  const cache = useQueryCache()
  return (wsId?: string | null) => invalidateGraph(cache, wsId)
}

function invalidateGraph(cache: QueryCache, wsId?: string | null) {
  if (wsId) {
    return invalidate(cache, graphKeys.workspace(wsId), graphKeys.wikilinkTargets(wsId), graphKeys.root)
  }
  return invalidate(cache, graphKeys.root)
}
