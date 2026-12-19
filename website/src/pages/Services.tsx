import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Check } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, contactLink } from '../components/ui'
import { SERVICES } from '../data/services'
import { PILLARS } from '../data/pillars'

export default function Services() {
  const { hash } = useLocation()
  const [open, setOpen] = useState<string>(SERVICES[0].id)
  useEffect(() => { const id = hash.slice(1); if (SERVICES.some((s) => s.id === id)) setOpen(id) }, [hash])

  return (
    <>
      <Seo meta={PAGES[1]} />
      <PageHero eyebrow="Services" title={<>From idea <span className="accent">to production.</span></>} lead="Six areas across Build, Intelligence and Transform.">
        <Button to="/contact" variant="primary">Discuss Your Project</Button>
      </PageHero>

      <section className="bg-white py-12 sm:py-20">
        <div className="container-x max-w-5xl">
          <ul className="divide-y divide-mist-200 border-y border-mist-200">
            {SERVICES.map((s, idx) => {
              const on = open === s.id
              const pillar = PILLARS.find((p) => p.id === s.pillar)!
              return (
                <li key={s.id} id={s.id} className="scroll-mt-28">
                  <h2>
                    <button aria-expanded={on} aria-controls={`panel-${s.id}`} onClick={() => setOpen(on ? '' : s.id)}
                      className="group flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-8">
                      <span className="font-mono text-xs text-mist-500">0{idx + 1}</span>
                      <span className={`flex-1 text-2xl transition-colors sm:text-4xl ${on ? 'text-ink' : 'text-mist-600 group-hover:text-ink'}`}>{s.title}</span>
                      <span className="eyebrow hidden sm:block" style={{ color: pillar.accent }}>{pillar.label}</span>
                      <span className={`grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-mist-200 transition-all ${on ? 'rotate-45 bg-midnight-900 text-white' : 'group-hover:bg-mist-100'}`}><Plus className="size-4" aria-hidden /></span>
                    </button>
                  </h2>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div id={`panel-${s.id}`} role="region" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <div className="grid gap-8 pb-10 sm:pl-14 lg:grid-cols-2">
                          <div>
                            <p className="max-w-md leading-relaxed text-mist-600">{s.summary}</p>
                            <ul className="mt-5 flex flex-wrap gap-2">
                              {s.items.map((i, k) => <motion.li key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + k * 0.05 }} className="rounded-full bg-mist-100 px-3 py-1 text-xs text-ink">{i}</motion.li>)}
                            </ul>
                            <div className="mt-7"><Button to={contactLink(s.cta.type)}>{s.cta.label}</Button></div>
                          </div>
                          <div className="rounded-2xl bg-midnight-900 p-6 text-white">
                            <p className="eyebrow text-volt-300">Typical deliverables</p>
                            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                              {s.deliverables.slice(0, 3).map((d, k) => <motion.li key={d} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + k * 0.1 }} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-volt-300" aria-hidden />{d}</motion.li>)}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
