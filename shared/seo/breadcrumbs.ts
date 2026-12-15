// Breadcrumb trails of the public pages, for the BreadcrumbList JSON-LD
// (shared/seo/structuredData.ts) and the visible docs breadcrumb. Every
// trail starts at the home page and ends at the page itself. Pure.

import type { Crumb } from './structuredData'
import { trimTrailingSlashes } from '../utils/trimTrailingSlashes'
import { docsSectionTitle } from '../docs/docsSections'

const HOME_CRUMB: Crumb = Object.freeze({ name: 'Home', path: '/' })
const DOCS_CRUMB_NAME = 'Docs'

/** `getting-started` → `Getting started` (sentence case, like the docs sidebar). */
export function slugLabel(segment: string): string {
  const words = segment.replaceAll('-', ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

function trimPath(path: string): string {
  const pathname = path.split(/[?#]/)[0] ?? ''
  const trimmed = trimTrailingSlashes(pathname)
  return trimmed || '/'
}

/**
 * `/docs/writing/tables` → Home › Docs › Write › <page title>. The folder
 * crumb is the section's title (shared/docs/docsSections.ts; the slug
 * label for an unknown folder), the last one is the page's own title.
 * `/docs` → Home › <title>.
 */
export function docsBreadcrumbs(path: string, pageTitle: string): Crumb[] {
  const parts = trimPath(path).split('/').filter(Boolean)
  const trail: Crumb[] = [HOME_CRUMB]
  if (parts.length <= 1) return [...trail, { name: pageTitle, path: '/docs' }]
  trail.push({ name: DOCS_CRUMB_NAME, path: '/docs' })
  for (let i = 1; i < parts.length; i++) {
    const segment = parts[i] ?? ''
    const crumbPath = `/${parts.slice(0, i + 1).join('/')}`
    trail.push({ name: i === parts.length - 1 ? pageTitle : (i === 1 ? docsSectionTitle(segment) : null) ?? slugLabel(segment), path: crumbPath })
  }
  return trail
}

/**
 * Home › <page>: pages without a hub (pricing, use cases, legal). A page
 * with language versions passes its language's home (`/de`, named in that
 * language), so the trail stays inside one language.
 */
export function pageBreadcrumbs(path: string, pageTitle: string, home: Crumb = HOME_CRUMB): Crumb[] {
  return [home, { name: pageTitle, path: trimPath(path) }]
}

/** Home › <hub> › <page>: a page listed by a hub (comparisons under /compare). */
export function hubBreadcrumbs(hub: Crumb, path: string, pageTitle: string, home: Crumb = HOME_CRUMB): Crumb[] {
  return [home, hub, { name: pageTitle, path: trimPath(path) }]
}
