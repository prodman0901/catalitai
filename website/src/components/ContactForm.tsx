import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, Loader2, Mail, AlertTriangle } from 'lucide-react'
import { SITE } from '../config/site'
import { PROJECT_TYPES } from '../data/process'
import { track } from '../lib/analytics'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mailto'
const field = 'w-full rounded-xl border border-mist-200 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-mist-500/70 transition focus:border-volt-500 focus:outline-none focus:ring-4 focus:ring-volt-500/15'
const label = 'mb-1.5 block text-sm font-medium text-ink'

/**
 * Submission architecture:
 *  1. If VITE_FORM_ENDPOINT is set (e.g. Formspree), POST JSON/FormData to it.
 *  2. Otherwise fall back to a pre-filled mailto: message to SITE.email – nothing is silently dropped.
 * No credentials live in this file. GitHub Pages cannot host a backend; see README for options.
 */
export function ContactForm() {
  const [params] = useSearchParams()
  const initialType = PROJECT_TYPES.find((t) => t === params.get('type')) ?? ''
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const started = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (initialType && formRef.current) formRef.current.elements.namedItem('project_type') && ((formRef.current.elements.namedItem('project_type') as HTMLSelectElement).value = initialType)
  }, [initialType])

  const onStart = () => { if (!started.current) { started.current = true; track('form_start') } }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); return }
    const data = new FormData(form)
    if (data.get('website')) return // honeypot
    data.delete('website')
    const type = String(data.get('project_type') || '')

    if (!SITE.formEndpoint) {
      const body = [...data.entries()].filter(([, v]) => typeof v === 'string' && v).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`).join('\n')
      const href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Project inquiry – ${type || 'General'}`)}&body=${encodeURIComponent(body)}`
      track('form_submit', { mode: 'mailto', type })
      window.location.href = href
      setStatus('mailto')
      return
    }

    setStatus('sending'); setError('')
    try {
      const res = await fetch(SITE.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      track('form_submit', { mode: 'endpoint', type })
      setStatus('sent'); form.reset()
    } catch (err) {
      track('form_error', { type })
      setError(err instanceof Error ? err.message : 'Unknown error')
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-emerald-900">
        <CheckCircle2 className="size-8" aria-hidden />
        <h3 className="mt-4 text-2xl font-semibold">Thank you — we've received your inquiry.</h3>
        <p className="mt-2 text-sm text-emerald-800">Our team will review the details and respond with next steps.</p>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={onStart} noValidate={false} className="space-y-5" aria-describedby="form-note">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className={label} htmlFor="name">Name *</label><input className={field} id="name" name="name" required autoComplete="name" /></div>
        <div><label className={label} htmlFor="org">Company / Organization *</label><input className={field} id="org" name="organization" required autoComplete="organization" /></div>
        <div><label className={label} htmlFor="email">Work email *</label><input className={field} id="email" name="email" type="email" required autoComplete="email" /></div>
        <div><label className={label} htmlFor="phone">Phone number</label><input className={field} id="phone" name="phone" type="tel" autoComplete="tel" /></div>
      </div>
      <div>
        <label className={label} htmlFor="type">Project type *</label>
        <select className={field} id="type" name="project_type" required defaultValue={initialType}>
          <option value="" disabled>Select a project type</option>
          {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label className={label} htmlFor="budget">Estimated budget <span className="font-normal text-mist-500">(optional)</span></label><input className={field} id="budget" name="budget" placeholder="e.g. a range or 'not sure yet'" /></div>
        <div><label className={label} htmlFor="timeline">Project timeline <span className="font-normal text-mist-500">(optional)</span></label><input className={field} id="timeline" name="timeline" placeholder="e.g. launch within 3 months" /></div>
      </div>
      <div><label className={label} htmlFor="desc">Project description *</label><textarea className={field} id="desc" name="description" rows={6} required minLength={20} placeholder="What are you trying to achieve? Include any tender / RFP reference if relevant." /></div>
      {SITE.allowAttachments && (
        <div><label className={label} htmlFor="file">Attachment <span className="font-normal text-mist-500">(optional)</span></label><input className={`${field} file:mr-4 file:rounded-lg file:border-0 file:bg-mist-100 file:px-3 file:py-1.5 file:text-sm`} id="file" name="attachment" type="file" /></div>
      )}
      <p id="form-note" className="text-xs leading-relaxed text-mist-500">
        {SITE.formEndpoint
          ? 'We use the details you submit only to respond to your inquiry.'
          : <>Form service not configured yet: submitting opens a pre-filled email to {SITE.email}. File attachments need a form backend — see the README.</>}
      </p>
      {status === 'error' && (
        <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertTriangle className="size-5 shrink-0" aria-hidden />
          <p>We couldn't send your message ({error}). Please email us directly at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        </div>
      )}
      {status === 'mailto' && (
        <div role="status" className="flex gap-3 rounded-xl border border-volt-500/30 bg-volt-500/5 p-4 text-sm text-ink">
          <Mail className="size-5 shrink-0 text-volt-600" aria-hidden />
          <p>Your email app should have opened with the details pre-filled. If not, write to <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        </div>
      )}
      <button type="submit" disabled={status === 'sending'} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-volt-500 to-volt-600 px-7 py-3.5 text-sm font-medium text-white shadow-[0_8px_24px_-8px_rgb(61_123_255/.6)] transition hover:from-volt-400 hover:to-volt-500 disabled:opacity-60 sm:w-auto">
        {status === 'sending' ? <><Loader2 className="size-4 animate-spin" aria-hidden /> Sending…</> : 'Send Project Inquiry'}
      </button>
    </form>
  )
}
