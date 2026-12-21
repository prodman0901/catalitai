import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { NS, PAGE_KEYS, REFS, dayKey, read } from '../lib/counter'

const PAGES = Object.values(PAGE_KEYS)
const days = (n: number) => Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return d })

export default function Stats() {
  const [d, setD] = useState<Record<string, number> | null>(null)
  useEffect(() => {
    try { localStorage.setItem('notrack', '1') } catch { /* ignore */ } // don't count the owner's own visits
    const keys = ['views', 'sessions', 'visitors', 'cta_click', 'chat_start', 'chat_submit', 'chat_error', 'dev-mobile', 'dev-desktop',
      ...PAGES.map((p) => `pv-${p}`), ...REFS.map((r) => `ref-${r}`), ...days(14).map((x) => dayKey(x))]
    Promise.all(keys.map(async (k) => [k, await read(k)] as const)).then((r) => setD(Object.fromEntries(r)))
  }, [])
  const v = (k: string) => d?.[k] ?? 0
  const max = (ks: string[]) => Math.max(1, ...ks.map(v))
  const cards: [string, number][] = [['Page views', v('views')], ['Sessions', v('sessions')], ['New visitors', v('visitors')], ['CTA clicks', v('cta_click')], ['Chats started', v('chat_start')], ['Chats sent', v('chat_submit')]]
  const dk = days(14)
  const Bars = ({ keys, labels }: { keys: string[]; labels: string[] }) => (
    <ul className="space-y-2.5">{keys.map((k, i) => (
      <li key={k} className="grid grid-cols-[7rem_1fr_3rem] items-center gap-3 text-sm"><span className="text-mist-600 capitalize">{labels[i]}</span>
        <span className="h-2.5 overflow-hidden rounded-full bg-mist-100"><motion.span className="block h-full rounded-full bg-gradient-to-r from-volt-500 to-ultra-500" initial={{ width: 0 }} animate={{ width: `${(v(k) / max(keys)) * 100}%` }} transition={{ duration: 0.8 }} /></span>
        <span className="text-right tabular-nums">{v(k)}</span></li>))}</ul>
  )
  return (
    <section className="min-h-screen bg-white pb-20">
      <div className="noise bg-midnight-900 pb-14 pt-32"><div className="container-x max-w-5xl">
        <p className="eyebrow text-volt-300">Stats</p>
        <h1 className="mt-3 text-4xl text-white sm:text-5xl">Site <span className="accent">analytics.</span></h1>
        <p className="mt-3 text-sm text-white/60">Anonymous counts, no cookies or personal data. Your own visits are excluded on this browser. Indicative, not audited.</p>
      </div></div>
      <div className="container-x max-w-5xl">
        {!d ? <p className="mt-12 text-mist-500">Loading…</p> : (
          <>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {cards.map(([l, n]) => <li key={l} className="rounded-2xl border border-mist-200 p-5"><p className="eyebrow text-mist-500">{l}</p><p className="mt-2 text-4xl tabular-nums">{n}</p></li>)}
            </ul>
            <div className="mt-10 rounded-3xl border border-mist-200 p-6">
              <p className="eyebrow text-mist-500">Page views · last 14 days</p>
              <div className="mt-6 flex h-44 items-end gap-1.5">
                {dk.map((x) => { const k = dayKey(x); return (
                  <div key={k} className="flex flex-1 flex-col items-center justify-end gap-1" title={`${k.slice(2)}: ${v(k)}`}>
                    <span className="text-[10px] tabular-nums text-mist-500">{v(k) || ''}</span>
                    <motion.div className="w-full rounded-t bg-gradient-to-t from-volt-600 to-ultra-500" initial={{ height: 0 }} animate={{ height: Math.max(3, (v(k) / max(dk.map(dayKey))) * 110) }} transition={{ duration: 0.7 }} />
                    <span className="text-[10px] text-mist-500">{x.getDate()}</span>
                  </div>) })}
              </div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-mist-200 p-6"><p className="eyebrow mb-5 text-mist-500">Top pages</p><Bars keys={PAGES.map((p) => `pv-${p}`)} labels={PAGES} /></div>
              <div className="rounded-3xl border border-mist-200 p-6"><p className="eyebrow mb-5 text-mist-500">Sources</p><Bars keys={REFS.map((r) => `ref-${r}`)} labels={[...REFS]} />
                <p className="eyebrow mb-3 mt-7 text-mist-500">Devices</p><Bars keys={['dev-desktop', 'dev-mobile']} labels={['desktop', 'mobile']} /></div>
            </div>
            <p className="mt-6 text-xs text-mist-500">Namespace: {NS}. Counters are public. Anyone with that name can read or add to them.</p>
          </>
        )}
      </div>
    </section>
  )
}
