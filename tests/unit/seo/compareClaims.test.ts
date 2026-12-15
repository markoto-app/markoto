import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { parse as parseYaml } from 'yaml'
import {
  COMPARE_MAX_AGE_MONTHS,
  compareClaims,
  compareDisplayStrings,
  compareSources,
  compareTable,
  formatCheckedDate,
  isStaleCheck,
  localizeCompareData,
  oldestCheck,
  parseCheckedDate,
  type CompareClaim,
  type CompareData,
  type CompareRow,
  type CompareString
} from '../../../shared/seo/compare'
import { PREFIXED_MARKETING_LOCALES } from '../../../shared/seo/marketing'

// Comparison pages (/compare/<slug>): every competitor fact lives in
// content/compare/<slug>.yml with its source and the day it was checked.
// This suite fails once any check is older than nine months, so stale
// facts get re-verified at their source instead of quietly rotting.
//
// A translated page (/de/compare/<slug>) takes its table texts from
// content/compare/<locale>/<slug>.yml: pairs of an English text and its
// translation, nothing else. The suite fails when a text has no
// translation or a pair names a text the English file no longer has, so a
// translated table can neither show English nor keep an outdated value.

const ROOT = join(__dirname, '..', '..', '..')
const DATA_DIR = join(ROOT, 'content', 'compare')
const MARKETING_DIR = join(ROOT, 'content', 'marketing')
const PAGES_DIR = join(MARKETING_DIR, 'en', 'compare')

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function toClaim(value: unknown, where: string): CompareClaim {
  if (!isRecord(value)) throw new Error(`${where}: not an object`)
  const v = value.value
  if (typeof v !== 'boolean' && typeof v !== 'string') throw new Error(`${where}.value: boolean or string`)
  if (typeof value.source !== 'string') throw new Error(`${where}.source: string`)
  if (typeof value.checked !== 'string') throw new Error(`${where}.checked: quoted YYYY-MM-DD string`)
  return { value: v, source: value.source, checked: value.checked }
}

function toRow(value: unknown, where: string): CompareRow {
  if (!isRecord(value) || typeof value.feature !== 'string') throw new Error(`${where}: needs a feature`)
  const note = value.note
  if (note !== undefined && typeof note !== 'string') throw new Error(`${where}.note: string`)
  return {
    feature: value.feature,
    ...(typeof note === 'string' ? { note } : {}),
    markoto: toClaim(value.markoto, `${where}.markoto`),
    competitor: toClaim(value.competitor, `${where}.competitor`)
  }
}

function loadData(slug: string): CompareData {
  const raw: unknown = parseYaml(readFileSync(join(DATA_DIR, `${slug}.yml`), 'utf8'))
  if (!isRecord(raw) || typeof raw.name !== 'string' || !Array.isArray(raw.rows)) {
    throw new Error(`${slug}.yml: needs name + rows`)
  }
  return { name: raw.name, rows: raw.rows.map((row, i) => toRow(row, `${slug}.yml rows[${i}]`)) }
}

/** The pairs of a translation file; throws on anything but `strings: [{ en, text }]`. */
function loadStrings(locale: string, slug: string): CompareString[] {
  const where = `${locale}/${slug}.yml`
  const raw: unknown = parseYaml(readFileSync(join(DATA_DIR, locale, `${slug}.yml`), 'utf8'))
  if (!isRecord(raw) || !Array.isArray(raw.strings)) throw new Error(`${where}: needs strings`)
  // Facts (name, rows, sources, check dates) belong to the English file alone.
  if (Object.keys(raw).length !== 1) throw new Error(`${where}: only \`strings\` is allowed`)
  return raw.strings.map((entry: unknown, i) => {
    if (!isRecord(entry) || typeof entry.en !== 'string' || typeof entry.text !== 'string') {
      throw new Error(`${where} strings[${i}]: needs en + text`)
    }
    if (Object.keys(entry).length !== 2) throw new Error(`${where} strings[${i}]: only en + text are allowed`)
    return { en: entry.en, text: entry.text }
  })
}

/** `##` headings of a page, in order. */
function sections(text: string): string[] {
  return [...text.matchAll(/^## .+$/gm)].map(m => m[0])
}

/** A markoto source: a docs/legal page that exists, or a file in this repository. */
function markotoSourceExists(source: string): boolean {
  if (source.startsWith('/docs/')) {
    const rel = source.slice('/docs/'.length)
    return existsSync(join(ROOT, 'content', 'docs', `${rel}.md`)) || existsSync(join(ROOT, 'content', 'docs', rel, 'index.md'))
  }
  if (source.startsWith('/legal/')) {
    return existsSync(join(ROOT, 'content', 'legal', source.slice('/legal/'.length), 'en.md'))
  }
  if (source.startsWith('/')) return false
  return existsSync(join(ROOT, source))
}

const slugs = readdirSync(DATA_DIR).filter(f => f.endsWith('.yml')).map(f => f.slice(0, -'.yml'.length))
/** Languages with translated table texts: the folders of content/compare. */
const stringLocales = readdirSync(DATA_DIR).filter(f => statSync(join(DATA_DIR, f)).isDirectory())

describe('check dates', () => {
  const today = new Date('2026-11-04T12:00:00Z')

  it('parses strict YYYY-MM-DD only', () => {
    expect(parseCheckedDate('2026-11-04')?.toISOString()).toBe('2026-11-04T00:00:00.000Z')
    expect(parseCheckedDate('2026-02-30')).toBeNull()
    expect(parseCheckedDate('4 Nov 2026')).toBeNull()
  })

  it(`counts a check older than ${COMPARE_MAX_AGE_MONTHS} months as stale`, () => {
    expect(isStaleCheck('2026-11-04', today)).toBe(false)
    expect(isStaleCheck('2026-02-04', today)).toBe(false)
    expect(isStaleCheck('2026-02-03', today)).toBe(true)
    expect(isStaleCheck('not a date', today)).toBe(true)
  })

  it('writes dates out per locale', () => {
    expect(formatCheckedDate('2026-11-04', 'en')).toBe('November 4, 2026')
    expect(formatCheckedDate('bad', 'en')).toBe('bad')
  })
})

describe('table + sources helpers', () => {
  const data: CompareData = {
    name: 'Other',
    rows: [
      { feature: 'A', note: 'n', markoto: { value: true, source: '/docs/x', checked: '2026-10-01' }, competitor: { value: 'Paid', source: 'https://example.com/p/', checked: '2026-11-01' } },
      { feature: 'B', markoto: { value: false, source: 'LICENSE', checked: '2026-11-02' }, competitor: { value: false, source: 'https://example.com/p/', checked: '2026-11-03' } }
    ]
  }

  it('puts markoto first and keeps notes', () => {
    expect(compareTable(data)).toEqual({
      columns: ['markoto', 'Other'],
      rows: [
        { label: 'A', note: 'n', values: [true, 'Paid'] },
        { label: 'B', values: [false, false] }
      ]
    })
  })

  it('lists each source once; repo paths are not links', () => {
    expect(compareSources(data)).toEqual({
      competitor: [{ href: 'https://example.com/p/', label: 'example.com/p', external: true }],
      markoto: [
        { href: '/docs/x', label: '/docs/x', external: false },
        { href: null, label: 'LICENSE', external: false }
      ]
    })
  })

  it('reports the oldest check', () => {
    expect(oldestCheck(data)).toBe('2026-10-01')
  })

  it('lists the texts a translation covers: labels, notes and text values, each once, in table order', () => {
    expect(compareDisplayStrings(data)).toEqual(['A', 'n', 'Paid', 'B'])
  })

  it('translates texts only: yes/no values, sources, check dates and the name stay', () => {
    const translated = localizeCompareData(data, [
      { en: 'A', text: 'A-de' },
      { en: 'n', text: 'n-de' },
      { en: 'Paid', text: 'Bezahlt' }
    ])
    expect(translated).toEqual({
      name: 'Other',
      rows: [
        { feature: 'A-de', note: 'n-de', markoto: { value: true, source: '/docs/x', checked: '2026-10-01' }, competitor: { value: 'Bezahlt', source: 'https://example.com/p/', checked: '2026-11-01' } },
        // No pair for "B": the English text stays (the data test below fails for a real file).
        { feature: 'B', markoto: { value: false, source: 'LICENSE', checked: '2026-11-02' }, competitor: { value: false, source: 'https://example.com/p/', checked: '2026-11-03' } }
      ]
    })
  })
})

describe('claim data (content/compare/*.yml)', () => {
  it('finds every comparison', () => {
    expect(slugs).toEqual(expect.arrayContaining(['hackmd', 'hedgedoc', 'overleaf', 'google-docs', 'obsidian', 'typora', 'typst']))
  })

  for (const slug of slugs) {
    describe(`${slug}`, () => {
      const data = loadData(slug)

      it('has rows with unique features', () => {
        expect(data.rows.length).toBeGreaterThanOrEqual(5)
        expect(new Set(data.rows.map(r => r.feature)).size).toBe(data.rows.length)
      })

      it(`every claim was checked in the last ${COMPARE_MAX_AGE_MONTHS} months, re-verify at the source, then update \`checked\``, () => {
        const today = new Date()
        for (const claim of compareClaims(data)) {
          expect(parseCheckedDate(claim.checked), `${claim.source}: ${claim.checked}`).not.toBeNull()
          expect(isStaleCheck(claim.checked, today), `stale: ${String(claim.value)} (${claim.source}, checked ${claim.checked})`).toBe(false)
        }
      })

      it('competitor sources are https URLs', () => {
        for (const row of data.rows) {
          expect(() => new URL(row.competitor.source), row.feature).not.toThrow()
          expect(row.competitor.source, row.feature).toMatch(/^https:\/\//)
        }
      })

      it('markoto sources point at an existing docs page or repository file', () => {
        for (const row of data.rows) {
          expect(markotoSourceExists(row.markoto.source), `${row.feature}: ${row.markoto.source}`).toBe(true)
        }
      })

      it('has a page that renders its table and keeps its sources in a comment', () => {
        const page = readFileSync(join(PAGES_DIR, `${slug}.md`), 'utf8')
        expect(page).toContain(`::compare-facts{competitor="${slug}"}`)
        // The source list is for our own fact checks, not for readers: it
        // stays in the page source, inside an HTML comment.
        expect(page).toContain(`::compare-note{competitor="${slug}"}`)
        expect(page).toMatch(new RegExp(`<!--[^]*?::compare-sources\\{competitor="${slug}"\\}[^]*?-->`))
        expect(page).toContain(`## Where ${data.name} is better`)
        expect(page).toMatch(/^navGroup: compare$/m)
      })
    })
  }

  it('the hub links every comparison page', () => {
    const hub = readFileSync(join(PAGES_DIR, 'index.md'), 'utf8')
    for (const slug of slugs) expect(hub).toContain(`](/compare/${slug})`)
  })
})

describe('translated table texts (content/compare/<locale>/*.yml)', () => {
  it('finds the German texts', () => {
    expect(stringLocales).toContain('de')
  })

  it('only marketing languages have a folder', () => {
    for (const locale of stringLocales) expect(PREFIXED_MARKETING_LOCALES, locale).toContain(locale)
  })

  for (const locale of stringLocales) {
    const files = readdirSync(join(DATA_DIR, locale)).filter(f => f.endsWith('.yml')).map(f => f.slice(0, -'.yml'.length))

    for (const slug of files) {
      describe(`${locale}/${slug}`, () => {
        it('translates an existing comparison', () => {
          expect(slugs).toContain(slug)
        })
        if (!slugs.includes(slug)) return

        const data = loadData(slug)
        const strings = loadStrings(locale, slug)

        it('has one pair per English text, in table order: add the missing ones, drop or re-translate the changed ones', () => {
          expect(strings.map(s => s.en)).toEqual(compareDisplayStrings(data))
        })

        it('every translation has text', () => {
          for (const s of strings) expect(s.text.trim(), s.en).not.toBe('')
        })

        it('keeps rows, order, yes/no values, sources and check dates of the English file', () => {
          const translated = localizeCompareData(data, strings)
          const facts = (d: CompareData) => d.rows.map(row => [row.markoto, row.competitor].map(c => ({
            value: typeof c.value === 'boolean' ? c.value : 'text',
            source: c.source,
            checked: c.checked
          })))
          expect(translated.name).toBe(data.name)
          expect(facts(translated)).toEqual(facts(data))
        })

        if (locale === 'de') {
          it('writes "ss", never the sharp s', () => {
            for (const s of strings) expect(s.text, s.en).not.toContain('\u00DF')
          })
        }
      })
    }
  }
})

describe('translated comparison pages (content/marketing/<locale>/compare/*.md)', () => {
  const translated = PREFIXED_MARKETING_LOCALES.flatMap((locale) => {
    const dir = join(MARKETING_DIR, locale, 'compare')
    if (!existsSync(dir)) return []
    return readdirSync(dir).filter(f => f.endsWith('.md')).map(f => ({ locale, slug: f.slice(0, -'.md'.length), text: readFileSync(join(dir, f), 'utf8') }))
  })

  it('finds the German pages', () => {
    expect(translated.filter(t => t.locale === 'de').map(t => t.slug)).toEqual(expect.arrayContaining(['index', ...slugs]))
  })

  for (const { locale, slug, text } of translated) {
    describe(`${locale}/compare/${slug}.md`, () => {
      const englishFile = join(PAGES_DIR, `${slug}.md`)

      it('has the sections of the English page, "Where <competitor> is better" included', () => {
        expect(existsSync(englishFile), `content/marketing/en/compare/${slug}.md`).toBe(true)
        expect(sections(text).length).toBe(sections(readFileSync(englishFile, 'utf8')).length)
      })

      it('never calls markoto open source', () => {
        expect(text).not.toMatch(/markoto (ist|est|es|è|is) (eine? |une? |un |an? )?open[- ]source/i)
        expect(text).not.toMatch(/open[- ]source[- ]markoto/i)
      })

      if (slug === 'index') {
        it('links every comparison page', () => {
          for (const page of slugs) expect(text).toMatch(new RegExp(`\\]\\(/(${locale}/)?compare/${page}\\)`))
        })
        return
      }

      it('has translated table texts', () => {
        expect(existsSync(join(DATA_DIR, locale, `${slug}.yml`)), `content/compare/${locale}/${slug}.yml`).toBe(true)
      })

      it('renders the table of its own comparison and keeps the sources in a comment', () => {
        expect(text).toContain(`::compare-facts{competitor="${slug}"}`)
        expect(text).toContain(`::compare-note{competitor="${slug}"}`)
        expect(text).toMatch(new RegExp(`<!--[^]*?::compare-sources\\{competitor="${slug}"\\}[^]*?-->`))
      })
    })
  }
})

describe('licence wording on comparison pages', () => {
  const files = readdirSync(PAGES_DIR).filter(f => f.endsWith('.md'))
  for (const file of files) {
    it(`${file}: never calls markoto open source`, () => {
      const text = readFileSync(join(PAGES_DIR, file), 'utf8')
      expect(text).not.toMatch(/markoto is (an )?open[- ]source/i)
      expect(text).not.toMatch(/open[- ]source markoto/i)
    })
  }
})
