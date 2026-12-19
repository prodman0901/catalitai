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
  return (
    <>
      <Seo meta={PAGES[4]} />
      <PageHero eyebrow="About" title={<>A partner that <span className="accent">builds what it promises.</span></>} lead="Catalit AI is a technology and product engineering company. We turn ideas and requirements into working digital products." />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x grid gap-4 sm:grid-cols-2">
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
