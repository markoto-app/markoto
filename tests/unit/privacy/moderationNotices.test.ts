import { describe, it, expect } from 'vitest'
import {
  MODERATION_ACTIONS,
  MODERATION_RULES,
  REPORT_CATEGORIES,
  actionRestrictsContent,
  contactOptionalFor,
  docIdFromReportedLocation,
  isModerationAction,
  isModerationRule,
  isReportCategory
} from '../../../shared/config/moderation'
import { NOTICE_COPY, NOTICE_LOCALES, normaliseNoticeLocale } from '../../../server/utils/privacy/moderationNoticeCopy'
import { buildDecisionNotice, buildReceiptNotice, buildStatementOfReasons } from '../../../server/utils/privacy/moderationNotices'
import { LANGUAGE_PRESETS } from '../../../shared/languages'

// DSA notice-and-action vocabulary + the three notice texts
// (receipt Art.16(4), decision Art.16(5), statement of reasons Art.17).

describe('docIdFromReportedLocation', () => {
  it('reads the id out of a document URL or path', () => {
    expect(docIdFromReportedLocation('https://markoto.app/d/AbC_123-x')).toBe('AbC_123-x')
    expect(docIdFromReportedLocation('markoto.app/d/abc?x=1')).toBe('abc')
    expect(docIdFromReportedLocation('/d/abc#section')).toBe('abc')
    expect(docIdFromReportedLocation('  abc123  ')).toBe('abc123')
  })
  it('returns null for anything else', () => {
    expect(docIdFromReportedLocation('')).toBeNull()
    expect(docIdFromReportedLocation('https://example.com/some/page')).toBeNull()
    expect(docIdFromReportedLocation('the whole site is spam')).toBeNull()
  })
})

describe('vocabulary', () => {
  it('type guards match the lists', () => {
    for (const c of REPORT_CATEGORIES) expect(isReportCategory(c)).toBe(true)
    for (const r of MODERATION_RULES) expect(isModerationRule(r)).toBe(true)
    for (const a of MODERATION_ACTIONS) expect(isModerationAction(a)).toBe(true)
    expect(isReportCategory('nope')).toBe(false)
    expect(isModerationRule(undefined)).toBe(false)
  })
  it('contact data is optional only for CSAM reports (Art.16(2)(c))', () => {
    expect(REPORT_CATEGORIES.filter(contactOptionalFor)).toEqual(['csam'])
  })
  it('removal and restriction owe a statement of reasons, no action does not', () => {
    expect(MODERATION_ACTIONS.filter(actionRestrictsContent)).toEqual(['content_removed', 'access_restricted'])
  })
})

describe('notice copy', () => {
  it('every locale names every rule and action', () => {
    for (const locale of NOTICE_LOCALES) {
      for (const rule of MODERATION_RULES) expect(NOTICE_COPY[locale].rules[rule], `${locale}:${rule}`).toBeTruthy()
      for (const action of MODERATION_ACTIONS) expect(NOTICE_COPY[locale].actions[action], `${locale}:${action}`).toBeTruthy()
    }
  })
  it('normalises locales (region tags, unknown → en)', () => {
    expect(normaliseNoticeLocale('de-CH')).toBe('de')
    expect(normaliseNoticeLocale('ZH')).toBe('zh')
    expect(normaliseNoticeLocale('it-CH')).toBe('it')
    expect(normaliseNoticeLocale('pt')).toBe('en')
    expect(normaliseNoticeLocale(null)).toBe('en')
  })
  it('covers every UI language, so no notice falls back to English', () => {
    expect([...NOTICE_LOCALES].sort()).toEqual([...LANGUAGE_PRESETS].sort())
  })
  it('the Italian labels are Italian, not copies of the English ones', () => {
    const itCopy = NOTICE_COPY.it
    for (const rule of MODERATION_RULES) expect(itCopy.rules[rule], rule).not.toBe(NOTICE_COPY.en.rules[rule])
    for (const action of MODERATION_ACTIONS) expect(itCopy.actions[action], action).not.toBe(NOTICE_COPY.en.actions[action])
    for (const [key, label] of Object.entries(itCopy.labels)) expect(label, key).not.toBe(NOTICE_COPY.en.labels[key as keyof typeof itCopy.labels])
    expect(itCopy.rules.illegal_content).toBe('Contenuti illegali')
    // The basis text quotes the rule's label: both must read the same.
    expect(itCopy.basisText).toContain(`“${itCopy.rules.illegal_content}”`)
  })
})

describe('buildReceiptNotice', () => {
  it('quotes the reference and the reported location', () => {
    const n = buildReceiptNotice('en', { reportId: 'rep-1', contentUrl: 'https://markoto.app/d/x' })
    expect(n.subject).toContain('rep-1')
    expect(n.body).toContain('rep-1')
    expect(n.body).toContain('https://markoto.app/d/x')
  })
  it('is written in Italian for an Italian reporter', () => {
    const n = buildReceiptNotice('it', { reportId: 'rep-1', contentUrl: 'https://markoto.app/d/x' })
    expect(n.subject).toBe('Abbiamo ricevuto la tua segnalazione (rep-1)')
    expect(n.body).toContain('Ti comunicheremo la nostra decisione a questo indirizzo email.')
    expect(n.body).toContain('Riferimento: rep-1')
    expect(n.body).toContain('Contenuto segnalato: https://markoto.app/d/x')
  })
})

describe('buildDecisionNotice', () => {
  it('states the action, the rule and the reasons', () => {
    const n = buildDecisionNotice('en', {
      reportId: 'rep-2',
      contentUrl: 'https://markoto.app/d/x',
      action: 'content_removed',
      rule: 'phishing_or_fraud',
      explanation: 'The page imitated a bank login form.'
    })
    expect(n.body).toContain('The document was removed.')
    expect(n.body).toContain('Phishing, scams or fraud')
    expect(n.body).toContain('imitated a bank login form')
  })
  it('a dismissal names no rule', () => {
    const n = buildDecisionNotice('de', { reportId: 'r', contentUrl: null, action: 'no_action', rule: null, explanation: 'Kein Verstoss erkennbar.' })
    expect(n.body).toContain('nichts unternommen')
    expect(n.body).not.toContain('Regel:')
  })
  it('states the action, the rule and the reasons in Italian', () => {
    const n = buildDecisionNotice('it', {
      reportId: 'rep-2',
      contentUrl: 'https://markoto.app/d/x',
      action: 'access_restricted',
      rule: 'phishing_or_fraud',
      explanation: 'La pagina imitava il modulo di accesso di una banca.'
    })
    expect(n.subject).toBe('Decisione sulla tua segnalazione (rep-2)')
    expect(n.body).toContain('Decisione: L\'accesso al documento è stato limitato')
    expect(n.body).toContain('Regola: Phishing, truffe o frodi')
    expect(n.body).toContain('Motivi: La pagina imitava il modulo di accesso di una banca.')
    const dismissal = buildDecisionNotice('it', { reportId: 'r', contentUrl: null, action: 'no_action', rule: null, explanation: 'Nessuna violazione.' })
    expect(dismissal.body).toContain('non abbiamo adottato alcun provvedimento')
    expect(dismissal.body).not.toContain('Regola:')
  })
})

describe('buildStatementOfReasons (DSA Art.17(3))', () => {
  const input = {
    reportId: 'rep-3',
    documentUrl: 'https://markoto.app/d/abc',
    documentTitle: 'Totally a bank',
    action: 'access_restricted' as const,
    rule: 'phishing_or_fraud' as const,
    explanation: 'Login form collecting bank credentials.',
    decidedAt: new Date(Date.UTC(2026, 10, 3)),
    contact: 'abuse@example.org'
  }

  it('contains every Art.17(3) element', () => {
    const { body } = buildStatementOfReasons('en', input)
    expect(body).toContain('Access to the document was restricted') // (a) what was done
    expect(body).toContain('worldwide') // (a) territorial scope
    expect(body).toContain('based on a report') // (b) notice-based
    expect(body).toContain('A person reviewed') // (c) no automated means
    expect(body).toContain('Phishing, scams or fraud') // (d/e) ground
    expect(body).toContain('Login form collecting bank credentials.') // facts
    expect(body).toContain('abuse@example.org') // (f) redress: internal complaint
    expect(body).toContain('out-of-court') // (f) redress: ODS + court
    expect(body).toContain('2026-11-03')
    expect(body).toContain('rep-3')
  })

  it('falls back to a generic redress line without a contact address', () => {
    const { body } = buildStatementOfReasons('en', { ...input, contact: null })
    expect(body).toContain('contact the operator of this service')
  })

  it('contains every Art.17(3) element in Italian', () => {
    const { subject, body } = buildStatementOfReasons('it', input)
    expect(subject).toBe('Abbiamo rimosso uno dei tuoi documenti su markoto o ne abbiamo limitato l\'accesso')
    expect(body).toContain('L\'accesso al documento è stato limitato') // (a) what was done
    expect(body).toContain('in tutto il mondo') // (a) territorial scope
    expect(body).toContain('si basa su una segnalazione') // (b) notice-based
    expect(body).toContain('Una persona ha esaminato') // (c) no automated means
    expect(body).toContain('Phishing, truffe o frodi') // (d/e) ground
    expect(body).toContain('abuse@example.org') // (f) redress: internal complaint
    expect(body).toContain('entro 6 mesi')
    expect(body).toContain('risoluzione extragiudiziale delle controversie') // (f) redress: ODS + court
    expect(body).toContain('autorità giudiziaria')
    expect(buildStatementOfReasons('it', { ...input, contact: null }).body).toContain('contatta il gestore di questo servizio')
  })

  it('is localised for every notice locale', () => {
    const bodies = NOTICE_LOCALES.map(l => buildStatementOfReasons(l, input).body)
    expect(new Set(bodies).size).toBe(NOTICE_LOCALES.length)
    for (const body of bodies) expect(body).toContain('abuse@example.org')
  })
})
