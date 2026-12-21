import { Compass, Hammer, Lightbulb, Handshake } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, Photo, PageHero, Reveal, contactLink } from '../components/ui'
import { Spotlight } from '../components/Spotlight'

const VALUES = [
  [Compass, 'Technology-first', 'Architecture before features.'],
  [Hammer, 'Practical', 'Software people actually use.'],
  [Lightbulb, 'Innovative', 'AI where it earns its place.'],
  [Handshake, 'Long-term', 'Built to be supported.'],
] as const

export default function About() {
  const reduce = useReducedMotion()
  return (
    <>
      <Seo meta={PAGES[4]} />
      <PageHero image="team-table" eyebrow="About" title={<>A partner that <span className="accent">builds what it promises.</span></>} lead="We turn ideas into working digital products." />
      <section className="bg-white pt-16 sm:pt-24">
        <div className="container-x">
          <Reveal>
            <div className="noise relative overflow-hidden rounded-3xl bg-midnight-900 p-8 text-white sm:p-12">
              <div className="absolute -right-20 -top-20 size-72 rounded-full bg-ultra-600/30 blur-[90px]" aria-hidden />
              <p className="eyebrow relative text-volt-300">The name</p>
              <p className="relative mt-4 text-4xl sm:text-6xl">Cata<span className="accent">lyst</span> + <motion.span className="accent inline-block" initial={reduce ? false : { opacity: 0.3, textShadow: '0 0 0px #a9bfff' }} whileInView={{ opacity: 1, textShadow: '0 0 32px #a9bfff, 0 0 8px #a9bfff88' }} viewport={{ once: true }} transition={{ duration: 1.3, delay: 0.5 }}>lit</motion.span></p>
              <p className="relative mt-5 text-white/65">Spark the idea. Build the product.</p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="bg-white pt-4">
        <div className="container-x grid gap-4 sm:grid-cols-3">
          <Reveal><Photo name="team-cafe" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Discover</p><p className="mt-1 text-xl">Collaborate</p></div>
          </Photo></Reveal>
          <Reveal><Photo name="workshop" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Define</p><p className="mt-1 text-xl">Plan together</p></div>
          </Photo></Reveal>
          <Reveal><Photo name="lab" className="h-56 sm:h-72 rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/85 via-midnight-900/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white"><p className="eyebrow text-volt-300">Deliver</p><p className="mt-1 text-xl">Build & test</p></div>
          </Photo></Reveal>
        </div>
      </section>
      <section className="bg-white pb-16 pt-4 sm:pb-24">
        <div className="container-x mt-4 grid gap-4 sm:grid-cols-2">
          {VALUES.map(([Ic, t, d], i) => (
            <Reveal key={t} delay={(i % 2) * 0.06}>
              <Spotlight className="h-full rounded-3xl border border-mist-200 p-8 transition-all hover:-translate-y-1 hover:shadow-lg">
                <motion.span whileHover={{ rotate: [0, -12, 12, 0], scale: 1.1 }} className="grid size-14 place-items-center rounded-2xl bg-volt-600/10 text-volt-600"><Ic className="size-7" aria-hidden /></motion.span><h2 className="mt-6 text-2xl">{t}</h2><p className="mt-1 text-mist-600">{d}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
        <div className="container-x mt-12"><Button to={contactLink()}>Get in Touch</Button></div>
      </section>
    </>
  )
}
