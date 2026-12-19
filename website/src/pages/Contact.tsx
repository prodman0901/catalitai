import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { Button, PageHero, Placeholder } from '../components/ui'
import { SITE } from '../config/site'

export default function Contact() {
  return (
    <>
      <Seo meta={PAGES[5]} />
      <PageHero eyebrow="Contact" title={<>Let's discuss your <span className="accent">project.</span></>} lead="Chat with our project assistant, or reach us directly.">
        <Button to="/contact" variant="primary" arrow={false}><MessageCircle className="size-4" aria-hidden />Start a project chat</Button>
      </PageHero>
      <section className="bg-white py-14 sm:py-20">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Mail, k: 'Email', v: <a className="break-all hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> },
            { i: Phone, k: 'Phone', v: SITE.phone ? <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a> : <Placeholder>phone number</Placeholder> },
            { i: MapPin, k: 'Office', v: <Placeholder>registered office address</Placeholder> },
            { i: Clock, k: 'Hours', v: <Placeholder>business hours</Placeholder> },
          ].map(({ i: Icon, k, v }) => (
            <div key={k} className="rounded-3xl border border-mist-200 p-6">
              <Icon className="size-5 text-volt-600" aria-hidden /><p className="mt-5 text-sm text-mist-500">{k}</p><p className="mt-1 text-[15px]">{v}</p>
            </div>
          ))}
        </div>
        <p className="container-x mt-8 text-sm text-mist-600">Government departments and prime contractors: choose <strong>Government tender / RFP</strong> in the chat and include any tender reference.</p>
      </section>
    </>
  )
}
