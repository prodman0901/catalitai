import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, Reveal, SectionHeading } from '../components/ui'
import { useChat } from '../components/ChatContext'
import { Spotlight } from '../components/Spotlight'
import { NetworkCanvas } from '../components/NetworkCanvas'
import { CycleWord } from '../components/CycleWord'
import { Magnetic } from '../components/Magnetic'
import { PillarArt } from '../components/PillarArt'
import { IdeaLab } from '../components/IdeaLab'
import { HeroVisual } from '../components/HeroVisual'
import { PILLARS } from '../data/pillars'
import { PROCESS, PROJECT_TYPES } from '../data/process'
import { INDUSTRIES } from '../data/industries'
import { icon } from '../components/icons'

function StepIcon({ name }: { name: string }) { const I = icon(name); return <I className="size-9" /> }

function Process() {
  const [i, setI] = useState(0)
  const s = PROCESS[i]
  return (
    <div>
      <div role="tablist" aria-label="Delivery process" className="flex flex-wrap gap-2">
        {PROCESS.map((p, idx) => (
          <button key={p.n} role="tab" aria-selected={idx === i} onClick={() => setI(idx)} onMouseEnter={() => setI(idx)}
            className={`relative rounded-full px-4 py-2 text-sm transition-colors ${idx === i ? 'text-midnight-900' : 'text-white/60 hover:text-white'}`}>
            {idx === i && <motion.span layoutId="proc" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative"><span className="mr-1.5 font-mono text-[11px] opacity-60">{p.n}</span>{p.title}</span>
          </button>
        ))}
      </div>
      <div className="mt-10 flex min-h-[9rem] items-center justify-between gap-8">
        <div aria-live="polite" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.p key={s.n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
              className="max-w-3xl text-3xl leading-[1.15] text-white sm:text-5xl">
              {s.text.replace(/\.$/, '')}<span className="accent">.</span>
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="relative hidden size-32 shrink-0 place-items-center sm:grid" aria-hidden>
          <span className="absolute inset-0 rounded-full border border-dashed border-volt-300/40 motion-safe:[animation:spin-slow_18s_linear_infinite]" />
          <AnimatePresence mode="wait">
            <motion.span key={s.n} initial={{ scale: 0.5, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 18 }} className="grid size-20 place-items-center rounded-full bg-white/10 text-volt-300 ring-1 ring-white/15">
              <StepIcon name={s.icon} />
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-6 h-px w-full bg-white/10"><motion.div className="h-px bg-gradient-to-r from-volt-500 to-ultra-400" animate={{ width: `${((i + 1) / PROCESS.length) * 100}%` }} transition={{ duration: 0.5 }} /></div>
    </div>
  )
}

export default function Home() {
  const chat = useChat()
  const heroRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  const visY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.1])
  return (
    <>
      <Seo meta={PAGES[0]} />

      <section ref={heroRef} className="noise relative flex min-h-[100svh] items-center overflow-hidden bg-midnight-900 pb-10 pt-28 sm:pt-32">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <NetworkCanvas />
        <div className="absolute -left-32 -top-40 h-[520px] w-[720px] rounded-full bg-volt-600/25 blur-[130px]" aria-hidden />
        <div className="absolute -right-40 top-40 h-[420px] w-[520px] rounded-full bg-ultra-600/25 blur-[130px]" aria-hidden />
        <div className="container-x relative grid items-center gap-8 lg:grid-cols-12">
          <motion.div style={{ y: copyY, opacity: fade }} className="lg:col-span-6">
            <p className="eyebrow mb-6 text-volt-300">Catalit AI · Technology &amp; Innovation</p>
            <h1 className="text-[2.75rem] leading-[1] text-white sm:text-6xl xl:text-[4.75rem]">
              We turn ambitious ideas into <span className="accent">intelligent</span> <CycleWord words={['technology', 'software', 'products', 'platforms']} />
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/60 sm:text-lg">The catalyst behind AI, software and digital products for businesses, enterprises and government.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic><Button to="/contact" variant="primary">Discuss Your Project</Button></Magnetic>
              <Magnetic><Button to="/services" variant="ghost-dark">Our Services</Button></Magnetic>
            </div>
          </motion.div>
          <motion.div style={{ y: visY, opacity: fade }} className="lg:col-span-6"><HeroVisual /></motion.div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="What we do" title={<>Three disciplines, <span className="accent-dark">one team.</span></>} /></Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.07}>
                <Spotlight tilt as={Link} to={`/services#${p.id === 'build' ? 'software' : p.id === 'intelligence' ? 'ai' : 'transformation'}`} glow={`${p.accent}26`}
                  className="group flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-3xl border border-mist-200 bg-mist-50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-midnight-900 hover:text-white hover:shadow-2xl">
                  <div className="relative">
                    <div className="absolute right-0 top-0 transition-transform duration-500 group-hover:scale-110"><PillarArt id={p.id} color={p.accent} /></div>
                    <span className="eyebrow" style={{ color: p.accent }}>0{i + 1}</span>
                    <h3 className="mt-3 text-4xl">{p.label}</h3>
                    <p className="mt-3 text-sm text-mist-600 transition-colors group-hover:text-white/60">{p.title}</p>
                  </div>
                  <div>
                    <ul className="flex flex-wrap gap-2">
                      {p.capabilities.map((c) => <li key={c} className="rounded-full bg-white px-3 py-1 text-xs text-mist-600 ring-1 ring-mist-200 transition-colors group-hover:bg-white/10 group-hover:text-white/80 group-hover:ring-white/10">{c}</li>)}
                    </ul>
                    <ArrowUpRight className="mt-6 size-5 text-mist-500 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" aria-hidden />
                  </div>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist-50 py-20 sm:py-28">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="Idea lab" title={<>Pick an idea. Watch it <span className="accent-dark">take shape.</span></>} /></Reveal>
          <Reveal className="mt-12"><IdeaLab onDiscuss={(t) => chat.open(t)} /></Reveal>
        </div>
      </section>

      <section className="noise relative overflow-hidden bg-midnight-900 py-20 sm:py-28">
        <div className="absolute -left-40 top-0 size-96 rounded-full bg-ultra-600/20 blur-[120px]" aria-hidden />
        <div className="container-x relative">
          <Reveal><SectionHeading tone="dark" eyebrow="How we work" title={<>Six steps, <span className="accent">no surprises.</span></>} /></Reveal>
          <Reveal className="mt-12"><Process /></Reveal>
        </div>
      </section>

      <section className="bg-mist-50 py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Enterprise & government" title={<>Built for organizations that <span className="accent-dark">run at scale.</span></>} lead="Portals, platforms and IT implementation, including RFP and tender-based projects." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/government-tenders">Government &amp; Tenders</Button>
              <Button to="/industries" variant="ghost-light">Industries</Button>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {INDUSTRIES.map((x) => {
                const Icon = icon(x.icon)
                return (
                  <li key={x.id}>
                    <Link to={`/industries#${x.id}`} className="group flex items-center gap-3 rounded-2xl border border-mist-200 bg-white p-3.5 text-sm transition-all hover:-translate-y-0.5 hover:border-volt-500/40 hover:shadow-md">
                      <Icon className="size-4 shrink-0 text-mist-500 transition-colors group-hover:text-volt-600" aria-hidden />{x.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-4 pt-4 sm:px-6">
        <div className="noise relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-midnight-900 px-6 py-20 text-center sm:py-28">
          <div className="grid-bg absolute inset-0" aria-hidden />
          <div className="absolute left-1/2 top-0 h-80 w-[720px] -translate-x-1/2 rounded-full bg-volt-600/30 blur-[120px]" aria-hidden />
          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-4xl text-white sm:text-6xl">Have a project <span className="accent">in mind?</span></h2>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {PROJECT_TYPES.slice(0, 8).map((t) => (
                <button key={t} onClick={() => chat.open(t)} className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/70 transition-all hover:border-volt-300 hover:bg-white/5 hover:text-white">{t}</button>
              ))}
            </div>
            <div className="mt-10"><Button to="/contact" variant="primary">Discuss Your Project</Button></div>
          </div>
        </div>
      </section>
    </>
  )
}
