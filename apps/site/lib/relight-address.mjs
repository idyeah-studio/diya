// Relight (DIYA Pro) is a separate app that expects to live at diya13.ai/relight.
// When DIYA_RELIGHT_ORIGIN names its deployment, this site hands every /relight
// request to it, so the address in the browser stays diya13.ai. Unset, there is
// no rewrite and /relight is a 404, as it was. Read at build time: changing the
// variable needs a new deployment.

/** @param {string | undefined} value */
export function relightOrigin(value = process.env.DIYA_RELIGHT_ORIGIN) {
  const raw = (value ?? '').trim()
  if (!raw) return null
  let url
  try {
    url = new URL(raw)
  } catch {
    throw new Error('DIYA_RELIGHT_ORIGIN must be an https:// origin, such as https://example.vercel.app')
  }
  // An origin and nothing else: no path, query, credentials or plain http.
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('DIYA_RELIGHT_ORIGIN must be an https:// origin, such as https://example.vercel.app')
  }
  return url.origin
}

/** @param {string | undefined} value */
export function relightRewrites(value = process.env.DIYA_RELIGHT_ORIGIN) {
  const origin = relightOrigin(value)
  if (!origin) return []
  return [
    { source: '/relight', destination: `${origin}/relight` },
    { source: '/relight/:path*', destination: `${origin}/relight/:path*` },
  ]
}
