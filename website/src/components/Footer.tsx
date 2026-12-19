import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import { NAV, SITE } from '../config/site'
import { SERVICES } from '../data/services'
import { Logo } from './Logo'
import { Button, Placeholder } from './ui'

export function Footer() {
  return (
    <footer className="noise relative overflow-hidden bg-midnight-950 text-white/65">
      <div className="absolute -bottom-48 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-volt-600/15 blur-[130px]" aria-hidden />
      <div className="container-x relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
              A technology and product engineering company. We take ideas, requirements and complex challenges and turn them into working digital solutions.
            </p>
            <div className="mt-7"><Button to="/contact" variant="primary">Discuss Your Project</Button></div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="eyebrow mb-4 !font-mono text-white/40">Explore</h3>
              <ul className="space-y-2.5 text-sm">
                {NAV.map((n) => <li key={n.to}><Link className="transition-colors hover:text-white" to={n.to}>{n.label}</Link></li>)}
              </ul>
            </div>
            <div>
              <h3 className="eyebrow mb-4 !font-mono text-white/40">Capabilities</h3>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map((s) => <li key={s.id}><Link className="transition-colors hover:text-white" to={`/services#${s.id}`}>{s.title}</Link></li>)}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="eyebrow mb-4 !font-mono text-white/40">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2"><Mail className="size-4 text-volt-300" aria-hidden /><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li className="flex items-center gap-2"><Phone className="size-4 text-volt-300" aria-hidden />
                  {SITE.phone ? <a className="hover:text-white" href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a> : <Placeholder tone="dark">phone number</Placeholder>}
                </li>
                <li><Placeholder tone="dark">registered office address</Placeholder></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Catalit AI. All rights reserved.</p>
          <p className="text-white/40">Building Intelligent Digital Solutions · {SITE.domain}</p>
        </div>
      </div>
    </footer>
  )
}
