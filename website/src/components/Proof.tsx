import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2, Database, Globe, Quote, Smartphone } from 'lucide-react'
import { TESTIMONIALS, WORK } from '../data/proof'
import { Spotlight } from './Spotlight'

/** Generic animated visual per project type (no claims about the product itself). */
function WorkArt({ id, color }: { id: string; color: string }) {
  const reduce = useReducedMotion()
  const pulse = (d: number) => reduce ? {} : { animate: { opacity: [0.35, 1, 0.35] }, transition: { duration: 2.4, repeat: Infinity, delay: d } }
  if (id === 'anaflux') {
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full" aria-hidden>
        <rect x="14" y="30" width="78" height="60" rx="12" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.3)" />
        <text x="53" y="64" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="Geist Mono Variable, monospace">Anaplan</text>
        <rect x="228" y="30" width="78" height="60" rx="12" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.3)" />
        <text x="267" y="64" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="Geist Mono Variable, monospace">Fluence</text>
        <rect x="124" y="42" width="72" height="36" rx="18" fill={`${color}44`} stroke={color} strokeWidth="2" />
        <text x="160" y="64" textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff" fontFamily="Geist Mono Variable, monospace">ETL</text>
        <path d="M92 60 H124 M196 60 H228" stroke={color} strokeWidth="2" strokeDasharray="3 5" />
        {!reduce && [0, 0.7, 1.4].map((b) => (
          <g key={b}>
            <circle r="3.5" fill="#fff"><animateMotion dur="2.1s" begin={`${b}s`} repeatCount="indefinite" path="M92 60 H124" /></circle>
            <circle r="3.5" fill="#fff"><animateMotion dur="2.1s" begin={`${b + 0.9}s`} repeatCount="indefinite" path="M196 60 H228" /></circle>
          </g>
        ))}
      </svg>
    )
  }
  const alt = id === 'scan2fit'
  return (
    <svg viewBox="0 0 320 120" className="h-full w-full" aria-hidden>
      <rect x="50" y="10" width="220" height="120" rx="12" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.3)" />
      <rect x="50" y="10" width="220" height="18" rx="12" fill="rgba(255,255,255,.1)" />
      {[0, 1, 2].map((k) => <circle key={k} cx={63 + k * 10} cy="19" r="2.5" fill="#fff" fillOpacity=".5" />)}
      <motion.rect x="64" y="38" width={alt ? 60 : 92} height="40" rx="8" fill={`${color}55`} stroke={color} {...pulse(0)} />
      <motion.rect x={alt ? 132 : 164} y="38" width={alt ? 124 : 92} height="10" rx="5" fill="#fff" fillOpacity=".25" {...pulse(0.4)} />
      <motion.rect x={alt ? 132 : 164} y="56" width={alt ? 90 : 64} height="8" rx="4" fill="#fff" fillOpacity=".18" {...pulse(0.8)} />
      <motion.rect x={alt ? 132 : 164} y="70" width={alt ? 70 : 78} height="8" rx="4" fill="#fff" fillOpacity=".18" {...pulse(1.2)} />
      {[0, 1, 2].map((k) => <motion.rect key={k} x={64 + k * 66} y="88" width="58" height="24" rx="7" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.2)" {...pulse(0.3 * k)} />)}
      {!reduce && <motion.rect x="56" y="30" width="208" height="2" fill={color} animate={{ y: [30, 118, 30] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} opacity=".7" />}
    </svg>
  )
}

export function WorkGrid() {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {WORK.map((w) => (
        <li key={w.id}>
          <Spotlight as="a" tilt href={w.url} target="_blank" rel="noopener noreferrer" aria-label={`${w.name} (opens ${w.host})`}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-midnight-900 text-white ring-1 ring-black/5 transition-shadow hover:shadow-2xl">
            <div className="relative h-44 overflow-hidden" style={{ background: `linear-gradient(135deg, ${w.color}55, #0b1030 70%)` }}>
              <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:28px_28px]" aria-hidden />
              <div className="absolute inset-0 p-5 transition-transform duration-500 group-hover:scale-105"><WorkArt id={w.id} color={w.color} /></div>
              <span className="eyebrow absolute left-5 top-4 rounded-full bg-black/30 px-2.5 py-1 text-white/80 backdrop-blur">{w.tag}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-2xl">{w.name}</h3>
              {'note' in w && <p className="mt-1 text-sm text-white/60">{w.note}</p>}
              <span className="mt-auto flex items-center justify-between pt-6 text-sm text-white/60 group-hover:text-white">
                {w.host}
                <span className="grid size-9 place-items-center rounded-full ring-1 ring-white/20 transition-all group-hover:bg-white group-hover:text-midnight-900"><ArrowUpRight className="size-4" aria-hidden /></span>
              </span>
            </div>
          </Spotlight>
        </li>
      ))}
    </ul>
  )
}

const TOPIC_ICON = [Globe, Smartphone, Database, Code2]
const MS = 7000

export function Testimonials() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  useEffect(() => {
    if (reduce || hold) return
    const t = setTimeout(() => setI((n) => (n + 1) % TESTIMONIALS.length), MS)
    return () => clearTimeout(t)
  }, [reduce, hold, i])
  const t = TESTIMONIALS[i]
  const Icon = TOPIC_ICON[i]
  return (
    <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/[.03] ring-1 ring-white/15">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-volt-500/30 blur-[100px]" aria-hidden />
        <div className="absolute -bottom-24 right-0 size-72 rounded-full bg-ultra-600/30 blur-[100px]" aria-hidden />
        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <AnimatePresence mode="wait">
            <motion.figure key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.4 }} aria-live="polite" className="min-h-[15rem]">
              <Quote className="size-10 text-volt-300" aria-hidden />
              <blockquote className="mt-4 max-w-3xl text-lg leading-relaxed text-white sm:text-2xl sm:leading-snug">{t.quote}</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-volt-400 to-ultra-500 text-lg text-white">{t.initials}</span>
                <span><span className="block text-lg text-white">{t.name}</span><span className="block text-sm text-white/60">{t.role}</span></span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div key={`ic-${i}`} initial={{ opacity: 0, scale: 0.7, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              className="hidden flex-col items-center gap-3 lg:flex">
              <span className="relative grid size-32 place-items-center rounded-[2rem] bg-white/10 text-volt-300 ring-1 ring-white/20">
                {!reduce && <motion.span className="absolute inset-0 rounded-[2rem] ring-2 ring-volt-300/40" animate={{ scale: [1, 1.25], opacity: [0.6, 0] }} transition={{ duration: 2.2, repeat: Infinity }} aria-hidden />}
                <Icon className="size-14" strokeWidth={1.4} aria-hidden />
              </span>
              <span className="eyebrow text-white/60">{t.topic}</span>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="relative h-1 bg-white/10" aria-hidden>
          <motion.div key={`${i}-${hold}`} className="h-full bg-gradient-to-r from-volt-400 to-ultra-400" initial={{ width: hold || reduce ? '100%' : '0%' }} animate={{ width: '100%' }} transition={{ duration: hold || reduce ? 0 : MS / 1000, ease: 'linear' }} />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2" role="tablist" aria-label="Testimonials">
        {TESTIMONIALS.map((x, k) => {
          const I = TOPIC_ICON[k]
          return (
            <button key={x.name} role="tab" aria-selected={k === i} onClick={() => setI(k)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors ${k === i ? 'bg-white text-midnight-900' : 'text-white/60 ring-1 ring-white/15 hover:text-white'}`}><I className="size-4" aria-hidden />{x.name}</button>
          )
        })}
      </div>
    </div>
  )
}
