import { motion, useReducedMotion } from 'framer-motion'
import { PARTNER_LOGOS, type Logo } from '../data/logos'

function Mark({ l }: { l: Logo }) {
  if (l.path) return <svg viewBox="0 0 24 24" className="size-9" fill="currentColor" aria-hidden><path d={l.path} /></svg>
  if (l.mark === 'microsoft') return (
    <svg viewBox="0 0 24 24" className="size-9" aria-hidden>
      <rect x="2" y="2" width="9.5" height="9.5" fill="#f25022" /><rect x="12.5" y="2" width="9.5" height="9.5" fill="#7fba00" />
      <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00a4ef" /><rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#ffb900" />
    </svg>
  )
  return <span className="flex size-9 items-center text-xl font-semibold tracking-tight" aria-hidden>{l.name === 'AWS' ? 'aws' : l.name}</span>
}

/** Logo wall: monochrome, brand colour + lift on hover. */
export function PartnerWall() {
  const reduce = useReducedMotion()
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {PARTNER_LOGOS.map((l, i) => (
        <motion.li key={l.name} initial={reduce ? false : { opacity: 0, y: 18, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 4) * 0.06, duration: 0.45 }}>
          <motion.div whileHover={{ y: -4 }} className="group relative flex h-28 flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl bg-white/[.04] text-white/60 ring-1 ring-white/10 transition-colors hover:bg-white/[.08] hover:ring-white/25" style={{ ['--b' as string]: `#${l.hex}` }}>
            <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: `radial-gradient(70% 90% at 50% 0%, #${l.hex}33, transparent)` }} aria-hidden />
            <span className="relative transition-colors duration-300 group-hover:text-[color:var(--b)]"><Mark l={l} /></span>
            <span className="eyebrow relative text-white/45 group-hover:text-white/80">{l.name}</span>
          </motion.div>
        </motion.li>
      ))}
    </ul>
  )
}
