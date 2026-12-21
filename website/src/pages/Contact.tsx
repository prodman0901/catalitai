import { Mail, MessageCircle } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, Photo, PageHero } from '../components/ui'
import { SITE } from '../config/site'

export default function Contact() {
  return (
    <>
      <Seo meta={PAGES[5]} />
      <PageHero image="pair" eyebrow="Contact" title={<>Let's discuss your <span className="accent">project.</span></>} lead="Chat with our project assistant, or email us directly.">
        <Button to="/contact" variant="primary" arrow={false}><MessageCircle className="size-4" aria-hidden />Start a project chat</Button>
      </PageHero>
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid items-center gap-8 lg:grid-cols-2">
          <div>
          <a href={`mailto:${SITE.email}`} className="group flex items-center gap-5 rounded-3xl border border-mist-200 p-6 transition-all hover:-translate-y-0.5 hover:border-volt-500/40 hover:shadow-lg sm:p-8">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-midnight-900 text-volt-300"><Mail className="size-5" aria-hidden /></span>
            <span className="min-w-0"><span className="block text-sm text-mist-500">Email</span><span className="block break-all text-xl sm:text-2xl">{SITE.email}</span></span>
          </a>
          <p className="mt-6 text-sm text-mist-600">Government departments and prime contractors: choose <strong>Government tender / RFP</strong> in the chat and include any tender reference.</p>
          </div>
          <Photo name="desk-top" alt="" className="h-64 rounded-3xl sm:h-96"><div className="absolute inset-0 bg-gradient-to-t from-midnight-900/50 to-transparent" /></Photo>
        </div>
      </section>
    </>
  )
}
