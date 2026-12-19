import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Button } from './ui'

type N = { id: string; label: string; note: string; x: number; y: number }
interface Preset { id: string; chip: string; type: string; nodes: N[]; edges: [string, string][] }

const PRESETS: Preset[] = [
  { id: 'app', chip: 'A customer mobile app', type: 'Mobile application',
    nodes: [
      { id: 'app', label: 'Mobile app', note: 'iOS and Android experience for your customers.', x: 70, y: 160 },
      { id: 'api', label: 'API layer', note: 'Secure services that power the app and integrations.', x: 250, y: 160 },
      { id: 'db', label: 'Database', note: 'Reliable storage for users, orders and content.', x: 430, y: 70 },
      { id: 'admin', label: 'Admin portal', note: 'A back-office for your team to manage everything.', x: 430, y: 250 },
      { id: 'notify', label: 'Notifications', note: 'Push and email updates that bring users back.', x: 560, y: 160 },
    ], edges: [['app', 'api'], ['api', 'db'], ['api', 'admin'], ['db', 'notify'], ['admin', 'notify']] },
  { id: 'ai', chip: 'An AI assistant for support', type: 'AI solution',
    nodes: [
      { id: 'chat', label: 'Chat interface', note: 'Where customers or staff ask questions.', x: 70, y: 160 },
      { id: 'agent', label: 'AI agent', note: 'Understands requests and decides what to do.', x: 250, y: 160 },
      { id: 'kb', label: 'Knowledge base', note: 'Your documents and policies, searchable.', x: 430, y: 70 },
      { id: 'crm', label: 'Your systems', note: 'CRM, tickets and tools the agent can use.', x: 430, y: 250 },
      { id: 'human', label: 'Human handoff', note: 'People step in when judgment is needed.', x: 560, y: 160 },
    ], edges: [['chat', 'agent'], ['agent', 'kb'], ['agent', 'crm'], ['kb', 'human'], ['crm', 'human']] },
  { id: 'gov', chip: 'A government service portal', type: 'Government tender / RFP',
    nodes: [
      { id: 'portal', label: 'Citizen portal', note: 'An accessible front door for public services.', x: 70, y: 160 },
      { id: 'flow', label: 'Workflow engine', note: 'Applications routed through approvals.', x: 250, y: 160 },
      { id: 'records', label: 'Records store', note: 'Secure, auditable record keeping.', x: 430, y: 70 },
      { id: 'integ', label: 'Integrations', note: 'Connections to existing departmental systems.', x: 430, y: 250 },
      { id: 'report', label: 'Reporting', note: 'Dashboards for oversight and decisions.', x: 560, y: 160 },
    ], edges: [['portal', 'flow'], ['flow', 'records'], ['flow', 'integ'], ['records', 'report'], ['integ', 'report']] },
]

export function IdeaLab({ onDiscuss }: { onDiscuss: (type: string) => void }) {
  const [pid, setPid] = useState(PRESETS[0].id)
  const [hover, setHover] = useState<string | null>(null)
  const reduce = useReducedMotion()
  const p = PRESETS.find((x) => x.id === pid)!
  const at = (id: string) => p.nodes.find((n) => n.id === id)!
  const info = p.nodes.find((n) => n.id === hover)

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div role="tablist" aria-label="Pick an idea" className="flex flex-wrap gap-2 lg:flex-col lg:items-stretch">
          {PRESETS.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === pid} onClick={() => { setPid(x.id); setHover(null) }}
              className={`rounded-2xl border px-4 py-3 text-left text-sm transition-all ${x.id === pid ? 'border-midnight-900 bg-midnight-900 text-white shadow-lg' : 'border-mist-200 bg-white hover:-translate-y-0.5 hover:border-volt-500/50'}`}>
              {x.chip}
            </button>
          ))}
        </div>
        <p className="mt-5 min-h-[3.5rem] text-sm leading-relaxed text-mist-600" aria-live="polite">{info ? <><strong className="text-ink">{info.label}.</strong> {info.note}</> : 'Hover or tap a block to see what it does. Illustrative only; every project is scoped to your needs.'}</p>
        <div className="mt-4"><Button onClick={() => onDiscuss(p.type)}>Discuss this idea</Button></div>
      </div>

      <div className="rounded-3xl border border-mist-200 bg-mist-50 p-2 sm:p-4 lg:col-span-8">
        <svg viewBox="0 0 630 320" className="h-auto w-full" role="img" aria-label={`Illustrative architecture for ${p.chip}`}>
          <AnimatePresence mode="wait">
            <motion.g key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {p.edges.map(([a, b], i) => {
                const A = at(a), B = at(b), d = `M${A.x} ${A.y} L${B.x} ${B.y}`
                return (
                  <g key={a + b}>
                    <motion.path d={d} stroke="#3d7bff" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="4 5" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }} />
                    {!reduce && <circle r="3.5" fill="#8b7cff"><animateMotion dur={`${2.2 + i * 0.3}s`} repeatCount="indefinite" path={d} begin={`${1 + i * 0.2}s`} /></circle>}
                  </g>
                )
              })}
              {p.nodes.map((n, i) => (
                <motion.g key={n.id} tabIndex={0} role="button" aria-label={`${n.label}: ${n.note}`} className="cursor-pointer outline-none"
                  onMouseEnter={() => setHover(n.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(n.id)} onBlur={() => setHover(null)} onClick={() => setHover(n.id)}
                  initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1, type: 'spring', stiffness: 260, damping: 18 }} style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
                  <rect x={n.x - 52} y={n.y - 22} width="104" height="44" rx="12" fill={hover === n.id ? '#070b1f' : '#fff'} stroke={hover === n.id ? '#3d7bff' : '#dde0ee'} strokeWidth="1.5" />
                  <text x={n.x} y={n.y + 4.5} textAnchor="middle" fontSize="12.5" fontWeight="500" fill={hover === n.id ? '#fff' : '#0b1026'} fontFamily="Geist Variable, sans-serif">{n.label}</text>
                </motion.g>
              ))}
            </motion.g>
          </AnimatePresence>
        </svg>
      </div>
    </div>
  )
}
