import { Compass, Hammer, Handshake, Lightbulb } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, Placeholder, Reveal, SectionHeading, contactLink } from '../components/ui'

const VALUES = [
  { i: Compass, t: 'Technology-first approach', d: 'We start from the engineering reality — architecture, data, integration, security — so ideas are grounded in what will work in production.' },
  { i: Hammer, t: 'Practical solutions', d: 'We commit to building things people actually use: focused scope, measurable outcomes and software that is simple to operate.' },
  { i: Lightbulb, t: 'Innovation with execution', d: 'We adopt new technology, including AI, where it earns its place — and pair it with disciplined delivery.' },
  { i: Handshake, t: 'Long-term relationships', d: 'Launch is a milestone, not the end. We plan for support, iteration and growth with the people we work with.' },
]

export default function About() {
  return (
    <>
      <Seo meta={PAGES[4]} />
      <PageHero eyebrow="About Catalit AI" title={<>A technology partner that <span className="text-gradient">builds what it promises.</span></>} lead="Catalit AI is a technology solutions and product engineering company. We help startups, businesses, enterprises and public institutions turn ideas, requirements and operational challenges into working digital products." />
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><SectionHeading eyebrow="Who we are" title="Engineering-led, outcome-focused" /></Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-mist-600 lg:col-span-7">
            <p>We are not just a website agency or an AI consultancy. Catalit AI designs, engineers and delivers complete technology solutions — from AI-powered applications and custom software to enterprise platforms and government technology projects.</p>
            <p>Our work starts with understanding the problem. We then define an architecture, design the experience, build and test the solution, and support it after launch.</p>
          </Reveal>
        </div>
      </section>
      <section className="bg-mist-50 py-20 sm:py-28">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="How we think" title="What guides our work" /></Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.t} delay={(i % 2) * 0.06}>
                <div className="h-full rounded-3xl border border-mist-200 bg-white p-8">
                  <v.i className="size-7 text-ultra-600" aria-hidden />
                  <h3 className="mt-5 text-xl font-semibold">{v.t}</h3>
                  <p className="mt-2 leading-relaxed text-mist-600">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-20 sm:py-24">
        <div className="container-x max-w-4xl">
          <Reveal>
            <h2 className="text-2xl font-semibold sm:text-3xl">Company details</h2>
            <ul className="mt-6 space-y-3 text-mist-600">
              {['Leadership & team introduction', 'Founding information', 'Company registration & location', 'Certifications & partnerships'].map((k) => (
                <li key={k} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-mist-200 px-5 py-4"><span className="text-ink">{k}</span><Placeholder>to be supplied</Placeholder></li>
              ))}
            </ul>
          </Reveal>
          <div className="mt-10"><Button to={contactLink()}>Get in Touch</Button></div>
        </div>
      </section>
    </>
  )
}
