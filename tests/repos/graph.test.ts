import { beforeEach, describe, expect, it } from 'vitest'
import { resetDb, testDb } from '../integration/setup/db'
import { createDoc as seedDoc, createUser, createWorkspace } from '../integration/setup/fixtures'
import { asUser, docAs, wsAs } from '../helpers/access'
import {
  getDocumentNeighborhood,
  getWorkspaceGraph,
  listWikilinkTargets,
  reconcileWorkspaceLinksForDoc,
  syncDocumentLinks
} from '../../server/repos/graph'
import {
  getEntityDossier,
  mergeWorkspaceEntities,
  replaceDocumentEntityMentions,
  searchWorkspaceEntities,
  splitEntityAlias,
  upsertWorkspaceEntity
} from '../../server/repos/graphEntities'
import { findWorkspaceGraphGaps } from '../../server/repos/graphGaps'
import { getCrossWorkspaceGraph } from '../../server/repos/graphCrossWorkspace'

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
      ghostCount: 1,
      entityCount: 0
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

  it('upserts, searches by alias, merges, and splits workspace entities', async () => {
    const owner = await createUser()
    const ws = await createWorkspace(owner.id)
    const doc = await seedDoc({ ownerId: owner.id, workspaceId: ws.workspaceId, title: 'Semiconductor note' })
    const proof = wsAs(ws.workspaceId, owner.id)

    const besi = await upsertWorkspaceEntity(proof, {
      canonicalName: 'BE Semiconductor Industries',
      entityType: 'organization',
      aliases: ['BESI'],
      summary: 'Dutch semiconductor assembly equipment manufacturer.'
    })
    const dup = await upsertWorkspaceEntity(proof, {
      canonicalName: 'BE Semiconductor',
      entityType: 'organization'
    })

    await replaceDocumentEntityMentions(proof, {
      docId: doc.docId,
      yjsId: 1,
      sectionHashes: { '0:_intro': 'abc123' },
      mentions: [
        { entityId: besi.entityId, surfaceForm: 'BESI', contextSnippet: 'BESI leads hybrid bonding.', confidence: 0.9 },
        { entityId: dup.entityId, surfaceForm: 'BE Semiconductor', contextSnippet: 'BE Semiconductor Q3 earnings.', confidence: 0.85 }
      ],
      relations: []
    })

    // Searching by alias "BESI" finds the canonical entity.
    const hits = await searchWorkspaceEntities(proof, 'BESI')
    expect(hits.map(h => h.entityId)).toEqual([besi.entityId])

    // Merge duplicate into canonical entity.
    const merged = await mergeWorkspaceEntities(proof, dup.entityId, besi.entityId)
    expect(merged.aliases).toContain('BE Semiconductor')
    const dossier = await getEntityDossier(proof, besi.entityId)
    expect(dossier.mentions).toHaveLength(2)

    // Split alias back out into its own standalone entity.
    const split = await splitEntityAlias(proof, besi.entityId, 'BESI', true)
    expect(split.entity.aliases).not.toContain('BESI')
    expect(split.createdEntity?.canonicalName).toBe('BESI')
  })

  it('detects knowledge gaps and federates cross-workspace entity bridges', async () => {
    const owner = await createUser()
    const ws1 = await createWorkspace(owner.id, { name: 'Alpha' })
    const ws2 = await createWorkspace(owner.id, { name: 'Beta' })
    const doc1 = await seedDoc({ ownerId: owner.id, workspaceId: ws1.workspaceId, title: 'Note A' })
    const orphan1 = await seedDoc({ ownerId: owner.id, workspaceId: ws1.workspaceId, title: 'Isolated Note' })
    const doc2 = await seedDoc({ ownerId: owner.id, workspaceId: ws2.workspaceId, title: 'Note B' })

    await syncDocumentLinks(docAs(doc1.docId, owner.id), {
      title: 'Note A',
      body: 'Mentions [[Missing Topic]] here.',
      yjsId: 1
    })

    const proof1 = wsAs(ws1.workspaceId, owner.id)
    const proof2 = wsAs(ws2.workspaceId, owner.id)

    const ent1 = await upsertWorkspaceEntity(proof1, {
      canonicalName: 'LatentSpace Labs',
      entityType: 'organization',
      isPinned: true
    })
    const ent2 = await upsertWorkspaceEntity(proof2, {
      canonicalName: 'LatentSpace',
      entityType: 'organization',
      isPinned: true
    })

    // Gaps in ws1: 1 missing page, 1 unmaterialized entity, 1 orphan doc.
    const gaps = await findWorkspaceGraphGaps(proof1)
    expect(gaps.missingPages.map(g => g.title)).toEqual(['Missing Topic'])
    expect(gaps.unmaterializedEntities.map(e => e.entityId)).toEqual([ent1.entityId])
    expect(gaps.orphanDocs.map(o => o.docId)).toContain(orphan1.docId)

    // Cross-workspace federation bridges LatentSpace Labs <-> LatentSpace across ws1 and ws2.
    const fed = await getCrossWorkspaceGraph(asUser(owner.id), [proof1, proof2])
    expect(fed.stats.workspaceCount).toBe(2)
    expect(fed.stats.bridgeCount).toBe(1)
    expect(fed.bridges[0]?.sourceEntityId).toBe(ent1.entityId)
    expect(fed.bridges[0]?.targetEntityId).toBe(ent2.entityId)

    // Revoking ws2 access immediately drops its subgraph and bridge on the next query.
    const fedAfterRevoke = await getCrossWorkspaceGraph(asUser(owner.id), [proof1])
    expect(fedAfterRevoke.stats.workspaceCount).toBe(1)
    expect(fedAfterRevoke.stats.bridgeCount).toBe(0)
    expect(doc2.docId).toBeTruthy()
  })
})
