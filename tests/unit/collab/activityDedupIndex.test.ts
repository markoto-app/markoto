import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { getTableConfig } from 'drizzle-orm/pg-core'
import { activityLog } from '../../../server/db/schema/collab'

// One sync-server store posts an `edit`, a `title.changed` and a
// `theme.changed` row with the same `yjsDocIdAfter` when the debounce window
// held a text change, a rename and a theme change (sync-server/src/index.ts,
// `logEditActivity` + `logMetaDiffActivity`). The posts are fire-and-forget
// and race to the database. A dedup key without `action` let the first to
// commit swallow the others: the edit row went missing whenever the theme
// row won. The DB behaviour itself is pinned in tests/repos/activity.test.ts;
// this keeps the key, the migration and both ON CONFLICT targets in step.

const repoRoot = join(__dirname, '../../..')

describe('activity_log sync dedup key', () => {
  it('includes the action, so one store can log an edit, a rename and a theme change', () => {
    const index = getTableConfig(activityLog).indexes.find(i => i.config.name === 'uq_activity_doc_yjsafter')
    expect(index?.config.unique).toBe(true)
    const columns = index?.config.columns.map(c => ('name' in c ? c.name : null))
    expect(columns).toEqual(['doc_id', 'yjs_doc_id_after', 'action'])
  })

  it('the newest migration touching the index builds it with the action', () => {
    const dir = join(repoRoot, 'drizzle')
    const files = readdirSync(dir).filter(f => f.endsWith('.sql')).sort()
    const last = files.filter(f => readFileSync(join(dir, f), 'utf8').includes('CREATE UNIQUE INDEX "uq_activity_doc_yjsafter"')).at(-1)
    expect(last).toBeDefined()
    expect(readFileSync(join(dir, last!), 'utf8')).toContain('("doc_id","yjs_doc_id_after","action")')
  })

  it('both writers name the same conflict target', () => {
    const repo = readFileSync(join(repoRoot, 'server/repos/activity.ts'), 'utf8')
    expect(repo).toContain('target: [activityLog.docId, activityLog.yjsDocIdAfter, activityLog.action]')
    expect(repo).toContain('ON CONFLICT (doc_id, yjs_doc_id_after, action)')
    expect(repo).not.toMatch(/ON CONFLICT \(doc_id, yjs_doc_id_after\)/)
  })
})
