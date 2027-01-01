import { listStaleEntityDocs } from '../repos/graphEntities'
import { system } from '../repos/proofs'
import { indexWorkspaceEntities } from '../utils/graph/indexWorkspaceEntities'
import { defineSweeper } from '../utils/platform/defineSweeper'
import { SWEEPS } from '../config/sweeps'
import { readWorkerDefault } from '../utils/aiProviders/config'

// Background entity extraction sweeper: picks up workspace documents whose text
// settled > 60s ago and runs section-hashed LiteLLM structured extraction using
// the instance worker model (no-op when no default worker model is configured).

const BATCH = 10
const by = system('graph-entities')

export default defineSweeper({
  name: 'graph-entities-sweep',
  schedule: SWEEPS.graphEntities,
  run: async () => {
    const provider = readWorkerDefault()
    if (!provider) return undefined
    const stale = await listStaleEntityDocs(by, BATCH)
    if (stale.length === 0) return undefined

    const byWs = new Map<string, string[]>()
    for (const row of stale) {
      const list = byWs.get(row.workspaceId) ?? []
      list.push(row.docId)
      byWs.set(row.workspaceId, list)
    }

    let docsProcessed = 0
    for (const [wsId, docIds] of byWs) {
      const res = await indexWorkspaceEntities(by.workspace(wsId), { docIds })
      docsProcessed += res.docsProcessed
    }
    return docsProcessed > 0 ? { docsProcessed } : undefined
  }
})
