import { describe, expect, it } from 'vitest'
import { collapseHybridGraph } from '../../../shared/utils/graph/collapseHybridGraph'
import type { GraphDocNode, GraphEdge, GraphEntityNode, GraphGhostNode } from '../../../shared/types/graph'

function doc(id: string, title: string): GraphDocNode {
  return {
    id,
    docId: id,
    title,
    folderId: null,
    wordCount: 50,
    updatedAt: '2027-01-01T00:00:00Z',
    outgoingCount: 1,
    incomingCount: 1,
    isOrphan: false
  }
}

function ghost(title: string, titleNorm: string, sourceDocIds: string[]): GraphGhostNode {
  return {
    id: `ghost:${titleNorm}`,
    title,
    titleNorm,
    mentionCount: sourceDocIds.length,
    sourceDocIds
  }
}

function entity(id: string, canonicalName: string, entityType: GraphEntityNode['entityType'], aliases: string[] = []): GraphEntityNode {
  return {
    id: `entity:${id}`,
    entityId: id,
    canonicalName,
    entityType,
    color: null,
    aliases,
    summary: '',
    canonicalDocId: null,
    mentionCount: 1,
    sourceDocIds: ['d1'],
    isPinned: false
  }
}

describe('collapseHybridGraph', () => {
  it('collapses entities matching documents and ghosts matching entities into single unique nodes', () => {
    const nodes = [
      doc('d1', 'souverana'),
      doc('d2', 'LatentSpace Labs'),
      doc('d3', 'markoto')
    ]
    const ghostNodes = [
      ghost('bbv', 'bbv', ['d1']),
      ghost('Joel Barmettler', 'joel barmettler', ['d1']),
      ghost('mettler-toledo', 'mettler-toledo', ['d1'])
    ]
    const entities = [
      entity('e1', 'Souverana', 'organization'),
      entity('e2', 'LatentSpace', 'organization'),
      entity('e3', 'markoto', 'project'),
      entity('e4', 'bbv', 'organization'),
      entity('e5', 'Joel Barmettler', 'person'),
      entity('e6', 'Mettler Toledo', 'organization')
    ]
    const edges: GraphEdge[] = [
      { source: 'd1', target: 'entity:e1', kind: 'entity_mention', isGhost: false },
      { source: 'd1', target: 'entity:e2', kind: 'entity_mention', isGhost: false },
      { source: 'd1', target: 'ghost:bbv', kind: 'wikilink', isGhost: true },
      { source: 'd1', target: 'entity:e4', kind: 'entity_mention', isGhost: false },
      { source: 'd1', target: 'ghost:mettler-toledo', kind: 'wikilink', isGhost: true },
      { source: 'entity:e1', target: 'entity:e5', kind: 'entity_relation', isGhost: false, label: 'operated_by' }
    ]

    const result = collapseHybridGraph({ nodes, ghostNodes, entities, edges })

    // 3 documents remain, 0 duplicate ghosts remain, 3 unmaterialized entities remain (6 total unique nodes).
    expect(result.nodes.map(n => n.id)).toEqual(['d1', 'd2', 'd3'])
    expect(result.ghostNodes).toEqual([])
    expect(result.entities.map(e => e.canonicalName)).toEqual(['bbv', 'Joel Barmettler', 'Mettler Toledo'])

    // Self-loop d1 -> entity:e1 (collapsed to d1) is dropped; duplicates collapsed; entity_relation rewritten to d1 -> entity:e5.
    expect(result.edges.map(e => `${e.source}->${e.target}`)).toEqual([
      'd1->d2',
      'd1->entity:e4',
      'd1->entity:e6',
      'd1->entity:e5'
    ])
  })
})
