import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PILLARS } from '../data/pillars'
import { SERVICES } from '../data/services'

export function PillarExplorer() {
  const [i, setI] = useState(0)
  const p = PILLARS[i]
  const related = SERVICES.filter((s) => s.pillar === p.id)

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div role="tablist" aria-label="Catalit AI pillars" className="flex flex-col gap-3 lg:col-span-5">
        {PILLARS.map((x, idx) => {
          const on = idx === i
          return (
            <button
              key={x.id} role="tab" id={`tab-${x.id}`} aria-selected={on} aria-controls="pillar-panel"
              onClick={() => setI(idx)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') setI((idx + 1) % PILLARS.length)
                if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') setI((idx + PILLARS.length - 1) % PILLARS.length)
              }}
              className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition-all ${on ? 'border-transparent bg-midnight-900 text-white shadow-2xl shadow-midnight-900/20' : 'border-mist-200 bg-white hover:border-mist-500/40'}`}
            >
              <span className="eyebrow" style={{ color: on ? x.accent : '#6b7390' }}>0{idx + 1} — {x.label}</span>
              <span className={`mt-2 block font-display text-xl font-semibold ${on ? 'text-white' : 'text-ink'}`}>{x.title}</span>
              <span className={`mt-1 block text-sm ${on ? 'text-white/60' : 'text-mist-500'}`}>{x.audience}</span>
              {on && <span className="absolute inset-y-0 left-0 w-1" style={{ background: x.accent }} />}
            </button>
          )
        })}
      </div>

      <div id="pillar-panel" role="tabpanel" aria-labelledby={`tab-${p.id}`} className="noise relative overflow-hidden rounded-3xl bg-midnight-900 p-7 text-white sm:p-10 lg:col-span-7">
        <div className="absolute -right-24 -top-24 size-80 rounded-full blur-[90px]" style={{ background: p.accent, opacity: 0.35 }} aria-hidden />
        <AnimatePresence mode="wait">
          <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="relative">
            <p className="eyebrow" style={{ color: p.accent }}>{p.label}</p>
            <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">{p.title}</h3>
            <p className="mt-4 max-w-xl leading-relaxed text-white/65">{p.blurb}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {related.flatMap((s) => s.items.slice(0, 3)).slice(0, 8).map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-white/85">
                  <Check className="mt-0.5 size-4 shrink-0" style={{ color: p.accent }} aria-hidden />{c}
                </li>
              ))}
            </ul>
            <Link to={`/services#${related[0].id}`} className="group mt-9 inline-flex items-center gap-2 text-sm font-medium text-white">
              Explore {p.label.toLowerCase()} capabilities
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
