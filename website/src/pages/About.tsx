import { motion, useReducedMotion } from 'framer-motion'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, Placeholder, Reveal, contactLink } from '../components/ui'
import { Spotlight } from '../components/Spotlight'

const VALUES = [
  ['Technology-first', 'Grounded in architecture, data and integration, so ideas work in production.'],
  ['Practical', 'Focused scope and software people actually use.'],
  ['Innovative, executed', 'New technology, including AI, where it earns its place.'],
  ['Long-term', 'Launch is a milestone. We plan for support and growth.'],
]

export default function About() {
  const reduce = useReducedMotion()
  return (
    <>
      <Seo meta={PAGES[4]} />
      <PageHero eyebrow="About" title={<>A partner that <span className="accent">builds what it promises.</span></>} lead="Catalit AI is a technology and product engineering company. We turn ideas and requirements into working digital products." />
      <section className="bg-white pt-16 sm:pt-24">
        <div className="container-x">
          <Reveal>
            <div className="noise relative overflow-hidden rounded-3xl bg-midnight-900 p-8 text-white sm:p-12">
              <div className="absolute -right-20 -top-20 size-72 rounded-full bg-ultra-600/30 blur-[90px]" aria-hidden />
              <p className="eyebrow relative text-volt-300">The name</p>
              <p className="relative mt-4 text-4xl sm:text-6xl">Cata<span className="accent">lyst</span> + <motion.span className="accent inline-block" initial={reduce ? false : { opacity: 0.3, textShadow: '0 0 0px #a9bfff' }} whileInView={{ opacity: 1, textShadow: '0 0 32px #a9bfff, 0 0 8px #a9bfff88' }} viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.5 }}>lit</motion.span></p>
              <p className="relative mt-5 max-w-xl text-white/65">We act as the catalyst that sparks an idea, and we build the products that shine.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-white pb-16 pt-4 sm:pb-24">
        <div className="container-x mt-4 grid gap-4 sm:grid-cols-2">
          {VALUES.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 2) * 0.06}>
              <Spotlight className="h-full rounded-3xl border border-mist-200 p-8 transition-all hover:-translate-y-1 hover:shadow-lg">
                <h2 className="text-2xl">{t}</h2><p className="mt-2 text-mist-600">{d}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-12 flex flex-wrap items-center gap-2.5">
          {['Leadership & team', 'Founding information', 'Registration & location', 'Certifications & partnerships'].map((k) => <Placeholder key={k}>{k}</Placeholder>)}
        </div>
        <div className="container-x mt-10"><Button to={contactLink()}>Get in Touch</Button></div>
      </section>
    </>
  )
}
