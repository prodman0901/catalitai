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
  if (id === 'diyler') {
    const bars = [14, 28, 44, 30, 56, 38, 22, 48, 32, 18, 40, 26, 12]
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full" aria-hidden>
        <circle cx="52" cy="60" r="26" fill={`${color}33`} stroke={color} strokeWidth="2" />
        <path d="M43 50c0 14 9 23 23 23l4-6-8-4-3 3c-4-2-7-5-9-9l3-3-4-8z" fill="#fff" transform="translate(-1 -1)" />
        {!reduce && <motion.circle cx="52" cy="60" r="26" fill="none" stroke={color} animate={{ scale: [1, 1.6], opacity: [0.7, 0] }} transition={{ duration: 1.8, repeat: Infinity }} style={{ transformOrigin: '52px 60px' }} />}
        {bars.map((h, k) => (
          <motion.rect key={k} x={100 + k * 16} width="7" rx="3.5" fill="#fff" fillOpacity=".85" initial={{ y: 60 - h / 2, height: h }}
            animate={reduce ? undefined : { y: [60 - h / 2, 60 - h / 4, 60 - h / 2], height: [h, h / 2, h] }} transition={{ duration: 1.1 + (k % 4) * 0.2, repeat: Infinity, delay: k * 0.07 }} />
        ))}
      </svg>
    )
  }
  if (id === 'verte') {
    return (
      <svg viewBox="0 0 320 120" className="h-full w-full" aria-hidden>
        <rect x="20" y="14" width="150" height="100" rx="10" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.3)" />
        <rect x="20" y="14" width="150" height="16" rx="10" fill="rgba(255,255,255,.1)" />
        {[0, 1, 2].map((k) => <circle key={k} cx={32 + k * 9} cy="22" r="2.5" fill="#fff" fillOpacity=".5" />)}
        <rect x="32" y="44" width="70" height="8" rx="4" fill="#fff" fillOpacity=".3" /><rect x="32" y="60" width="50" height="6" rx="3" fill="#fff" fillOpacity=".18" />
        <rect x="32" y="82" width="46" height="18" rx="9" fill={color} fillOpacity=".9" />
        <rect x="236" y="-4" width="48" height="22" rx="6" fill="rgba(255,255,255,.18)" /><rect x="236" y="102" width="48" height="22" rx="6" fill="rgba(255,255,255,.18)" />
        <circle cx="260" cy="60" r="38" fill="#0b1030" stroke="rgba(255,255,255,.5)" strokeWidth="3" />
        <circle cx="260" cy="60" r="31" fill={`${color}22`} stroke={color} strokeOpacity=".6" />
        {Array.from({ length: 12 }).map((_, k) => <line key={k} x1="260" y1="33" x2="260" y2={k % 3 === 0 ? 38 : 36} stroke="#fff" strokeOpacity=".7" strokeWidth={k % 3 === 0 ? 2 : 1} transform={`rotate(${k * 30} 260 60)`} />)}
        <line x1="260" y1="60" x2="260" y2="42" stroke="#fff" strokeWidth="3" strokeLinecap="round" transform="rotate(40 260 60)" />
        <g style={{ transformOrigin: '260px 60px' }}>
          <line x1="260" y1="60" x2="260" y2="36" stroke={color} strokeWidth="2" strokeLinecap="round" />
          {!reduce && <animateTransform attributeName="transform" type="rotate" from="0 260 60" to="360 260 60" dur="8s" repeatCount="indefinite" />}
        </g>
        <circle cx="260" cy="60" r="3.5" fill="#fff" />
      </svg>
    )
  }
  // scan2fit: health mobile app
  return (
    <svg viewBox="0 0 320 120" className="h-full w-full" aria-hidden>
      <rect x="112" y="-6" width="96" height="140" rx="16" fill="#0b1030" stroke="rgba(255,255,255,.4)" strokeWidth="2" />
      <rect x="150" y="2" width="20" height="4" rx="2" fill="#fff" fillOpacity=".3" />
      <path d="M160 40c-6-9-20-3-14 8 4 7 14 12 14 12s10-5 14-12c6-11-8-17-14-8z" fill={color} fillOpacity=".9" transform="translate(0 -4)" />
      <path d="M124 82 h18 l6 -12 l8 22 l7 -16 l5 6 h28" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="200" strokeDashoffset="0">
        {!reduce && <animate attributeName="stroke-dashoffset" values="200;0;0;-200" keyTimes="0;0.5;0.8;1" dur="3s" repeatCount="indefinite" />}
      </path>
      <rect x="126" y="100" width="68" height="8" rx="4" fill="#fff" fillOpacity=".2" />
      {[[40, 30], [262, 28], [50, 92], [270, 88]].map(([x, y], k) => (
        <motion.circle key={k} cx={x} cy={y} r="6" fill={color} fillOpacity=".5" {...pulse(k * 0.5)} />
      ))}
      <path d="M52 32 L112 56 M250 30 L208 56 M60 90 L114 76 M258 86 L208 76" stroke={color} strokeOpacity=".4" strokeDasharray="3 5" fill="none" />
    </svg>
  )
}

export function WorkGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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
              <p className="mt-1 text-sm text-white/60">{w.note}</p>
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
