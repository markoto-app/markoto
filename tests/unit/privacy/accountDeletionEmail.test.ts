import { describe, expect, it } from 'vitest'
import { buildAccountDeletionCancelledEmail, buildAccountDeletionRequestedEmail } from '../../../server/utils/email/accountDeletionEmail'
import { LANGUAGE_PRESETS } from '../../../shared/languages'

// The two account-deletion mails: in the language the request was made
// in, the day written out, and the full address of the profile page (a
// bare path is no link in a mail client).

const GRACE_UNTIL = new Date(Date.UTC(2027, 0, 13, 23, 30))

describe('buildAccountDeletionRequestedEmail', () => {
  it('names the day and puts the absolute profile address on its own line', () => {
    const { subject, body } = buildAccountDeletionRequestedEmail('en', 'https://markoto.example', GRACE_UNTIL)
    expect(subject).toBe('Your markoto account is scheduled for deletion')
    expect(body).toContain('permanently deleted on January 13, 2027.')
    expect(body.split('\n')).toContain('https://markoto.example/settings/profile')
    expect(body).not.toMatch(/(^|\s)\/settings\/profile/)
  })

  it('is written in the language of the request', () => {
    const german = buildAccountDeletionRequestedEmail('de', 'https://markoto.example', GRACE_UNTIL)
    expect(german.body).toContain('Dein Konto wird am 13. Januar 2027 dauerhaft gelöscht.')
    expect(german.subject + german.body).not.toContain('ß')
    const french = buildAccountDeletionRequestedEmail('fr', 'https://markoto.example', GRACE_UNTIL)
    expect(french.body).toContain('supprimé définitivement le 13 janvier 2027.')
    const spanish = buildAccountDeletionRequestedEmail('es', 'https://markoto.example', GRACE_UNTIL)
    expect(spanish.body).toContain('el 13 de enero de 2027.')
    const italian = buildAccountDeletionRequestedEmail('it', 'https://markoto.example', GRACE_UNTIL)
    expect(italian.body).toContain('Il tuo account sarà eliminato definitivamente il 13 gennaio 2027.')
    expect(italian.body).toContain('accedi e annulla l\'eliminazione nel tuo profilo:')
  })

  it('has its own text in every UI language', () => {
    const subjects = new Set<string>()
    const bodies = new Set<string>()
    for (const locale of LANGUAGE_PRESETS) {
      const { subject, body } = buildAccountDeletionRequestedEmail(locale, 'https://markoto.example', GRACE_UNTIL)
      subjects.add(subject)
      expect(body, locale).toContain('https://markoto.example/settings/profile')
      expect(body, locale).toContain('2027')
      expect(body, locale).not.toContain(String.fromCodePoint(0x2014))
      bodies.add(body)
    }
    expect(subjects.size).toBe(LANGUAGE_PRESETS.length)
    expect(bodies.size).toBe(LANGUAGE_PRESETS.length)
  })

  it('names the page instead of a broken link when no site URL is configured', () => {
    const { body } = buildAccountDeletionRequestedEmail('en', null, GRACE_UNTIL)
    expect(body).not.toContain('/settings/profile')
    expect(body).toContain('Settings → Profile')
    expect(buildAccountDeletionRequestedEmail('it', null, GRACE_UNTIL).body).toContain('Impostazioni → Profilo')
  })
})

describe('buildAccountDeletionCancelledEmail', () => {
  it('has its own text in every UI language', () => {
    const subjects = new Set<string>()
    const bodies = new Set<string>()
    for (const locale of LANGUAGE_PRESETS) {
      const { subject, body } = buildAccountDeletionCancelledEmail(locale)
      subjects.add(subject)
      bodies.add(body)
    }
    expect(subjects.size).toBe(LANGUAGE_PRESETS.length)
    expect(bodies.size).toBe(LANGUAGE_PRESETS.length)
  })

  it('is written in Italian for a request made in Italian', () => {
    const { subject, body } = buildAccountDeletionCancelledEmail('it')
    expect(subject).toBe('L\'eliminazione del tuo account markoto è stata annullata')
    expect(body).toBe('L\'eliminazione programmata del tuo account è stata annullata. Il tuo account resta com\'è.')
  })
})
