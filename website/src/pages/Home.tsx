import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, Photo, Reveal, SectionHeading } from '../components/ui'
import { useChat } from '../components/ChatContext'
import { Spotlight } from '../components/Spotlight'
import { NetworkCanvas } from '../components/NetworkCanvas'
import { CycleWord } from '../components/CycleWord'
import { Magnetic } from '../components/Magnetic'
import { PillarArt } from '../components/PillarArt'
import { IdeaLab } from '../components/IdeaLab'
import { StepScene } from '../components/ProcessScenes'
import { HeroVisual } from '../components/HeroVisual'
import { PILLARS } from '../data/pillars'
import { SERVICES } from '../data/services'
import { PROCESS, PROJECT_TYPES } from '../data/process'
import { INDUSTRIES } from '../data/industries'
import { icon } from '../components/icons'
import { WorkGrid, Testimonials } from '../components/Proof'

const STEP_COLORS = ['#5f93ff', '#a093ff', '#5fd1ff', '#5f93ff', '#a093ff', '#5fd1ff']
const AUTOPLAY_MS = 4500

function Process() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [stopped, setStopped] = useState(false) // user took control
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-25% 0px -25% 0px' })
  const reduce = useReducedMotion()
  const play = inView && !paused && !stopped && !reduce
  useEffect(() => {
    if (!play) return
    const t = setTimeout(() => setI((n) => (n + 1) % PROCESS.length), AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [play, i])

  const s = PROCESS[i]
  const color = STEP_COLORS[i]
  const choose = (n: number) => { setI(n); setStopped(true) }

  return (
    <div ref={ref} className="grid gap-6 lg:grid-cols-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div role="tablist" aria-orientation="vertical" aria-label="Delivery process" className="lg:col-span-5">
        {PROCESS.map((p, idx) => {
          const on = idx === i
          return (
            <button key={p.n} role="tab" id={`step-${idx}`} aria-selected={on} aria-controls="step-panel" tabIndex={on ? 0 : -1}
              onClick={() => choose(idx)}
              onKeyDown={(e) => { if (e.key === 'ArrowDown') choose((idx + 1) % PROCESS.length); if (e.key === 'ArrowUp') choose((idx + PROCESS.length - 1) % PROCESS.length) }}
              className="group relative block w-full border-b border-white/10 py-4 text-left first:border-t">
              <span className="flex items-center gap-4">
                <span className={`font-mono text-xs transition-colors ${on ? 'text-white' : 'text-white/35 group-hover:text-white/70'}`}>{p.n}</span>
                <span className={`text-xl transition-all sm:text-2xl ${on ? 'translate-x-1 text-white' : 'text-white/45 group-hover:text-white/80'}`}>{p.title}</span>
                {idx < i && <span className="ml-auto text-xs text-volt-300" aria-hidden>✓</span>}
              </span>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="block overflow-hidden">
                    <span className="mt-2 block pl-9 text-sm leading-relaxed text-white/60">{p.text}</span>
                  </motion.span>
                )}
              </AnimatePresence>
              {on && (
                <span className="absolute inset-x-0 bottom-[-1px] h-px bg-white/10">
                  <motion.span key={`${i}-${play}`} className="block h-px origin-left" style={{ background: color }} initial={{ scaleX: play ? 0 : 1 }} animate={{ scaleX: 1 }} transition={{ duration: play ? AUTOPLAY_MS / 1000 : 0.3, ease: 'linear' }} />
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div id="step-panel" role="tabpanel" aria-labelledby={`step-${i}`} className="relative min-h-[26rem] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-9 lg:col-span-7">
        <motion.div key={`glow-${i}`} className="absolute -right-20 -top-20 size-80 rounded-full blur-[100px]" style={{ background: color }} initial={{ opacity: 0 }} animate={{ opacity: 0.35 }} transition={{ duration: 0.6 }} aria-hidden />
        <AnimatePresence mode="wait">
          <motion.span key={`num-${i}`} aria-hidden initial={{ opacity: 0, x: 30 }} animate={{ opacity: 0.16, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}
            className="accent pointer-events-none absolute -right-2 -top-6 select-none text-[11rem] leading-none sm:text-[15rem]" style={{ color }}>{s.n}</motion.span>
        </AnimatePresence>

        <div className="relative flex h-full min-h-[18rem] flex-col justify-between">
          <div className="relative mx-auto mt-1 w-full max-w-md" aria-hidden>
            <div className="absolute -inset-3 rounded-[1.75rem] opacity-60 blur-2xl" style={{ background: `radial-gradient(60% 60% at 50% 50%, ${color}33, transparent)` }} />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-midnight-950/70 p-4 backdrop-blur">
              <AnimatePresence mode="wait">
                <motion.div key={`scene-${i}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
                  <StepScene index={i} color={color} />
                </motion.div>
              </AnimatePresence>
              <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/70"><span className="size-1.5 rounded-full" style={{ background: color }} />{s.title}</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div aria-live="polite">
              <p className="eyebrow text-white/40">You get</p>
              <AnimatePresence mode="wait">
                <motion.p key={`out-${i}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="mt-1 text-2xl text-white sm:text-3xl">{s.output}</motion.p>
              </AnimatePresence>
            </div>
            <div className="flex gap-1.5" aria-hidden>
              {PROCESS.map((_, k) => <span key={k} className="h-1.5 rounded-full transition-all duration-300" style={{ width: k === i ? 28 : 8, background: k <= i ? color : 'rgba(255,255,255,.15)' }} />)}
            </div>
          </div>
        </div>
      </div>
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
            {PILLARS.map((p, i) => {
              const list = SERVICES.filter((x) => x.pillar === p.id)
              return (
                <Reveal key={p.id} delay={i * 0.07} className="min-w-0">
                  <Spotlight tilt glow={`${p.accent}26`} className="flex h-full flex-col overflow-hidden rounded-3xl border border-mist-200 bg-mist-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-mist-300 hover:shadow-xl sm:p-8">
                    <div className="relative">
                      <div className="absolute right-0 top-0"><PillarArt id={p.id} color={p.accent} /></div>
                      <span className="eyebrow" style={{ color: p.accent }}>0{i + 1}</span>
                      <h3 className="mt-3 text-4xl">{p.label}</h3>
                      <p className="mt-3 max-w-[14rem] text-sm text-mist-600">{p.title}</p>
                    </div>
                    <ul className="mt-8 flex-1 divide-y divide-mist-200 border-t border-mist-200">
                      {list.map((x) => {
                        const Icon = icon(x.icon)
                        return (
                          <li key={x.id}>
                            <Link to={`/services#${x.id}`} className="group/row flex items-center gap-3 py-3.5">
                              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-mist-500 ring-1 ring-mist-200 transition-all group-hover/row:text-white group-hover/row:ring-0" style={{ ['--c' as string]: p.accent }}>
                                <Icon className="size-4" aria-hidden />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-[15px] leading-tight">{x.title}</span>
                                <span className="mt-0.5 block truncate text-xs text-mist-500">{x.items.slice(0, 3).join(' · ')}</span>
                              </span>
                              <ArrowUpRight className="size-4 shrink-0 text-mist-300 transition-all group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-ink" aria-hidden />
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </Spotlight>
                </Reveal>
              )
            })}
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
          <Reveal><SectionHeading tone="dark" eyebrow="How we work" title={<>Six steps, <span className="accent">no surprises.</span></>} lead="From the first conversation to long-term support." /></Reveal>
          <Reveal className="mt-12"><Process /></Reveal>
        </div>
      </section>

      <section className="bg-white pb-20 sm:pb-28">
        <div className="container-x"><Reveal><SectionHeading eyebrow="Who we build for" title={<>Startups to <span className="accent-dark">institutions.</span></>} /></Reveal></div>
        <div className="container-x mt-10 grid gap-4 md:grid-cols-3">
          {[['team-table', 'Startups & SMEs', 'Ship faster', '/industries'], ['towers', 'Enterprises', 'Scale with confidence', '/industries'], ['documents', 'Government', 'Delivery with rigor', '/government-tenders']].map(([n, t, sub, to]) => (
            <Reveal key={n}><Link to={to} className="block">
              <Photo name={n} className="h-72 rounded-3xl sm:h-96">
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-900/90 via-midnight-900/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white"><span><span className="eyebrow block text-volt-300">{sub}</span><span className="mt-1 block text-2xl">{t}</span></span>
                  <span className="grid size-10 place-items-center rounded-full ring-1 ring-white/30 transition-all group-hover:bg-white group-hover:text-midnight-900"><ArrowUpRight className="size-4" aria-hidden /></span></div>
              </Photo>
            </Link></Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-mist-50 py-20 sm:py-28">
        <div className="absolute -right-32 top-10 size-96 rounded-full bg-volt-500/10 blur-[110px]" aria-hidden />
        <div className="container-x relative">
          <Reveal><SectionHeading eyebrow="Selected work" title={<>Things we have <span className="accent-dark">built.</span></>} /></Reveal>
          <Reveal className="mt-10"><WorkGrid /></Reveal>
        </div>
      </section>

      <section className="noise relative overflow-hidden bg-midnight-900 py-20 sm:py-28">
        <div className="container-x relative">
          <Reveal><SectionHeading tone="dark" eyebrow="Testimonials" title={<>What clients <span className="accent">say.</span></>} /></Reveal>
          <Reveal className="mt-10"><Testimonials /></Reveal>
        </div>
      </section>

      <section className="bg-mist-50 py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Enterprise & government" title={<>Built for organizations that <span className="accent-dark">run at scale.</span></>} lead="Portals, platforms and IT implementation, including RFP and tender-based projects." />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/government-tenders">Government &amp; Enterprises</Button>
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
              {PROJECT_TYPES.slice(0, -1).map((t) => (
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
