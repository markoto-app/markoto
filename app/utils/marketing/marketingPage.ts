import {
  DEFAULT_MARKETING_LOCALE,
  isIndexableVersion,
  MARKETING_LOCALES,
  marketingContentPath,
  marketingPageKind,
  marketingRoutePath,
  parseMarketingContentPath,
  parseMarketingRoute,
  type MarketingLocale,
  type MarketingTarget
} from '~~/shared/seo/marketing'
import { localizeCompareData, type CompareData } from '~~/shared/seo/compare'
import type { Crumb } from '~~/shared/seo/structuredData'

/**
 * The marketing content item for a route path plus the language versions
 * of the same slug (for hreflang), or null when there is no such page,
 * the catch-all route (pages/[...marketing].vue) answers 404 then.
 */
export async function fetchMarketingPage(path: string) {
  const target: MarketingTarget | null = parseMarketingRoute(path)
  if (!target) return null
  const [page, versions] = await Promise.all([
    queryCollection('marketing').path(marketingContentPath(target.locale, target.slug)).first(),
    queryCollection('marketing')
      .where('path', 'IN', MARKETING_LOCALES.map(l => marketingContentPath(l, target.slug)))
      .select('path', 'reviewed')
      .all()
  ])
  return page ? { target, page, versions } : null
}

/**
 * Claim data of a comparison page (content/compare/<slug>.yml), or null
 * when there is no such file. In another language than English the table
 * texts come from content/compare/<locale>/<slug>.yml; everything else
 * (rows, yes/no values, sources, check dates) stays the English file's.
 */
export async function fetchCompareData(slug: string, locale: string = DEFAULT_MARKETING_LOCALE): Promise<CompareData | null> {
  const [item, translation] = await Promise.all([
    queryCollection('compare').where('stem', '=', `compare/${slug}`).first(),
    locale === DEFAULT_MARKETING_LOCALE
      ? Promise.resolve(null)
      : queryCollection('compareStrings').where('stem', '=', `compare/${locale}/${slug}`).first()
  ])
  if (!item) return null
  const data: CompareData = { name: item.name, rows: item.rows }
  return translation ? localizeCompareData(data, translation.strings) : data
}

/**
 * The comparison pages a hub lists (ItemList JSON-LD): indexable pages
 * of the `compare` menu in one language, in menu order, hub excluded.
 */
export async function fetchCompareHubItems(locale: MarketingLocale): Promise<Crumb[]> {
  const items = await queryCollection('marketing')
    .where('navGroup', '=', 'compare')
    .select('path', 'title', 'navLabel', 'navOrder', 'reviewed')
    .order('navOrder', 'ASC')
    .all()
  const out: Crumb[] = []
  for (const item of items) {
    const target = parseMarketingContentPath(item.path)
    if (!target || target.locale !== locale || marketingPageKind(target.slug) !== 'page') continue
    if (!isIndexableVersion(item)) continue
    out.push({ name: item.navLabel || item.title, path: marketingRoutePath(target.locale, target.slug) })
  }
  return out
}
