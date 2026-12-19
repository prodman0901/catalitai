import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, Reveal, contactLink } from '../components/ui'
import { INDUSTRIES } from '../data/industries'
import { icon } from '../components/icons'

export default function Industries() {
  return (
    <>
      <Seo meta={PAGES[2]} />
      <PageHero eyebrow="Industries" title={<>Technology that fits <span className="text-gradient">how your sector works.</span></>} lead="The sectors where we focus our solutions. Use cases below illustrate the kinds of problems we can help solve; they are not claims of past engagements.">
        <Button to="/contact" variant="primary">Discuss Your Project</Button>
      </PageHero>
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x grid gap-5 md:grid-cols-2">
          {INDUSTRIES.map((x, i) => {
            const Icon = icon(x.icon)
            return (
              <Reveal key={x.id} delay={(i % 2) * 0.06}>
                <article id={x.id} className="scroll-mt-28 h-full rounded-3xl border border-mist-200 bg-white p-7 transition-shadow hover:shadow-xl">
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-midnight-900 text-volt-300"><Icon className="size-6" aria-hidden /></span>
                    <span className="eyebrow text-mist-500">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h2 className="mt-6 text-2xl font-semibold">{x.title}</h2>
                  <p className="mt-2 text-mist-600">{x.summary}</p>
                  <p className="eyebrow mt-6 text-volt-600">Example use cases</p>
                  <ul className="mt-3 space-y-2 text-sm text-ink">
                    {x.useCases.map((u) => <li key={u} className="flex gap-2.5"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-ultra-500" />{u}</li>)}
                  </ul>
                  <div className="mt-6"><Button to={contactLink()} variant="ghost-light" className="!px-4 !py-2">Discuss a {x.title.split(' ')[0]} project</Button></div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
