import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Landmark, Code2, Globe, Smartphone, Workflow, Server, FileText, Handshake } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, Placeholder, Reveal, SectionHeading, contactLink } from '../components/ui'
import { Spotlight } from '../components/Spotlight'

const AREAS = [
  { i: Landmark, t: 'Government technology' }, { i: Code2, t: 'Custom software' },
  { i: Globe, t: 'Websites & portals' }, { i: Smartphone, t: 'Mobile applications' },
  { i: Workflow, t: 'Digital transformation' }, { i: Server, t: 'Enterprise IT implementation' },
  { i: FileText, t: 'RFP & tender opportunities' }, { i: Handshake, t: 'Partnerships & subcontracting' },
]
const STEPS = ['Share the requirement', 'Fit assessment', 'Solution & response', 'Delivery & reporting']

export default function Government() {
  const stepsRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 75%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  return (
    <>
      <Seo meta={PAGES[3]} />
      <PageHero eyebrow="Government & Tenders" title={<>Technology delivery for <span className="accent">institutions.</span></>} lead="We welcome government and institutional IT projects, including RFPs, RFQs and tenders, and partnerships with prime contractors.">
        <Button to={contactLink('Government tender / RFP')} variant="primary">Discuss a Government Project</Button>
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-x grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {AREAS.map((a, i) => (
            <Reveal key={a.t} delay={(i % 4) * 0.05}>
              <Spotlight className="flex h-full min-h-40 flex-col justify-between rounded-3xl border border-mist-200 p-5 transition-all hover:-translate-y-1 hover:shadow-lg">
                <a.i className="size-6 text-volt-600" aria-hidden /><h2 className="text-lg leading-tight">{a.t}</h2>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="collaborate" className="noise relative scroll-mt-20 overflow-hidden bg-midnight-900 py-16 sm:py-24">
        <div className="absolute -right-32 top-0 size-[460px] rounded-full bg-ultra-600/25 blur-[120px]" aria-hidden />
        <div className="container-x relative grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading tone="dark" eyebrow="Partner with us" title={<>Collaborate With Us on <span className="accent">Technology Projects</span></>} lead="Departments, institutions, prime contractors and implementation partners are welcome to discuss requirements that fit our capabilities." />
            <div className="mt-8"><Button to={contactLink('Government tender / RFP')} variant="primary">Discuss a Government Project</Button></div>
          </Reveal>
          <Reveal delay={0.1}>
            <ol ref={stepsRef} className="relative pl-8">
              <span className="absolute bottom-3 left-0 top-3 w-px bg-white/10" aria-hidden />
              <motion.span style={{ scaleY: fill }} className="absolute bottom-3 left-0 top-3 w-px origin-top bg-gradient-to-b from-volt-400 to-ultra-400" aria-hidden />
              {STEPS.map((t, i) => (
                <li key={t} className="relative flex items-baseline gap-5 py-6 text-xl text-white">
                  <span className="absolute -left-[37px] top-[2.1rem] size-2.5 rounded-full bg-midnight-900 ring-2 ring-volt-400" aria-hidden />
                  <span className="font-mono text-xs text-volt-300">0{i + 1}</span>{t}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist-50 py-14 sm:py-20">
        <div className="container-x max-w-4xl">
          <h2 className="text-2xl sm:text-3xl">Company credentials</h2>
          <p className="mt-3 max-w-lg text-sm text-mist-600">Published only once supplied and verified. Tender eligibility is always confirmed against the official documents.</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {['Legal entity & registration', 'Tax registration', 'Eligibility status', 'Certifications', 'Past performance'].map((k) => <Placeholder key={k}>{k}</Placeholder>)}
          </div>
        </div>
      </section>
    </>
  )
}
