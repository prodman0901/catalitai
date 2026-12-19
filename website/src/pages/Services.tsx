import { Check, AlertCircle, PackageCheck } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, Reveal, contactLink } from '../components/ui'
import { SERVICES } from '../data/services'
import { PILLARS } from '../data/pillars'
import { icon } from '../components/icons'

export default function Services() {
  return (
    <>
      <Seo meta={PAGES[1]} />
      <PageHero eyebrow="Services" title={<>Everything needed to take a project <span className="text-gradient">from idea to production.</span></>} lead="Six service areas across three disciplines — Build, Intelligence and Transform — delivered by one team.">
        <Button to="/contact" variant="primary">Discuss Your Project</Button>
      </PageHero>

      <div className="sticky top-[68px] z-30 border-b border-mist-200 bg-white/85 backdrop-blur-xl">
        <nav aria-label="Service categories" className="container-x flex gap-2 overflow-x-auto py-3">
          {SERVICES.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm text-mist-600 ring-1 ring-mist-200 transition hover:bg-midnight-900 hover:text-white">{s.title}</a>
          ))}
        </nav>
      </div>

      <div className="bg-white">
        {SERVICES.map((s, idx) => {
          const Icon = icon(s.icon)
          const pillar = PILLARS.find((p) => p.id === s.pillar)!
          return (
            <section key={s.id} id={s.id} className={`scroll-mt-32 py-20 sm:py-24 ${idx % 2 ? 'bg-mist-50' : ''}`}>
              <div className="container-x grid gap-12 lg:grid-cols-12">
                <Reveal className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl" style={{ background: `${pillar.accent}1f`, color: pillar.accent }}><Icon className="size-6" aria-hidden /></span>
                    <span className="eyebrow" style={{ color: pillar.accent }}>0{idx + 1} · {pillar.label}</span>
                  </div>
                  <h2 className="mt-5 text-3xl font-semibold sm:text-4xl">{s.title}</h2>
                  <p className="mt-4 leading-relaxed text-mist-600">{s.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.items.map((i) => <li key={i} className="rounded-full bg-white px-3 py-1 text-xs text-ink ring-1 ring-mist-200">{i}</li>)}
                  </ul>
                  <div className="mt-8"><Button to={contactLink(s.cta.type)}>{s.cta.label}</Button></div>
                </Reveal>
                <Reveal delay={0.1} className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                  <div className="rounded-3xl border border-mist-200 bg-white p-6">
                    <h3 className="flex items-center gap-2 text-base font-semibold"><AlertCircle className="size-5 text-ultra-600" aria-hidden />Problems it solves</h3>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-mist-600">
                      {s.problems.map((p) => <li key={p} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-ultra-500" />{p}</li>)}
                    </ul>
                  </div>
                  <div className="rounded-3xl bg-midnight-900 p-6 text-white">
                    <h3 className="flex items-center gap-2 text-base font-semibold"><PackageCheck className="size-5 text-volt-300" aria-hidden />Typical deliverables</h3>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/75">
                      {s.deliverables.map((d) => <li key={d} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-volt-300" aria-hidden />{d}</li>)}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </section>
          )
        })}
      </div>
    </>
  )
}
