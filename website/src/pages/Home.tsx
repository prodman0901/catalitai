import { Link } from 'react-router-dom'
import { ArrowUpRight, ShieldCheck, Layers, Eye, FileCheck2, Wrench, MessagesSquare } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, Reveal, SectionHeading, contactLink } from '../components/ui'
import { HeroVisual } from '../components/HeroVisual'
import { Marquee } from '../components/Marquee'
import { PillarExplorer } from '../components/PillarExplorer'
import { ProcessTimeline } from '../components/ProcessTimeline'
import { SERVICES } from '../data/services'
import { INDUSTRIES } from '../data/industries'
import { AUDIENCES, PROJECT_TYPES } from '../data/process'
import { icon } from '../components/icons'
import { PILLARS } from '../data/pillars'

const WHY = [
  { icon: Layers, t: 'One partner, end to end', d: 'Strategy, design, engineering, deployment and support under a single accountable team.' },
  { icon: ShieldCheck, t: 'Enterprise-ready discipline', d: 'Documented architecture, security-minded engineering and structured delivery governance.' },
  { icon: Wrench, t: 'Built to be maintained', d: 'Clean, tested code and handover documentation so you are never locked in.' },
  { icon: Eye, t: 'Transparent by default', d: 'Clear scope, regular progress visibility and honest conversations about trade-offs.' },
  { icon: FileCheck2, t: 'Procurement-aware', d: 'Comfortable working to formal RFP specifications, compliance documentation and reporting.' },
  { icon: MessagesSquare, t: 'Practical AI, not hype', d: 'We apply AI where it measurably helps and say so plainly where it does not.' },
]

export default function Home() {
  return (
    <>
      <Seo meta={PAGES[0]} />

      {/* HERO */}
      <section className="noise relative overflow-hidden bg-midnight-900 pt-28 sm:pt-32">
        <div className="grid-bg absolute inset-0" aria-hidden />
        <div className="absolute -top-40 -left-32 h-[520px] w-[720px] rounded-full bg-volt-600/25 blur-[130px]" aria-hidden />
        <div className="absolute -right-40 top-40 h-[420px] w-[520px] rounded-full bg-ultra-600/25 blur-[130px]" aria-hidden />
        <div className="container-x relative grid items-center gap-10 pb-16 lg:grid-cols-12 lg:pb-24">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-volt-300">
              <span className="size-1.5 rounded-full bg-volt-400" /> Catalit AI · Technology &amp; Innovation
            </p>
            <h1 className="text-[2.6rem] font-semibold leading-[1.02] text-white sm:text-6xl xl:text-[4.4rem]">
              We turn ambitious ideas into <span className="text-gradient">intelligent technology.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              From custom software and AI-powered applications to enterprise platforms and government technology projects, Catalit AI helps organizations turn complex ideas into real-world solutions.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/contact" variant="primary">Discuss Your Project</Button>
              <Button to="/services" variant="ghost-dark">Explore Our Services</Button>
            </div>
          </div>
          <div className="lg:col-span-6"><HeroVisual /></div>
        </div>
      </section>
      <Marquee />

      {/* WHAT WE DO */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="What we do" title={<>Three disciplines. <span className="text-gradient-dark">One engineering team.</span></>} lead="Catalit AI is a technology solutions and product engineering company. We design, build and deliver complete solutions — not isolated deliverables." /></Reveal>
          <Reveal className="mt-14"><PillarExplorer /></Reveal>
        </div>
      </section>

      {/* SERVICES BENTO */}
      <section className="relative overflow-hidden bg-mist-50 py-24 sm:py-32">
        <div className="grid-bg-light absolute inset-0" aria-hidden />
        <div className="container-x relative">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal><SectionHeading eyebrow="Core capabilities" title="What we can build together" /></Reveal>
            <Button to="/services" variant="ghost-light">All services</Button>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-6">
            {SERVICES.map((s, idx) => {
              const Icon = icon(s.icon)
              const pillar = PILLARS.find((p) => p.id === s.pillar)!
              const span = ['md:col-span-3', 'md:col-span-3', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2', 'md:col-span-6'][idx]
              const feature = idx === 5
              return (
                <Reveal key={s.id} delay={idx * 0.05} className={span}>
                  <Link to={`/services#${s.id}`} className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${feature ? 'border-transparent bg-midnight-900 text-white md:flex-row md:items-center md:gap-10 md:p-10' : 'border-mist-200 bg-white hover:border-volt-500/40'}`}>
                    <div className={feature ? 'md:w-1/2' : ''}>
                      <div className="flex items-center justify-between">
                        <span className="grid size-11 place-items-center rounded-xl" style={{ background: `${pillar.accent}1f`, color: pillar.accent }}><Icon className="size-5" aria-hidden /></span>
                        <span className="eyebrow" style={{ color: pillar.accent }}>{pillar.label}</span>
                      </div>
                      <h3 className={`mt-6 text-xl font-semibold ${feature ? 'sm:text-3xl' : ''}`}>{s.title}</h3>
                      <p className={`mt-3 text-sm leading-relaxed ${feature ? 'text-white/65' : 'text-mist-600'}`}>{s.summary}</p>
                    </div>
                    <ul className={`mt-5 flex flex-wrap gap-2 ${feature ? 'md:mt-0 md:w-1/2' : ''}`}>
                      {s.items.slice(0, feature ? 5 : 3).map((it) => (
                        <li key={it} className={`rounded-full px-3 py-1 text-xs ${feature ? 'bg-white/10 text-white/80' : 'bg-mist-100 text-mist-600'}`}>{it}</li>
                      ))}
                    </ul>
                    <ArrowUpRight className="absolute bottom-6 right-6 size-5 opacity-0 transition-all group-hover:opacity-100" aria-hidden />
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="noise relative overflow-hidden bg-midnight-900 py-24 sm:py-32">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-ultra-600/20 blur-[120px]" aria-hidden />
        <div className="container-x relative">
          <Reveal><SectionHeading tone="dark" eyebrow="How we work" title="A clear path from idea to scale" lead="A structured delivery framework that keeps scope, quality and communication predictable at every stage." /></Reveal>
          <div className="mt-16"><ProcessTimeline /></div>
        </div>
      </section>

      {/* AUDIENCES */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="Who we work with" title="The right starting point for every kind of project" lead="Whether you are validating an idea or responding to a formal requirement, choose the path that fits." /></Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-mist-200 bg-mist-200 sm:grid-cols-2 lg:grid-cols-5">
            {AUDIENCES.map((a) => {
              const Icon = icon(a.icon)
              return (
                <Link key={a.who} to={contactLink(a.type)} className="group flex flex-col bg-white p-6 transition-colors hover:bg-mist-50">
                  <Icon className="size-6 text-volt-600" aria-hidden />
                  <h3 className="mt-6 text-lg font-semibold">{a.who}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-600">{a.need}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-volt-600">{a.cta}<ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden /></span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-mist-50 py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal><SectionHeading eyebrow="Industries we serve" title="Technology for organizations across sectors" /></Reveal>
            <Button to="/industries" variant="ghost-light">View industries</Button>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {INDUSTRIES.map((x, idx) => {
              const Icon = icon(x.icon)
              return (
                <Reveal key={x.id} delay={idx * 0.03}>
                  <Link to={`/industries#${x.id}`} className="group flex h-full items-center gap-3 rounded-2xl border border-mist-200 bg-white p-4 transition-all hover:border-volt-500/40 hover:shadow-md">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-mist-100 text-volt-600 transition-colors group-hover:bg-volt-500 group-hover:text-white"><Icon className="size-5" aria-hidden /></span>
                      <span className="text-sm font-medium leading-snug">{x.title}</span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* GOVERNMENT & ENTERPRISE */}
      <section className="noise relative overflow-hidden bg-midnight-950 py-24 sm:py-32">
        <div className="absolute right-0 top-0 h-[480px] w-[480px] rounded-full bg-volt-600/20 blur-[130px]" aria-hidden />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading tone="dark" eyebrow="Government & enterprise" title={<>Technology for institutions that <span className="text-gradient">run at scale.</span></>} lead="We welcome conversations with government departments, institutions and prime contractors about portals, platforms, mobile applications and IT implementation — including RFP, RFQ and tender-based projects." />
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/government-tenders" variant="primary">Government &amp; Tenders</Button>
              <Button to={contactLink('Government tender / RFP')} variant="ghost-dark">Discuss a Government Tender</Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8">
              <p className="eyebrow text-volt-300">Where we can help</p>
              <ul className="mt-5 divide-y divide-white/10">
                {['Citizen and stakeholder portals', 'Custom software for departments and institutions', 'Mobile applications for field and public use', 'Digital transformation and legacy modernization', 'Enterprise IT implementation', 'Subcontracting and implementation partnerships'].map((t) => (
                  <li key={t} className="flex items-center justify-between gap-4 py-3.5 text-sm text-white/80">{t}<span className="size-1.5 rounded-full bg-ultra-400" /></li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY */}
      <section className="bg-white py-24 sm:py-32">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="Why Catalit AI" title="Engineering substance over buzzwords" lead="What you can expect when you work with us." /></Reveal>
          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w.t} delay={i * 0.05}>
                <w.icon className="size-6 text-ultra-600" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold">{w.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-600">{w.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-4 sm:px-6">
        <div className="noise relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-midnight-900 px-6 py-20 text-center sm:px-12 sm:py-28">
          <div className="grid-bg absolute inset-0" aria-hidden />
          <div className="absolute left-1/2 top-0 h-80 w-[720px] -translate-x-1/2 rounded-full bg-volt-600/30 blur-[120px]" aria-hidden />
          <div className="relative mx-auto max-w-3xl">
            <p className="eyebrow text-volt-300">Start a project</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">Have a project in mind? Let's talk.</h2>
            <p className="mx-auto mt-5 max-w-xl text-white/65">Tell us about your idea, requirement or tender. We respond with practical next steps, not a sales script.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {PROJECT_TYPES.slice(0, 8).map((t) => (
                <Link key={t} to={contactLink(t)} className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/75 transition-colors hover:border-volt-300 hover:text-white">{t}</Link>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button to="/contact" variant="primary">Discuss Your Project</Button>
              <Button to="/contact" variant="ghost-dark">Request a Consultation</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
