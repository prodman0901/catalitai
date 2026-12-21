/**
 * Optional, privacy-friendly analytics (Plausible or Umami – both cookieless).
 * Nothing loads unless VITE_ANALYTICS_PROVIDER and VITE_ANALYTICS_SRC are set.
 * Events: cta_click, chat_start, chat_submit, chat_error. Also mirrored to the built-in anonymous counters (see counter.ts, /stats).
 */
import { hit } from './counter'

type Props = Record<string, string | number | boolean>
declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Props }) => void
    umami?: { track: (event: string, props?: Props) => void }
  }
}

const provider = import.meta.env.VITE_ANALYTICS_PROVIDER as string | undefined // 'plausible' | 'umami'
const src = import.meta.env.VITE_ANALYTICS_SRC as string | undefined
const id = import.meta.env.VITE_ANALYTICS_ID as string | undefined // plausible: domain, umami: website id

export function initAnalytics() {
  if (!provider || !src || !id) return
  const s = document.createElement('script')
  s.defer = true
  s.src = src
  if (provider === 'plausible') s.setAttribute('data-domain', id)
  else if (provider === 'umami') s.setAttribute('data-website-id', id)
  document.head.appendChild(s)

  // Delegated CTA tracking: any element carrying data-cta
  document.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta]')
    if (el) track('cta_click', { label: el.dataset.cta ?? '', page: location.pathname })
  })
}

export function track(event: string, props: Props = {}) {
  hit(event)
  try {
    if (provider === 'plausible') window.plausible?.(event, { props })
    else if (provider === 'umami') window.umami?.track(event, props)
  } catch { /* analytics must never break the site */ }
}
