import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Quote } from 'lucide-react'
import { STACK, TESTIMONIALS, WORK } from '../data/proof'
import { Spotlight } from './Spotlight'

export function WorkGrid() {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {WORK.map((w) => (
        <li key={w.id}>
          <Spotlight as="a" href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`${w.name} (opens ${w.host})`}
            className="group relative flex h-full min-h-[14rem] flex-col overflow-hidden rounded-3xl border border-mist-200 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
            <div className="absolute -right-10 -top-10 size-40 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-50" style={{ background: w.color }} aria-hidden />
            <span className="relative grid size-14 place-items-center rounded-2xl text-2xl text-white" style={{ background: w.color }}>
              <span className="font-medium">{w.name[0]}</span>
            </span>
            <p className="eyebrow relative mt-6" style={{ color: w.color }}>{w.tag}</p>
            <h3 className="relative mt-1 text-2xl">{w.name}</h3>
            {'note' in w && <p className="relative mt-1 text-sm text-mist-600">{w.note}</p>}
            <span className="relative mt-auto flex items-center gap-1 pt-6 text-sm text-mist-600 group-hover:text-ink">{w.host}<ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></span>
          </Spotlight>
        </li>
      ))}
    </ul>
  )
}

export function Testimonials() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (reduce || hold) return
    const t = setInterval(() => setI((n) => (n + 1) % TESTIMONIALS.length), 7000)
    return () => clearInterval(t)
  }, [reduce, hold])
  const t = TESTIMONIALS[i]
  return (
    <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="relative min-h-[17rem] overflow-hidden rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:min-h-[15rem] sm:p-10">
        <Quote className="absolute right-6 top-6 size-12 text-white/10" aria-hidden />
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} aria-live="polite">
            <p className="eyebrow text-volt-300">{t.topic}</p>
            <blockquote className="mt-4 max-w-3xl text-lg leading-relaxed text-white/90 sm:text-xl">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-volt-500/30 text-white ring-1 ring-white/20">{t.initials}</span>
              <span><span className="block text-white">{t.name}</span><span className="block text-sm text-white/55">{t.role}</span></span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2" role="tablist" aria-label="Testimonials">
        {TESTIMONIALS.map((x, k) => (
          <button key={x.name} role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${k === i ? 'bg-white text-midnight-900' : 'text-white/60 ring-1 ring-white/15 hover:text-white'}`}>{x.name}</button>
        ))}
      </div>
    </div>
  )
}

export function StackMarquee({ dark = false }: { dark?: boolean }) {
  const row = [...STACK, ...STACK]
  return (
    <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="marquee-track flex gap-3">
        {row.map((n, k) => (
          <li key={k} aria-hidden={k >= STACK.length} className={`shrink-0 rounded-full px-5 py-2.5 text-sm ${dark ? 'bg-white/5 text-white/75 ring-1 ring-white/10' : 'bg-white text-ink ring-1 ring-mist-200'}`}>{n}</li>
        ))}
      </ul>
    </div>
  )
}
