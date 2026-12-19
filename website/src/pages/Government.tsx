import { FileText, Globe, Smartphone, Workflow, Server, Handshake, Code2, Landmark } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, Placeholder, Reveal, SectionHeading, contactLink } from '../components/ui'

const AREAS = [
  { i: Landmark, t: 'Government technology solutions', d: 'Digital platforms and systems for departments, agencies and public institutions.' },
  { i: Code2, t: 'Custom software projects', d: 'Purpose-built applications aligned to documented functional and technical specifications.' },
  { i: Globe, t: 'Website & portal development', d: 'Accessible, secure and maintainable public-facing and internal portals.' },
  { i: Smartphone, t: 'Mobile applications', d: 'Mobile experiences for citizens, field teams and institutional users.' },
  { i: Workflow, t: 'Digital transformation', d: 'Process digitization and modernization of legacy systems in manageable phases.' },
  { i: Server, t: 'Enterprise IT implementation', d: 'Integration, deployment and rollout of enterprise systems.' },
  { i: FileText, t: 'RFP & tender opportunities', d: 'Technical responses to relevant RFPs, RFQs and institutional procurement opportunities.' },
  { i: Handshake, t: 'Partnerships & subcontracting', d: 'Implementation support to prime contractors and system integrators.' },
]

export default function Government() {
  return (
    <>
      <Seo meta={PAGES[3]} />
      <PageHero eyebrow="Government & Tenders" title={<>Technology delivery for <span className="text-gradient">government and institutions.</span></>} lead="Catalit AI is a technology company interested in government and institutional IT projects — including formal RFP, RFQ and tender processes — and in partnering with prime contractors on technical delivery.">
        <Button to={contactLink('Government tender / RFP')} variant="primary">Discuss a Government Project</Button>
        <Button to="#collaborate" variant="ghost-dark" arrow={false}>How to collaborate</Button>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="What we can deliver" title="Capabilities for public-sector and institutional projects" /></Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AREAS.map((a, i) => (
              <Reveal key={a.t} delay={(i % 4) * 0.05}>
                <div className="h-full rounded-3xl border border-mist-200 p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <a.i className="size-6 text-volt-600" aria-hidden />
                  <h3 className="mt-5 text-lg font-semibold">{a.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist-600">{a.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="collaborate" className="noise relative scroll-mt-20 overflow-hidden bg-midnight-900 py-20 sm:py-28">
        <div className="absolute -right-32 top-0 size-[460px] rounded-full bg-ultra-600/25 blur-[120px]" aria-hidden />
        <div className="container-x relative grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading tone="dark" eyebrow="Partner with us" title="Collaborate With Us on Technology Projects" lead="Government departments, institutions, prime contractors and implementation partners are welcome to contact Catalit AI to discuss technology requirements that fit our capabilities. We will tell you candidly whether a requirement is a good match." />
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to={contactLink('Government tender / RFP')} variant="primary">Discuss a Government Project</Button>
              <Button to={contactLink('Government tender / RFP')} variant="ghost-dark">Partner With Us</Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ol className="space-y-4">
              {[
                ['Share the requirement', 'Send the scope, RFP/tender reference or technical outline.'],
                ['Fit assessment', 'We review technical fit, timelines and any eligibility conditions.'],
                ['Solution & response', 'Where suitable, we prepare the technical approach, architecture and delivery plan.'],
                ['Delivery & reporting', 'Structured implementation with documentation and regular progress reporting.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <span className="font-mono text-sm text-volt-300">0{i + 1}</span>
                  <div><h3 className="font-semibold text-white">{t}</h3><p className="mt-1 text-sm text-white/60">{d}</p></div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist-50 py-20 sm:py-24">
        <div className="container-x max-w-4xl">
          <Reveal>
            <h2 className="text-2xl font-semibold sm:text-3xl">Company credentials &amp; procurement information</h2>
            <p className="mt-4 text-mist-600">Procurement teams typically need verified company details. These will be published here once supplied and confirmed; nothing is stated until it is.</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {['Legal entity name & registration details', 'Tax / GST registration', 'Relevant registrations & eligibility status', 'Certifications', 'Past performance & references'].map((k) => (
                <div key={k} className="rounded-2xl border border-mist-200 bg-white p-5">
                  <dt className="text-sm font-medium">{k}</dt>
                  <dd className="mt-2"><Placeholder>to be supplied &amp; verified</Placeholder></dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm text-mist-500">Tender eligibility and submission requirements are always confirmed against the official tender documents before any bid.</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
