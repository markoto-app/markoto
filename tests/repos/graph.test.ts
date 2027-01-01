import { beforeEach, describe, expect, it } from 'vitest'
import { resetDb, testDb } from '../integration/setup/db'
import { createDoc as seedDoc, createUser, createWorkspace } from '../integration/setup/fixtures'
import { docAs, wsAs } from '../helpers/access'
import {
  getDocumentNeighborhood,
  getWorkspaceGraph,
  listWikilinkTargets,
  reconcileWorkspaceLinksForDoc,
  syncDocumentLinks
} from '../../server/repos/graph'

describe('graph repo', () => {
  beforeEach(async () => {
    await resetDb()
  })

  it('indexes wikilinks, resolves targets, tracks ghosts and orphans, and reconciles on create/rename', async () => {
    const owner = await createUser()
    const ws = await createWorkspace(owner.id)
    const docA = await seedDoc({ ownerId: owner.id, workspaceId: ws.workspaceId, title: 'Overview' })
    const docB = await seedDoc({ ownerId: owner.id, workspaceId: ws.workspaceId, title: 'Architecture' })
    const orphan = await seedDoc({ ownerId: owner.id, workspaceId: ws.workspaceId, title: 'Scratchpad' })

    await syncDocumentLinks(docAs(docA.docId, owner.id), {
      title: 'Overview',
      body: 'See [[Architecture]] and [[Missing Spec|the spec]] for context.',
      yjsId: 1
    })

    const graph1 = await getWorkspaceGraph(wsAs(ws.workspaceId, owner.id))
    expect(graph1.stats).toEqual({
      docCount: 3,
      linkCount: 1,
      contextLinkCount: 0,
      orphanCount: 1,
      ghostCount: 1
    })
    expect(graph1.ghostNodes[0]?.title).toBe('Missing Spec')
    expect(graph1.nodes.find(n => n.docId === orphan.docId)?.isOrphan).toBe(true)

    // Creating a document matching the ghost title reconciles the incoming link.
    const docC = await seedDoc({ ownerId: owner.id, workspaceId: ws.workspaceId, title: 'Missing Spec' })
    await reconcileWorkspaceLinksForDoc(docAs(docC.docId, owner.id), 'Missing Spec')

    const graph2 = await getWorkspaceGraph(wsAs(ws.workspaceId, owner.id))
    expect(graph2.stats.ghostCount).toBe(0)
    expect(graph2.stats.linkCount).toBe(2)

    // 1-hop neighborhood of docB sees docA as a backlink.
    const nb = await getDocumentNeighborhood(docAs(docB.docId, owner.id), { depth: 1 })
    expect(nb.backlinks.map(b => b.docId)).toEqual([docA.docId])

    // Wikilink targets include all 4 workspace documents.
    const targets = await listWikilinkTargets(wsAs(ws.workspaceId, owner.id))
    expect(targets.map(t => t.title)).toEqual(['Architecture', 'Missing Spec', 'Overview', 'Scratchpad'])
  })

  it('enforces guest isolation in getDocumentNeighborhood', async () => {
    const owner = await createUser()
    const guest = await createUser()
    const ws = await createWorkspace(owner.id)
    await testDb().query(
      'INSERT INTO workspace_members (workspace_id, user_id, role) VALUES ($1, $2, $3)',
      [ws.workspaceId, guest.id, 'guest']
    )

    const sharedDoc = await seedDoc({ ownerId: owner.id, workspaceId: ws.workspaceId, title: 'Shared Brief' })
    await seedDoc({ ownerId: owner.id, workspaceId: ws.workspaceId, title: 'Secret Board Notes' })

    await testDb().query(
      'INSERT INTO document_shares (doc_id, user_id, access) VALUES ($1, $2, $3)',
      [sharedDoc.docId, guest.id, 'view']
    )

    await syncDocumentLinks(docAs(sharedDoc.docId, owner.id), {
      title: 'Shared Brief',
      body: 'Links to [[Secret Board Notes]] and [[Uncreated Topic]].',
      yjsId: 1
    })

    const guestNb = await getDocumentNeighborhood(docAs(sharedDoc.docId, guest.id), { depth: 2 })
    // Guest must never see the unshared document in nodes or outgoingLinks.
    expect(guestNb.nodes.map(n => n.docId)).toEqual([sharedDoc.docId])
    expect(guestNb.outgoingLinks).toEqual([])
    expect(guestNb.backlinks).toEqual([])
  })
})
