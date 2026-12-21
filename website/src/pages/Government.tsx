import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Landmark, Code2, Globe, Smartphone, Workflow, Server, FileText, Handshake } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, Photo, PageHero, Reveal, SectionHeading, contactLink } from '../components/ui'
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
      <PageHero image="documents" eyebrow="Government & Enterprises" title={<>Technology delivery for <span className="accent">institutions.</span></>} lead="We welcome government and institutional IT projects, including RFPs, RFQs and tenders, and partnerships with prime contractors.">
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

      <section className="bg-white pb-16 sm:pb-24">
        <div className="container-x grid gap-4 sm:grid-cols-3">
          <Reveal><Photo name="analytics" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Insight</p><p className="mt-1 text-xl">Dashboards</p></div>
          </Photo></Reveal>
          <Reveal><Photo name="code" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Engineering</p><p className="mt-1 text-xl">Platforms</p></div>
          </Photo></Reveal>
          <Reveal><Photo name="globe" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Reach</p><p className="mt-1 text-xl">Portals</p></div>
          </Photo></Reveal>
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

    </>
  )
}
