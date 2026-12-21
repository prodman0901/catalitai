import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Plus } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, contactLink } from '../components/ui'
import { SERVICES, type ServiceCategory } from '../data/services'
import { PILLARS } from '../data/pillars'
import { icon } from '../components/icons'
import { PartnerWall } from '../components/Partners'
import { Reveal, SectionHeading } from '../components/ui'
import { ServiceScene } from '../components/ServiceScenes'

type Tone = 'dark' | 'light'

function Detail({ s, tone }: { s: ServiceCategory; tone: Tone }) {
  const dark = tone === 'dark'
  const muted = dark ? 'text-white/60' : 'text-mist-600'
  const pillar = PILLARS.find((p) => p.id === s.pillar)!
  const [run, setRun] = useState(0)
  const [more, setMore] = useState(false)
  return (
    <div>
      <button type="button" onClick={() => setRun((r) => r + 1)} aria-label="Replay animation"
        className="group relative block w-full overflow-hidden rounded-2xl bg-midnight-900 p-3 ring-1 ring-white/10 transition hover:ring-white/30">
        <div className="absolute inset-0 opacity-40" style={{ background: `radial-gradient(60% 70% at 50% 40%, ${pillar.accent}40, transparent)` }} aria-hidden />
        <div className="relative" key={run}><ServiceScene id={s.id} color={pillar.accent} /></div>
        <span className="eyebrow absolute bottom-2 right-3 text-white/35 opacity-0 transition group-hover:opacity-100">Tap to replay</span>
      </button>
      <p className={`mt-5 text-base ${muted}`}>{s.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {s.items.map((i) => (
          <li key={i} className={`rounded-full px-3 py-1 text-xs ${dark ? 'bg-white/10 text-white/85 ring-1 ring-white/10' : 'bg-mist-100 text-ink'}`}>{i}</li>
        ))}
      </ul>
      <button type="button" onClick={() => setMore((m) => !m)} aria-expanded={more}
        className={`mt-5 inline-flex items-center gap-1.5 text-sm ${dark ? 'text-white/60 hover:text-white' : 'text-mist-600 hover:text-ink'}`}>
        <Plus className={`size-4 transition-transform ${more ? 'rotate-45' : ''}`} aria-hidden />{more ? 'Less' : 'Problems & deliverables'}
      </button>
      <AnimatePresence initial={false}>
        {more && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="grid gap-5 pt-4 sm:grid-cols-2">
              <ul className={`space-y-2 text-sm ${muted}`}>
                {s.problems.map((p) => <li key={p} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full" style={{ background: pillar.accent }} />{p}</li>)}
              </ul>
              <ul className={`space-y-2 text-sm ${dark ? 'text-white' : 'text-ink'}`}>
                {s.deliverables.map((d) => <li key={d} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0" style={{ color: pillar.accent }} aria-hidden />{d}</li>)}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mt-6"><Button to={contactLink(s.cta.type)} variant={dark ? 'primary' : 'secondary'}>{s.cta.label}</Button></div>
    </div>
  )
}

export default function Services() {
  const { hash } = useLocation()
  const [open, setOpen] = useState<string>(SERVICES[0].id)
  useEffect(() => { const id = hash.slice(1); if (SERVICES.some((s) => s.id === id)) setOpen(id) }, [hash])
  const cur = SERVICES.find((s) => s.id === open) ?? SERVICES[0]
  const curIdx = SERVICES.indexOf(cur)
  const curPillar = PILLARS.find((p) => p.id === cur.pillar)!
  const CurIcon = icon(cur.icon)

  return (
    <>
      <Seo meta={PAGES[1]} />
      <PageHero image="code-desk" eyebrow="Services" title={<>From idea <span className="accent">to production.</span></>} lead="Seven areas across Build, Intelligence and Transform.">
        <Button to="/contact" variant="primary">Discuss Your Project</Button>
      </PageHero>

      <section className="bg-white py-12 sm:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
          <ul role="tablist" aria-orientation="vertical" aria-label="Services" className="lg:col-span-5">
            {SERVICES.map((s, idx) => {
              const on = open === s.id
              const pillar = PILLARS.find((p) => p.id === s.pillar)!
              const Icon = icon(s.icon)
              return (
                <li key={s.id} id={s.id} className="scroll-mt-28 border-b border-mist-200 first:border-t">
                  <button role="tab" aria-selected={on} aria-expanded={on} aria-controls={`panel-${s.id}`} onClick={() => setOpen(s.id)}
                    onKeyDown={(e) => { if (e.key === 'ArrowDown') setOpen(SERVICES[(idx + 1) % SERVICES.length].id); if (e.key === 'ArrowUp') setOpen(SERVICES[(idx + SERVICES.length - 1) % SERVICES.length].id) }}
                    className="group relative flex w-full items-center gap-4 py-5 text-left">
                    {on && <motion.span layoutId="svc-bar" className="absolute inset-y-2 -left-4 hidden w-1 rounded-full lg:block" style={{ background: pillar.accent }} />}
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl transition-colors" style={{ background: on ? `${pillar.accent}22` : '#eceef6', color: on ? pillar.accent : '#6b7390' }}><Icon className="size-5" aria-hidden /></span>
                    <span className="min-w-0 flex-1">
                      <span className="eyebrow block" style={{ color: pillar.accent }}>0{idx + 1} · {pillar.label}</span>
                      <span className={`mt-0.5 block text-xl transition-colors sm:text-2xl ${on ? 'text-ink' : 'text-mist-600 group-hover:text-ink'}`}>{s.title}</span>
                    </span>
                    <Plus className={`size-5 shrink-0 text-mist-500 transition-transform lg:hidden ${on ? 'rotate-45' : ''}`} aria-hidden />
                    <ArrowUpRight className={`hidden size-5 shrink-0 transition-all lg:block ${on ? 'text-ink' : 'text-mist-300 opacity-0 group-hover:opacity-100'}`} aria-hidden />
                  </button>
                  {/* Mobile: detail expands inline */}
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div role="tabpanel" id={`panel-${s.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden lg:hidden">
                        <div className="pb-8"><Detail s={s} tone="light" /></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>

          {/* Desktop: sticky detail panel */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="noise sticky top-28 overflow-hidden rounded-3xl bg-midnight-900 p-10 text-white">
              <motion.div key={`glow-${cur.id}`} className="absolute -right-16 -top-16 size-72 rounded-full blur-[90px]" style={{ background: curPillar.accent }} initial={{ opacity: 0 }} animate={{ opacity: 0.35 }} transition={{ duration: 0.6 }} aria-hidden />
              <AnimatePresence mode="wait">
                <motion.span key={`n-${cur.id}`} aria-hidden initial={{ opacity: 0, x: 24 }} animate={{ opacity: 0.14, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}
                  className="accent pointer-events-none absolute -right-3 -top-8 select-none text-[11rem] leading-none" style={{ color: curPillar.accent }}>0{curIdx + 1}</motion.span>
              </AnimatePresence>
              <AnimatePresence mode="wait">
                <motion.div key={cur.id} role="tabpanel" aria-label={cur.title} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="relative">
                  <span className="grid size-14 place-items-center rounded-2xl ring-1 ring-white/15" style={{ background: `${curPillar.accent}26`, color: curPillar.accent }}><CurIcon className="size-7" aria-hidden /></span>
                  <p className="eyebrow mt-6" style={{ color: curPillar.accent }}>{curPillar.label}</p>
                  <h2 className="mt-2 text-3xl sm:text-4xl">{cur.title}</h2>
                  <div className="mt-6"><Detail s={cur} tone="dark" /></div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    
      <section className="noise relative overflow-hidden bg-midnight-900 py-20 sm:py-28">
        <div className="absolute -left-32 top-0 size-96 rounded-full bg-volt-600/20 blur-[120px]" aria-hidden />
        <div className="container-x relative">
          <Reveal><SectionHeading tone="dark" eyebrow="Partners" title={<>Built with the <span className="accent">best platforms.</span></>} lead="The technology partners behind the products we build." /></Reveal>
          <div className="mt-12"><PartnerWall /></div>
        </div>
      </section>
    </>
  )
}
