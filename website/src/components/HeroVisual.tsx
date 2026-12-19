import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PILLARS, type PillarId } from '../data/pillars'

const C = { x: 380, y: 310 }
const ANGLE: Record<PillarId, number> = { intelligence: -90, build: 30, transform: 150 }
const pt = (a: number, r: number) => ({ x: C.x + r * Math.cos((a * Math.PI) / 180), y: C.y + r * Math.sin((a * Math.PI) / 180) })

/** Interactive constellation: three pillars around a single engineering core. */
export function HeroVisual() {
  const [active, setActive] = useState<PillarId | null>(null)
  const [ripples, setRipples] = useState<number[]>([])
  const reduce = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const fine = typeof matchMedia !== 'undefined' && matchMedia('(pointer: fine)').matches
  const tilt = (e: React.PointerEvent) => { if (reduce || !fine || !box.current) return; const r = box.current.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; box.current.style.transform = `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 7}deg)` }

  return (
    <div ref={box} onPointerMove={tilt} onPointerLeave={() => { if (box.current) box.current.style.transform = '' }} className="relative mx-auto w-full max-w-[760px] transition-transform duration-200 ease-out will-change-transform">
      <svg viewBox="60 40 640 540" role="group" aria-label="Catalit AI capability map: Build, Intelligence and Transform around one engineering core" className="h-auto w-full overflow-visible">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#8fb3ff" stopOpacity=".55" /><stop offset="1" stopColor="#3d7bff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="coreFill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3d7bff" /><stop offset="1" stopColor="#8b7cff" /></linearGradient>
        </defs>

        {[90, 150, 235].map((r, i) => (
          <circle key={r} cx={C.x} cy={C.y} r={r} fill="none" stroke="#fff" strokeOpacity={0.08 - i * 0.015} strokeDasharray={i === 1 ? '2 7' : undefined} />
        ))}
        <circle cx={C.x} cy={C.y} r="120" fill="url(#core)" />

        {PILLARS.map((p) => {
          const pos = pt(ANGLE[p.id], 150)
          const on = active === p.id
          const dim = active && !on
          return (
            <g key={p.id} style={{ opacity: dim ? 0.3 : 1, transition: 'opacity .3s' }}>
              <line x1={C.x} y1={C.y} x2={pos.x} y2={pos.y} stroke={p.accent} strokeOpacity={on ? 0.9 : 0.4} strokeWidth="1.5" strokeDasharray="4 8" style={reduce ? undefined : { animation: 'dash 1.6s linear infinite' }} />
              {p.capabilities.map((cap, i) => {
                const a = ANGLE[p.id] + (i - 1.5) * 21
                const s = pt(a, 238)
                const lab = pt(a, 262)
                const right = lab.x > C.x + 8, left = lab.x < C.x - 8
                const w = cap.length * 7 + 24
                const x = left ? lab.x - w : right ? lab.x : lab.x - w / 2
                return (
                  <g key={cap}>
                    <line x1={pos.x} y1={pos.y} x2={s.x} y2={s.y} stroke={p.accent} strokeOpacity={on ? 0.55 : 0.18} />
                    <circle cx={s.x} cy={s.y} r="4" fill={p.accent} />
                    <g className="hidden sm:block" style={{ transform: 'translate(0,0)' }}>
                      <rect x={x} y={lab.y - 12.5} width={w} height="25" rx="12.5" fill="#0c1230" stroke={p.accent} strokeOpacity={on ? 0.8 : 0.3} />
                      <text x={x + w / 2} y={lab.y + 4.5} textAnchor="middle" fontSize="12.5" fill="#fff" fillOpacity={on ? 1 : 0.75} fontFamily="Geist Variable, sans-serif">{cap}</text>
                    </g>
                  </g>
                )
              })}
              <g
                tabIndex={0} role="button" aria-label={`${p.label}: ${p.title}`} aria-pressed={on}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setActive(p.id)} onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(p.id)} onBlur={() => setActive(null)}
              >
                {!reduce && <circle cx={pos.x} cy={pos.y} r="34" fill="none" stroke={p.accent} strokeOpacity=".5" style={{ transformOrigin: `${pos.x}px ${pos.y}px`, animation: 'pulse-ring 3.2s ease-out infinite' }} />}
                <circle cx={pos.x} cy={pos.y} r="42" fill="#0c1230" stroke={p.accent} strokeWidth={on ? 2 : 1.25} />
                <circle cx={pos.x} cy={pos.y} r="42" fill={p.accent} fillOpacity={on ? 0.22 : 0.1} />
                <text x={pos.x} y={pos.y + 4.5} textAnchor="middle" fontSize="13.5" fontWeight="600" fill="#fff" fontFamily="Geist Variable, sans-serif">{p.label}</text>
              </g>
            </g>
          )
        })}

        {ripples.map((k) => (
          <motion.circle key={k} cx={C.x} cy={C.y} fill="none" stroke="#8fb3ff" strokeWidth="2" initial={{ r: 56, opacity: 0.8 }} animate={{ r: 300, opacity: 0 }} transition={{ duration: 1.4, ease: 'easeOut' }} onAnimationComplete={() => setRipples((r) => r.filter((x) => x !== k))} />
        ))}
        <motion.g role="button" tabIndex={0} aria-label="Catalit engineering core. Activate for a pulse." className="cursor-pointer outline-none"
          onClick={() => setRipples((r) => [...r, Date.now()])} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setRipples((r) => [...r, Date.now()])}
          animate={reduce ? undefined : { scale: [1, 1.04, 1] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: `${C.x}px ${C.y}px` }}>
          <circle cx={C.x} cy={C.y} r="46" fill="url(#coreFill)" />
          <circle cx={C.x} cy={C.y} r="56" fill="none" stroke="#fff" strokeOpacity=".25" />
          <text x={C.x} y={C.y - 2} textAnchor="middle" fontSize="15" fontWeight="600" fill="#fff" fontFamily="Geist Variable, sans-serif">Catalit</text>
          <text x={C.x} y={C.y + 15} textAnchor="middle" fontSize="9" fill="#fff" fillOpacity=".8" letterSpacing="2" fontFamily="Geist Mono Variable, monospace">ENGINEERING</text>
        </motion.g>
      </svg>
      <p className="eyebrow mt-2 text-center text-white/40" aria-live="polite">
        {active ? PILLARS.find((p) => p.id === active)?.title : 'One partner · three connected disciplines'}
      </p>
    </div>
  )
}
