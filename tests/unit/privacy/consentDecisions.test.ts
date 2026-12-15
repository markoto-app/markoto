import { describe, expect, it } from 'vitest'
import { CONSENT_PURPOSES, OPTIONAL_CONSENT_PURPOSES } from '../../../server/utils/privacy/consentDecisions'

describe('consent purposes', () => {
  it('records only essential storage: no analytics or session replay is loaded anywhere', () => {
    expect(CONSENT_PURPOSES).toEqual(['essential'])
  })

  it('has nothing a visitor must be prompted for (so there is no cookie banner)', () => {
    expect(OPTIONAL_CONSENT_PURPOSES).toEqual([])
  })
})
