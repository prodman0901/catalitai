import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { Seo } from '../components/Seo'
import { PAGES } from '../config/seo'
import { PageHero, Placeholder } from '../components/ui'
import { ContactForm } from '../components/ContactForm'
import { SITE } from '../config/site'

export default function Contact() {
  return (
    <>
      <Seo meta={PAGES[5]} />
      <PageHero eyebrow="Contact" title={<>Discuss your <span className="text-gradient">project.</span></>} lead="Tell us what you are trying to build or solve — a startup MVP, an enterprise platform, an AI initiative or a government tender. We will respond with practical next steps." />
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7"><ContactForm /></div>
          <aside className="lg:col-span-5" aria-label="Other ways to reach us">
            <div className="rounded-3xl bg-midnight-900 p-8 text-white">
              <h2 className="text-xl font-semibold">Prefer to reach out directly?</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-3"><Mail className="mt-0.5 size-5 text-volt-300" aria-hidden /><div><p className="text-white/50">Email</p><a className="hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></div></li>
                <li className="flex gap-3"><Phone className="mt-0.5 size-5 text-volt-300" aria-hidden /><div><p className="text-white/50">Phone</p>{SITE.phone ? <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a> : <Placeholder tone="dark">phone number</Placeholder>}</div></li>
                <li className="flex gap-3"><MapPin className="mt-0.5 size-5 text-volt-300" aria-hidden /><div><p className="text-white/50">Office</p><Placeholder tone="dark">registered office address</Placeholder></div></li>
                <li className="flex gap-3"><Clock className="mt-0.5 size-5 text-volt-300" aria-hidden /><div><p className="text-white/50">Business hours</p><Placeholder tone="dark">business hours &amp; time zone</Placeholder></div></li>
              </ul>
            </div>
            <div className="mt-5 rounded-3xl border border-mist-200 p-8">
              <h2 className="text-lg font-semibold">Government departments &amp; prime contractors</h2>
              <p className="mt-2 text-sm leading-relaxed text-mist-600">Select <strong>Government tender / RFP</strong> as the project type and include any tender reference, deadline and scope summary.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
