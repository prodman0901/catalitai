import { motion, useReducedMotion } from 'framer-motion'
import { PROCESS } from '../data/process'
import { icon } from './icons'

export function ProcessTimeline() {
  const reduce = useReducedMotion()
  return (
    <ol className="relative grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
      <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block" aria-hidden>
        <motion.div className="h-full origin-left bg-gradient-to-r from-volt-500 to-ultra-500" initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeOut' }} />
      </div>
      {PROCESS.map((s, idx) => {
        const Icon = icon(s.icon)
        return (
          <motion.li key={s.n} className="relative" initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: idx * 0.08, duration: 0.5 }}>
            <div className="relative z-10 grid size-14 place-items-center rounded-2xl border border-white/15 bg-midnight-800 text-volt-300 shadow-lg">
              <Icon className="size-6" aria-hidden />
            </div>
            <p className="eyebrow mt-5 text-ultra-300">{s.n}</p>
            <h3 className="mt-1 text-xl font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
          </motion.li>
        )
      })}
    </ol>
  )
}
