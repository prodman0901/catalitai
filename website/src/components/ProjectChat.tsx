import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Check, Loader2, RotateCcw, X } from 'lucide-react'
import { SITE } from '../config/site'
import { PROJECT_TYPES } from '../data/process'
import { track } from '../lib/analytics'
import { LogoMark } from './Logo'

type Step = { key: string; ask: string; kind: 'choice' | 'text' | 'email' | 'tel' | 'long'; optional?: boolean; placeholder?: string }
const STEPS: Step[] = [
  { key: 'project_type', ask: 'What kind of project are you thinking about?', kind: 'choice' },
  { key: 'name', ask: 'Great. What is your name?', kind: 'text', placeholder: 'Your name' },
  { key: 'organization', ask: 'Which company or organization are you with?', kind: 'text', placeholder: 'Company / organization' },
  { key: 'email', ask: 'What is the best work email to reach you on?', kind: 'email', placeholder: 'name@company.com' },
  { key: 'description', ask: 'Tell us about the project. What are you trying to achieve? Include any tender or RFP reference if relevant.', kind: 'long', placeholder: 'Describe your project…' },
  { key: 'timeline', ask: 'Any target timeline? (optional)', kind: 'text', optional: true, placeholder: 'e.g. launch within 3 months' },
  { key: 'budget', ask: 'And an estimated budget range? (optional)', kind: 'text', optional: true, placeholder: 'e.g. a range, or "not sure yet"' },
  { key: 'phone', ask: 'Last one: a phone number, if you would like a call. (optional)', kind: 'tel', optional: true, placeholder: '+00 000 000 0000' },
]
type Msg = { from: 'bot' | 'user'; text: string }
type Answers = Record<string, string>
const LABEL: Record<string, string> = { project_type: 'Project type', name: 'Name', organization: 'Organization', email: 'Email', description: 'Project', timeline: 'Timeline', budget: 'Budget', phone: 'Phone' }

/**
 * Guided project-intake chat (scripted, not AI). Collects answers, shows a summary, and only sends after the user confirms.
 * Delivery: POST to VITE_FORM_ENDPOINT if set, otherwise a pre-filled mailto: to SITE.email.
 */
export function ProjectChat({ presetType, onRestart, onClose }: { presetType?: string; onRestart: () => void; onClose: () => void }) {
  const preset = PROJECT_TYPES.find((t) => t === presetType)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [answers, setAnswers] = useState<Answers>({})
  const [step, setStep] = useState(0)
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const [err, setErr] = useState('')
  const [phase, setPhase] = useState<'chat' | 'review' | 'sending' | 'sent' | 'mailto' | 'error'>('chat')
  const endRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null)
  const started = useRef(false)

  const botSay = (text: string, then?: () => void) => {
    setTyping(true)
    setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { from: 'bot', text }]); then?.() }, 550)
  }

  useEffect(() => {
    if (started.current) return
    started.current = true
    setMsgs([{ from: 'bot', text: `Hi! I'm Catalit AI's project assistant (a guided chat, not an AI). A few quick questions, then you review and send.` }])
    if (preset) {
      setAnswers({ project_type: preset })
      setStep(1)
      setTimeout(() => botSay(`You're interested in: ${preset}. ${STEPS[1].ask}`), 400)
    } else setTimeout(() => botSay(STEPS[0].ask), 400)
  }, [preset])

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }) }, [msgs, typing, phase])
  useEffect(() => { if (!typing) inputRef.current?.focus({ preventScroll: true }) }, [typing, step, phase])

  const cur = STEPS[step]
  function answer(value: string) {
    if (!started.current) return
    if (step === 0 && msgs.length) track('chat_start')
    const v = value.trim()
    const next = { ...answers, [cur.key]: v }
    setAnswers(next); setInput(''); setErr('')
    setMsgs((m) => [...m, { from: 'user', text: v || 'Skipped' }])
    if (step + 1 < STEPS.length) { setStep(step + 1); botSay(STEPS[step + 1].ask) }
    else { setStep(step + 1); botSay('Thanks! Please review your details below. Nothing is sent until you confirm.', () => setPhase('review')) }
  }
  function submit(e: FormEvent) {
    e.preventDefault()
    const v = input.trim()
    if (!v && !cur.optional) return setErr('Please add an answer to continue.')
    if (cur.kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return setErr('That email does not look right. Please check it.')
    if (cur.key === 'description' && v.length < 20) return setErr('A little more detail helps (at least 20 characters).')
    answer(v)
  }

  async function send() {
    const type = answers.project_type || ''
    if (!SITE.formEndpoint) {
      const body = STEPS.filter((s) => answers[s.key]).map((s) => `${LABEL[s.key]}: ${answers[s.key]}`).join('\n')
      track('chat_submit', { mode: 'mailto', type })
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Project inquiry – ${type || 'General'}`)}&body=${encodeURIComponent(body)}`
      return setPhase('mailto')
    }
    setPhase('sending')
    try {
      const fd = new FormData(); STEPS.forEach((s) => answers[s.key] && fd.append(s.key, answers[s.key])); fd.append('_subject', `Project inquiry – ${type}`)
      const res = await fetch(SITE.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error(String(res.status))
      track('chat_submit', { mode: 'endpoint', type }); setPhase('sent')
    } catch { track('chat_error', { type }); setPhase('error') }
  }

  const showInput = phase === 'chat' && step < STEPS.length && !typing && !(step === 0)
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center gap-3 border-b border-mist-200 px-4 py-3">
        <span className="grid size-8 place-items-center rounded-full bg-midnight-900"><LogoMark size={18} /></span>
        <div className="flex-1"><p className="text-sm font-medium leading-tight">Project assistant</p><p className="text-[11px] text-mist-500">Guided intake · answered by our team</p></div>
        <button onClick={onClose} aria-label="Close chat" className="grid size-8 place-items-center rounded-full text-mist-500 hover:bg-mist-100"><X className="size-4" aria-hidden /></button>
      </div>

      <div role="log" aria-live="polite" aria-label="Conversation" className="flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-4 py-4">
        {msgs.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.from === 'user' ? 'justify-end' : ''}`}>
            <p className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${m.from === 'user' ? 'rounded-br-md bg-midnight-900 text-white' : 'rounded-bl-md bg-mist-100 text-ink'}`}>{m.text}</p>
          </motion.div>
        ))}
        {typing && (
          <div className="flex" aria-label="Assistant is typing"><span className="flex gap-1 rounded-2xl rounded-bl-md bg-mist-100 px-4 py-3.5">
            {[0, 1, 2].map((d) => <motion.i key={d} className="size-1.5 rounded-full bg-mist-500" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: d * 0.15 }} />)}
          </span></div>
        )}

        {step === 0 && !typing && phase === 'chat' && msgs.length > 1 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {PROJECT_TYPES.map((t) => <button key={t} onClick={() => answer(t)} className="rounded-full border border-mist-200 px-3.5 py-2 text-sm transition-all hover:border-volt-500 hover:bg-volt-500/5 hover:text-volt-600">{t}</button>)}
          </div>
        )}

        {phase === 'review' && (
          <div className="rounded-2xl border border-mist-200 p-4 text-sm">
            <dl className="space-y-2">
              {STEPS.filter((s) => answers[s.key]).map((s) => <div key={s.key} className="grid grid-cols-[6.5rem_1fr] gap-2"><dt className="text-mist-500">{LABEL[s.key]}</dt><dd className="whitespace-pre-wrap">{answers[s.key]}</dd></div>)}
            </dl>
            <p className="mt-4 text-xs text-mist-500">By sending, you agree we may use these details only to respond to your inquiry.{!SITE.formEndpoint && ` This opens an email to ${SITE.email} for you to send.`}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={send} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-volt-500 to-volt-600 px-5 py-2.5 text-sm font-medium text-white transition hover:from-volt-400 hover:to-volt-500">Send to Catalit AI</button>
              <button onClick={onRestart} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm text-mist-600 ring-1 ring-mist-200 hover:bg-mist-50"><RotateCcw className="size-3.5" aria-hidden />Start over</button>
            </div>
          </div>
        )}
        {phase === 'sending' && <p className="flex items-center gap-2 text-sm text-mist-600"><Loader2 className="size-4 animate-spin" aria-hidden />Sending…</p>}
        {phase === 'sent' && <p role="status" className="flex items-start gap-2 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900"><Check className="mt-0.5 size-4 shrink-0" aria-hidden />Thank you. Your inquiry has been sent and our team will be in touch.</p>}
        {phase === 'mailto' && <p role="status" className="rounded-2xl bg-volt-500/5 p-4 text-sm">Your email app should have opened with everything pre-filled. Press send there to finish, or write to <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>}
        {phase === 'error' && (
          <div role="alert" className="rounded-2xl bg-red-50 p-4 text-sm text-red-800">We couldn't send that. Please email us at <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.
            <button onClick={send} className="ml-2 underline">Try again</button></div>
        )}
        <div ref={endRef} />
      </div>

      {showInput && (
        <form onSubmit={submit} noValidate className="border-t border-mist-200 p-2.5">
          {err && <p role="alert" className="px-2 pb-2 text-xs text-red-600">{err}</p>}
          <div className="flex items-end gap-2">
            {cur.kind === 'long'
              ? <textarea ref={inputRef} aria-label={cur.ask} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit() } }} rows={3} placeholder={cur.placeholder} className="min-h-[3rem] flex-1 min-w-0 resize-none rounded-2xl border border-mist-200 px-4 py-2.5 text-base sm:text-sm focus:border-volt-500 focus:outline-none focus:ring-4 focus:ring-volt-500/15" />
              : <input ref={inputRef} aria-label={cur.ask} type={cur.kind === 'email' ? 'email' : cur.kind === 'tel' ? 'tel' : 'text'} autoComplete={cur.key === 'email' ? 'email' : cur.key === 'name' ? 'name' : cur.key === 'organization' ? 'organization' : cur.kind === 'tel' ? 'tel' : 'off'} value={input} onChange={(e) => setInput(e.target.value)} placeholder={cur.placeholder} className="h-11 flex-1 min-w-0 rounded-full border border-mist-200 px-4 text-base sm:text-sm focus:border-volt-500 focus:outline-none focus:ring-4 focus:ring-volt-500/15" />}
            {cur.optional && !input && <button type="button" onClick={() => answer('')} className="h-11 rounded-full px-3 text-sm text-mist-600 ring-1 ring-mist-200 hover:bg-mist-50">Skip</button>}
            <button type="submit" aria-label="Send answer" className="grid size-11 shrink-0 place-items-center rounded-full bg-midnight-900 text-white transition hover:bg-volt-600"><ArrowUp className="size-5" aria-hidden /></button>
          </div>
        </form>
      )}
          </div>
  )
}
