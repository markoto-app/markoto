import { describe, expect, it } from 'vitest'
import {
  cosineSimilarity,
  isAcronymMatch,
  resolveEntityCandidate,
  splitSectionsWithHashes,
  trigramSimilarity,
  type ExistingEntityCandidate
} from '~~/shared/utils/graph/entityResolution'

describe('entityResolution', () => {
  it('matches BESI with BE Semiconductor Industries via acronym heuristic', () => {
    expect(isAcronymMatch('BESI', 'BE Semiconductor Industries')).toBe(true)
    expect(isAcronymMatch('BE Semiconductor Industries', 'BESI')).toBe(true)
    expect(isAcronymMatch('ASML', 'Advanced Semiconductor Materials Lithography')).toBe(true)
    expect(isAcronymMatch('EU', 'European Union')).toBe(true)
    expect(isAcronymMatch('Apple', 'Google')).toBe(false)
  })

  it('computes trigram and cosine similarities accurately', () => {
    expect(trigramSimilarity('BE Semiconductor', 'BE Semiconductor Industries')).toBeGreaterThan(0.65)
    expect(trigramSimilarity('Alpha', 'Beta')).toBeLessThan(0.3)
    expect(cosineSimilarity([1, 0, 0], [1, 0, 0])).toBeCloseTo(1)
    expect(cosineSimilarity([1, 0, 0], [0, 1, 0])).toBeCloseTo(0)
  })

  it('auto-merges BESI into existing BE Semiconductor Industries entity', () => {
    const existing: ExistingEntityCandidate[] = [{
      entityId: 'ent-besi',
      canonicalName: 'BE Semiconductor Industries',
      canonicalNameNorm: 'be semiconductor industries',
      entityType: 'organization',
      aliases: [],
      embedding: [0.9, 0.1, 0]
    }]

    const res = resolveEntityCandidate(
      { name: 'BESI', entityType: 'organization', embedding: [0.85, 0.15, 0] },
      existing,
      new Set()
    )
    expect(res.action).toBe('auto_merge')
    expect(res.targetEntityId).toBe('ent-besi')
    expect(res.reason).toBe('acronym')
  })

  it('auto-merges LatentSpace into LatentSpace Labs via suffix stripping', () => {
    const existing: ExistingEntityCandidate[] = [{
      entityId: 'ent-ls',
      canonicalName: 'LatentSpace Labs',
      canonicalNameNorm: 'latentspace labs',
      entityType: 'organization',
      aliases: [],
      embedding: null
    }]

    const res = resolveEntityCandidate(
      { name: 'LatentSpace', entityType: 'organization' },
      existing,
      new Set()
    )
    expect(res.action).toBe('auto_merge')
    expect(res.targetEntityId).toBe('ent-ls')
  })

  it('respects negative pairs when user split an alias', () => {
    const existing: ExistingEntityCandidate[] = [{
      entityId: 'ent-besi',
      canonicalName: 'BE Semiconductor Industries',
      canonicalNameNorm: 'be semiconductor industries',
      entityType: 'organization',
      aliases: [],
      embedding: [0.9, 0.1, 0]
    }]

    const res = resolveEntityCandidate(
      { name: 'BESI', entityType: 'organization', embedding: [0.9, 0.1, 0] },
      existing,
      new Set(['ent-besi:besi'])
    )
    expect(res.action).toBe('create_new')
    expect(res.targetEntityId).toBeNull()
  })

  it('splits markdown into section hashes deterministically', () => {
    const md = '# Intro\nHello\n\n## Details\nMore text\n'
    const s1 = splitSectionsWithHashes(md)
    const s2 = splitSectionsWithHashes(md.replace('More text', 'Updated text'))
    expect(s1).toHaveLength(2)
    expect(s1[0]?.hash).toBe(s2[0]?.hash)
    expect(s1[1]?.hash).not.toBe(s2[1]?.hash)
  })
})
