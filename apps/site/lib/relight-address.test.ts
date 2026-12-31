import { describe, expect, it } from 'vitest'
import { relightOrigin, relightRewrites } from './relight-address.mjs'

describe('the /relight address', () => {
  it('adds nothing until an origin is named', () => {
    expect(relightRewrites(undefined)).toEqual([])
    expect(relightRewrites('  ')).toEqual([])
  })

  it('hands /relight and everything under it to the named app, keeping the path', () => {
    expect(relightRewrites('https://example.vercel.app')).toEqual([
      { source: '/relight', destination: 'https://example.vercel.app/relight' },
      { source: '/relight/:path*', destination: 'https://example.vercel.app/relight/:path*' },
    ])
    expect(relightOrigin('https://example.vercel.app/')).toBe('https://example.vercel.app')
  })

  it('refuses anything that is not a bare https origin', () => {
    for (const bad of ['http://example.vercel.app', 'example.vercel.app', 'https://example.vercel.app/relight', 'https://a:b@example.vercel.app', 'https://example.vercel.app/?x=1']) {
      expect(() => relightRewrites(bad), bad).toThrow(/DIYA_RELIGHT_ORIGIN/)
    }
  })
})
