import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, Reveal } from '../components/ui'
import { Spotlight } from '../components/Spotlight'
import { INDUSTRIES } from '../data/industries'
import { icon } from '../components/icons'

export default function Industries() {
  return (
    <>
      <Seo meta={PAGES[2]} />
      <PageHero eyebrow="Industries" title={<>Technology for <span className="accent">your sector.</span></>} lead="Where we focus. Use cases are illustrative, not claims of past work.">
        <Button to="/contact" variant="primary">Discuss Your Project</Button>
      </PageHero>
      <section className="bg-white py-12 sm:py-20">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((x, i) => {
            const Icon = icon(x.icon)
            return (
              <Reveal key={x.id} delay={(i % 3) * 0.05}>
                <Spotlight as="article" id={x.id} className="scroll-mt-28 h-full rounded-3xl border border-mist-200 p-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                  <Icon className="size-6 text-volt-600" aria-hidden />
                  <h2 className="mt-8 text-xl">{x.title}</h2>
                  <p className="mt-2 text-sm text-mist-600">{x.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {x.useCases.map((u) => <li key={u} className="rounded-full bg-mist-100 px-2.5 py-1 text-[11px] text-mist-600">{u}</li>)}
                  </ul>
                </Spotlight>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
