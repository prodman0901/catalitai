import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, Photo, PageHero, Reveal } from '../components/ui'
import { Spotlight } from '../components/Spotlight'
import { INDUSTRIES } from '../data/industries'
import { icon } from '../components/icons'

const GROUPS: [string, string[]][] = [
  ['All', []],
  ['Public sector', ['government', 'education', 'healthcare']],
  ['Business', ['banking', 'retail', 'manufacturing', 'logistics', 'real-estate', 'professional']],
  ['Startups', ['startups']],
]

export default function Industries() {
  const [group, setGroup] = useState('All')
  const [pick, setPick] = useState<string | null>(null)
  const ids = GROUPS.find(([g]) => g === group)![1]
  const list = ids.length ? INDUSTRIES.filter((x) => ids.includes(x.id)) : INDUSTRIES
  return (
    <>
      <Seo meta={PAGES[2]} />
      <PageHero image="towers" eyebrow="Industries" title={<>Technology for <span className="accent">your sector.</span></>} lead="Tap a sector to see example use cases.">
        <Button to="/contact" variant="primary">Discuss Your Project</Button>
      </PageHero>
      <section className="bg-white py-12 sm:py-20">
        <div className="container-x">
          <div role="tablist" aria-label="Filter industries" className="mb-8 flex flex-wrap gap-2">
            {GROUPS.map(([g]) => (
              <button key={g} role="tab" aria-selected={g === group} onClick={() => setGroup(g)} className={`relative rounded-full px-4 py-2 text-sm transition-colors ${g === group ? 'text-white' : 'text-mist-600 ring-1 ring-mist-200 hover:bg-mist-50'}`}>
                {g === group && <motion.span layoutId="ind-filter" className="absolute inset-0 rounded-full bg-midnight-900" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{g}</span>
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <AnimatePresence mode="popLayout">
          {list.map((x, i) => {
            const Icon = icon(x.icon)
            return (
              <motion.div layout key={x.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3, delay: (i % 3) * 0.04 }}>
                <Spotlight as="article" id={x.id} className="scroll-mt-28 h-full rounded-3xl border border-mist-200 transition-all hover:-translate-y-1 hover:shadow-xl">
                  <button type="button" aria-expanded={pick === x.id} onClick={() => setPick(pick === x.id ? null : x.id)} onMouseEnter={() => setPick(x.id)} onFocus={() => setPick(x.id)}
                    className="flex h-full min-h-[11rem] w-full flex-col p-6 text-left">
                    <motion.span className="grid size-12 place-items-center rounded-2xl bg-volt-600/10 text-volt-600" animate={{ rotate: pick === x.id ? [0, -8, 8, 0] : 0 }} transition={{ duration: 0.5 }}><Icon className="size-6" aria-hidden /></motion.span>
                    <h2 className="mt-auto pt-8 text-xl">{x.title}</h2>
                    <AnimatePresence initial={false}>
                      {pick === x.id && (
                        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="flex flex-wrap gap-1.5 overflow-hidden pt-3">
                          {x.useCases.map((u) => <li key={u} className="rounded-full bg-mist-100 px-2.5 py-1 text-[11px] text-mist-600">{u}</li>)}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </button>
                </Spotlight>
              </motion.div>
            )
          })}
          </AnimatePresence>
        </motion.div>
      </section>
      <section className="bg-white pb-16 sm:pb-24">
        <div className="container-x grid gap-4 sm:grid-cols-3">
          <Reveal><Photo name="dashboard" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Insight</p><p className="mt-1 text-xl">Data & analytics</p></div>
          </Photo></Reveal>
          <Reveal><Photo name="tablet" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Experience</p><p className="mt-1 text-xl">Mobile & web</p></div>
          </Photo></Reveal>
          <Reveal><Photo name="lab" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Operations</p><p className="mt-1 text-xl">Engineering</p></div>
          </Photo></Reveal>
        </div>
      </section>
    </>
  )
}
