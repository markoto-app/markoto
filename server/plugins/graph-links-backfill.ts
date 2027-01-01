import { listUnindexedLinkDocs, syncDocumentLinks } from '../repos/graph'
import { system } from '../repos/proofs'
import { defineSweeper } from '../utils/platform/defineSweeper'
import { SWEEPS } from '../config/sweeps'

// Backfills `document_links` for workspace documents whose text already lives
// in `document_search` (for example, documents created before the graph shipped
// or saved while the migration was pending).

const BATCH = 50
const by = system('graph-links')

export default defineSweeper({
  name: 'graph-links-backfill',
  schedule: SWEEPS.graphLinksBackfill,
  run: async () => {
    const rows = await listUnindexedLinkDocs(by, BATCH)
    for (const row of rows) {
      await syncDocumentLinks(by.doc(row.docId), {
        title: row.title,
        body: row.body,
        yjsId: row.yjsId
      })
    }
    return rows.length > 0 ? { indexed: rows.length } : undefined
  }
})
