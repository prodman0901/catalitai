import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero } from '../components/ui'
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
  const ids = GROUPS.find(([g]) => g === group)![1]
  const list = ids.length ? INDUSTRIES.filter((x) => ids.includes(x.id)) : INDUSTRIES
  return (
    <>
      <Seo meta={PAGES[2]} />
      <PageHero eyebrow="Industries" title={<>Technology for <span className="accent">your sector.</span></>} lead="Where we focus. Use cases are illustrative, not claims of past work.">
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
        <motion.div layout className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
          {list.map((x, i) => {
            const Icon = icon(x.icon)
            return (
              <motion.div layout key={x.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3, delay: (i % 3) * 0.04 }}>
                <Spotlight as="article" id={x.id} className="scroll-mt-28 h-full rounded-3xl border border-mist-200 p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                  <Icon className="size-6 text-volt-600" aria-hidden />
                  <h2 className="mt-8 text-xl">{x.title}</h2>
                  <p className="mt-2 text-sm text-mist-600">{x.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {x.useCases.map((u) => <li key={u} className="rounded-full bg-mist-100 px-2.5 py-1 text-[11px] text-mist-600">{u}</li>)}
                  </ul>
                </Spotlight>
              </motion.div>
            )
          })}
          </AnimatePresence>
        </motion.div>
      </section>
    </>
  )
}
