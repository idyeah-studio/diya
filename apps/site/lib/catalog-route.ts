import { isLaunched, launchNow } from './launch'
import { screenById, screenIsListed, screensPreview } from '../components/screens/screens-data'

export { screenIds } from '../components/screens/screens-data'

export const componentIds = [
  'button',
  'text-input',
  'text-area',
  'select',
  'date-picker',
  'calendar',
  'combobox',
  'choice',
  'checkbox',
  'switch',
  'slider',
  'search',
  'field',
  'link',
  'pagination',
  'tabs',
  'breadcrumbs',
  'menu',
  'tag',
  'metric',
  'rating',
  'avatar',
  'list',
  'accordion',
  'prose',
  'code-block',
  'badge',
  'alert',
  'progress',
  'spinner',
  'tooltip',
  'popover',
] as const

export const patternIds = [
  'page-header',
  'site-header',
  'side-navigation',
  'card',
  'table',
  'data-viz',
  'form',
  'wizard',
  'file-upload',
  'chatbot',
  'dialog',
  'drawer',
  'empty-state',
] as const

export type CatalogArea = 'patterns' | 'components' | 'screens' | 'skills' | 'pro' | 'motion'
export type CatalogRoute =
  | { area: 'components'; id: (typeof componentIds)[number] }
  | { area: 'patterns'; id: (typeof patternIds)[number] }
  /** The Screens gallery (`id: null`) or one screen. */
  | { area: 'screens'; id: string | null }
  | { area: 'skills' }
  | { area: 'pro' }
  /** How DIYA moves: the tokens, live, and the settings. Not an item, so the counts don't change. */
  | { area: 'motion' }
type CatalogRouteResult = CatalogRoute | { redirect: string }
type SearchParams = Record<string, string | string[] | undefined>

/**
 * Whether /explore is public: always from the launch moment, and before it
 * only in builds with DIYA_CATALOG_PREVIEW=1. Before launch, without the
 * flag, the route is a 404.
 */
export function catalogIsOpen(
  env: Record<string, string | undefined> = process.env,
  now = launchNow(env)
) {
  return env.DIYA_CATALOG_PREVIEW === '1' || isLaunched(now)
}

export function catalogArea(area: string | null | undefined): CatalogArea {
  return area === 'components' || area === 'screens' || area === 'skills' || area === 'pro' || area === 'motion' ? area : 'patterns'
}

/** api.json ids whose catalog page goes by another name, or shows them on a sibling's page. */
const apiIdPages: Record<string, string> = {
  'text-link': '/explore?area=components&component=link',
  toast: '/explore?area=components&component=alert',
  'content-state': '/explore?pattern=empty-state',
}

/**
 * Explicit areas take precedence over stale selectors from another area.
 * `env` decides which screens are listed: screens still being built open
 * only in preview builds (DIYA_CATALOG_PREVIEW=1).
 */
export function resolveCatalogRoute(
  params: SearchParams,
  env: Record<string, string | undefined> = process.env
): CatalogRouteResult {
  if (Array.isArray(params.area)) return { redirect: '/explore' }
  // Plain /explore opens Components, the first pill. An old link that names only a pattern still opens Patterns.
  const area = params.area === undefined && params.pattern === undefined ? 'components' : catalogArea(params.area)
  // The Relight page's address before it was neutral; shared links still land.
  if (params.area === 'rebuild') return { redirect: '/explore?area=pro' }
  if (params.area && !['components', 'patterns', 'screens', 'skills', 'pro', 'motion'].includes(params.area))
    return { redirect: '/explore' }
  if (area === 'skills' || area === 'pro' || area === 'motion') return { area }

  if (area === 'screens') {
    if (params.screen === undefined) return { area, id: null }
    const screen = typeof params.screen === 'string' ? screenById(params.screen) : undefined
    return screen && screenIsListed(screen, screensPreview(env)) ? { area, id: screen.id } : { redirect: '/explore?area=screens' }
  }

  const apiId = area === 'components' ? params.component : params.pattern
  if (typeof apiId === 'string' && Object.hasOwn(apiIdPages, apiId)) return { redirect: apiIdPages[apiId] }

  if (area === 'components') {
    if (params.component === 'dialog') return { redirect: '/explore?pattern=dialog' }
    if (params.component === undefined) return { area, id: 'button' }
    const id = componentIds.find((id) => id === params.component)
    return id ? { area, id } : { redirect: '/explore?area=components' }
  }

  // Preserve old links that moved Dialog into Patterns and retired Filter Bar.
  if (!params.area && params.component === 'dialog') return { redirect: '/explore?pattern=dialog' }
  if (params.pattern === 'filter-bar') return { redirect: '/explore?area=patterns' }
  if (params.pattern === undefined) return { area, id: 'page-header' }
  const id = patternIds.find((id) => id === params.pattern)
  return id ? { area, id } : { redirect: '/explore?area=patterns' }
}
