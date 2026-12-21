/**
 * Zero-setup, anonymous visit counters (no cookies, no personal data, no accounts).
 * Counts are stored by the free abacus counter service under a fixed namespace and can be viewed at /stats.
 * Counters are public by nature: treat them as indicative, not audited.
 */
const BASE = 'https://abacus.jasoncameron.dev'
export const NS = 'catalitai-prodman-7c2e91'

export const PAGE_KEYS: Record<string, string> = {
  '/': 'home', '/services': 'services', '/industries': 'industries', '/government-tenders': 'government', '/about': 'about', '/contact': 'contact',
}
export const REFS = ['direct', 'google', 'linkedin', 'x', 'facebook', 'github', 'other'] as const
const clean = (k: string) => k.toLowerCase().replace(/[^a-z0-9_-]/g, '-').slice(0, 40)

export function dayKey(d = new Date()) { return `d-${d.toISOString().slice(0, 10)}` }

export function trackingEnabled() {
  try {
    if (!/^https?:$/.test(location.protocol) || ['localhost', '127.0.0.1'].includes(location.hostname)) return false
    if (navigator.doNotTrack === '1') return false
    if (localStorage.getItem('notrack')) return false
    return true
  } catch { return false }
}

export function hit(key: string) {
  if (!trackingEnabled()) return
  try { void fetch(`${BASE}/hit/${NS}/${clean(key)}`, { keepalive: true, mode: 'cors' }).catch(() => {}) } catch { /* never break the site */ }
}

export async function read(key: string): Promise<number> {
  try {
    const r = await fetch(`${BASE}/get/${NS}/${clean(key)}`)
    if (!r.ok) return 0
    const j = await r.json()
    return Number(j.value) || 0
  } catch { return 0 }
}

function refBucket(): (typeof REFS)[number] {
  const r = document.referrer
  if (!r) return 'direct'
  let h = ''
  try { h = new URL(r).hostname } catch { return 'other' }
  if (h === location.hostname) return 'direct'
  if (/google\./.test(h)) return 'google'
  if (/linkedin\.|lnkd\.in/.test(h)) return 'linkedin'
  if (/(^|\.)x\.com$|twitter\.com|t\.co$/.test(h)) return 'x'
  if (/facebook\.|fb\.com/.test(h)) return 'facebook'
  if (/github\./.test(h)) return 'github'
  return 'other'
}

/** Called on every route change. Counts a page view once per page per session, plus unique visitors. */
export function pageView(path: string) {
  if (!trackingEnabled()) return
  const page = PAGE_KEYS[path.replace(/\/$/, '') || '/']
  if (!page) return
  try {
    const seen = sessionStorage.getItem('pv-seen') ?? ''
    if (seen.split(',').includes(page)) return
    sessionStorage.setItem('pv-seen', seen ? `${seen},${page}` : page)
    hit('views'); hit(`pv-${page}`); hit(dayKey())
    if (!sessionStorage.getItem('sess')) {
      sessionStorage.setItem('sess', '1')
      hit('sessions'); hit(`ref-${refBucket()}`)
      hit(/Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'dev-mobile' : 'dev-desktop')
      if (!localStorage.getItem('visitor')) { localStorage.setItem('visitor', '1'); hit('visitors') }
    }
  } catch { /* ignore */ }
}
