import type { DateFormat, DocTheme } from '../../types/theme'
import { isIsoDate } from '../../contracts/isoDate'

export { isIsoDate }

/**
 * Locale-dependent text that ends up IN the document (cover date, the
 * `{date}` header/footer token, the TOC title, chart number formats).
 * It follows the document's language (`ymeta.language`, the Document
 * tab): not the viewer's UI language: a German report prints German
 * dates and "Inhalt" for every reader. Shared by the live preview, the
 * browser print path and the server render page so all three agree.
 */

/** Free-text language names users type into the Document tab. */
const LANGUAGE_NAMES: Record<string, string> = {
  english: 'en',
  englisch: 'en',
  anglais: 'en',
  deutsch: 'de',
  german: 'de',
  allemand: 'de',
  schwiizerdütsch: 'de-CH',
  schweizerdeutsch: 'de-CH',
  français: 'fr',
  francais: 'fr',
  french: 'fr',
  französisch: 'fr',
  español: 'es',
  espanol: 'es',
  spanish: 'es',
  italiano: 'it',
  italian: 'it',
  italienisch: 'it',
  nederlands: 'nl',
  dutch: 'nl',
  português: 'pt',
  portugues: 'pt',
  portuguese: 'pt',
  polski: 'pl',
  polish: 'pl',
  svenska: 'sv',
  swedish: 'sv',
  dansk: 'da',
  danish: 'da',
  norsk: 'nb',
  norwegian: 'nb',
  suomi: 'fi',
  finnish: 'fi',
  čeština: 'cs',
  czech: 'cs',
  romantsch: 'rm',
  rumantsch: 'rm',
  japanese: 'ja',
  日本語: 'ja',
  chinese: 'zh',
  中文: 'zh'
}

/**
 * BCP-47 tag for a stored document language: a preset/ISO code (`de`,
 * `de-CH`), a known language name (`Deutsch`, `english`) or anything else
 * (→ `en`). Never throws.
 */
export function documentLocale(language: string | null | undefined): string {
  const raw = (language ?? '').trim()
  if (!raw) return 'en'
  const named = LANGUAGE_NAMES[raw.toLowerCase()]
  if (named) return named
  if (/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(raw)) {
    try {
      const [canonical] = Intl.getCanonicalLocales(raw)
      if (canonical && Intl.DateTimeFormat.supportedLocalesOf([canonical]).length > 0) return canonical
    } catch {
      // Malformed tag: fall through to the default.
    }
  }
  return 'en'
}

/** Primary language subtag (`de-CH` → `de`). */
function primary(locale: string): string {
  return (locale.split('-')[0] ?? 'en').toLowerCase()
}

/** Sentence-case TOC heading per language. */
const TOC_TITLES: Record<string, string> = {
  en: 'Contents',
  de: 'Inhalt',
  fr: 'Sommaire',
  es: 'Índice',
  it: 'Indice',
  pt: 'Índice',
  nl: 'Inhoud',
  pl: 'Spis treści',
  sv: 'Innehåll',
  da: 'Indhold',
  nb: 'Innhold',
  no: 'Innhold',
  fi: 'Sisällys',
  cs: 'Obsah',
  rm: 'Cuntegn',
  ja: '目次',
  zh: '目录'
}

export function tocTitleFor(locale: string): string {
  return TOC_TITLES[primary(locale)] ?? 'Contents'
}

/** GitHub alert kinds (`> [!NOTE]` …), in the order of their titles below. */
export const ALERT_KINDS = ['note', 'tip', 'important', 'warning', 'caution'] as const
export type AlertKind = typeof ALERT_KINDS[number]

/** Alert titles per language, in ALERT_KINDS order. Missing languages fall back to English. */
const ALERT_TITLES: Record<string, readonly [string, string, string, string, string]> = {
  en: ['Note', 'Tip', 'Important', 'Warning', 'Caution'],
  de: ['Hinweis', 'Tipp', 'Wichtig', 'Warnung', 'Vorsicht'],
  fr: ['Remarque', 'Astuce', 'Important', 'Avertissement', 'Attention'],
  es: ['Nota', 'Consejo', 'Importante', 'Advertencia', 'Precaución'],
  it: ['Nota', 'Suggerimento', 'Importante', 'Avviso', 'Attenzione'],
  pt: ['Nota', 'Dica', 'Importante', 'Aviso', 'Cuidado'],
  nl: ['Opmerking', 'Tip', 'Belangrijk', 'Waarschuwing', 'Let op'],
  ja: ['注記', 'ヒント', '重要', '警告', '注意'],
  zh: ['注意', '提示', '重要', '警告', '小心']
}

/** The title of an alert kind in a document language ("Warning" → "Warnung" in German). */
export function alertTitleFor(kind: AlertKind, locale: string): string {
  const titles = ALERT_TITLES[primary(locale)] ?? ALERT_TITLES.en
  return titles?.[ALERT_KINDS.indexOf(kind)] ?? kind
}

const ALERT_TITLE_RE = /(<div class="markdown-alert markdown-alert-(note|tip|important|warning|caution)(?: [^"]*)?">\s*<p class="markdown-alert-title">)[^<]*(<\/p>)/g

/**
 * Rendered HTML with every alert title in the document language. The
 * Markdown renderer writes the English kind name; this swaps it, so the
 * preview, the PDF and the published page all read in the document's language.
 */
export function localizeAlertTitles(html: string, locale: string): string {
  if (!html.includes('markdown-alert-title')) return html
  return html.replace(ALERT_TITLE_RE, (_m, open: string, kind: AlertKind, close: string) => `${open}${alertTitleFor(kind, locale)}${close}`)
}

/** Caption label words per language: [table, figure]. */
const CAPTION_LABELS: Record<string, readonly [string, string]> = {
  en: ['Table', 'Figure'],
  de: ['Tabelle', 'Abbildung'],
  fr: ['Tableau', 'Figure'],
  es: ['Tabla', 'Figura'],
  it: ['Tabella', 'Figura'],
  pt: ['Tabela', 'Figura'],
  nl: ['Tabel', 'Figuur'],
  pl: ['Tabela', 'Rysunek'],
  sv: ['Tabell', 'Figur'],
  da: ['Tabel', 'Figur'],
  nb: ['Tabell', 'Figur'],
  no: ['Tabell', 'Figur'],
  fi: ['Taulukko', 'Kuva'],
  cs: ['Tabulka', 'Obrázek'],
  rm: ['Tabella', 'Figura'],
  ja: ['表', '図'],
  zh: ['表', '图']
}

/**
 * Chapter label per language: the text before and after the number
 * ("Chapter 3", "Kapitel 3", "第3章").
 */
const CHAPTER_LABELS: Record<string, readonly [string, string]> = {
  en: ['Chapter ', ''],
  de: ['Kapitel ', ''],
  fr: ['Chapitre ', ''],
  es: ['Capítulo ', ''],
  it: ['Capitolo ', ''],
  pt: ['Capítulo ', ''],
  nl: ['Hoofdstuk ', ''],
  pl: ['Rozdział ', ''],
  sv: ['Kapitel ', ''],
  da: ['Kapitel ', ''],
  nb: ['Kapittel ', ''],
  no: ['Kapittel ', ''],
  fi: ['Luku ', ''],
  cs: ['Kapitola ', ''],
  rm: ['Chapitel ', ''],
  ja: ['第', '章'],
  zh: ['第', '章']
}

export interface CaptionLabels {
  table: string
  figure: string
  separator: string
  /** Text before / after the number of a chapter label (`headings.chapterLabel`). */
  chapter: { before: string, after: string }
}

/**
 * Caption labels in the document language: the word before the number
 * (`Table` / `Tabelle`) and what follows the number (`: `; French sets a
 * no-break space before the colon), plus the chapter label.
 */
export function captionLabelsFor(locale: string): CaptionLabels {
  const lang = primary(locale)
  const [table, figure] = CAPTION_LABELS[lang] ?? ['Table', 'Figure']
  const [before, after] = CHAPTER_LABELS[lang] ?? ['Chapter ', '']
  return { table, figure, separator: lang === 'fr' ? '\u00A0: ' : ': ', chapter: { before, after } }
}

/** Today's date (local time zone) as `YYYY-MM-DD`. */
export function todayIso(now: Date = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Long date in the document language: `29 October 2026`, `29. Oktober
 * 2026`, `29 octobre 2026`, `2026年10月29日`. Plain `en` uses the
 * day-month-year order (`en-US` gives `October 29, 2026`). `format`
 * (`cover.dateFormat`): `us` = `October 29, 2026` in any language, `iso`
 * = the input. An invalid input is returned unchanged.
 */
export function formatDocumentDate(iso: string, locale: string, format: DateFormat = 'locale'): string {
  if (!isIsoDate(iso)) return iso
  if (format === 'iso') return iso
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1))
  // `us`: the US English long date (APA) whatever the document language.
  const tag = format === 'us' ? 'en-US' : locale === 'en' ? 'en-GB' : locale
  try {
    return new Intl.DateTimeFormat(tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date)
  } catch {
    return iso
  }
}

export interface DocumentTexts {
  /** BCP-47 tag of the document language. */
  locale: string
  /** Publication date `YYYY-MM-DD`: `theme.cover.date`, else today. */
  dateIso: string
  /** `dateIso` written out in the document language (cover + `{date}`). */
  date: string
  /** TOC heading in the document language. */
  tocTitle: string
  /** Caption labels ("Table" / "Figure" + separator, chapter label) in the document language. */
  captionLabels: CaptionLabels
}

/** Everything locale-dependent a render needs, from the theme + document language. */
export function documentTexts(theme: Pick<DocTheme, 'cover'>, language: string | null | undefined, now: Date = new Date()): DocumentTexts {
  const locale = documentLocale(language)
  const picked = theme.cover.date ?? ''
  const dateIso = picked && isIsoDate(picked) ? picked : todayIso(now)
  const format = theme.cover.dateFormat ?? 'locale'
  return { locale, dateIso, date: formatDocumentDate(dateIso, locale, format), tocTitle: tocTitleFor(locale), captionLabels: captionLabelsFor(locale) }
}
