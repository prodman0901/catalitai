import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Illustrated "scene" for each delivery step. Pure SVG + motion, no external images. */
export function StepScene({ index, color }: { index: number; color: string }) {
  const reduce = useReducedMotion()
  const draw = (d: number) => ({ initial: reduce ? false : { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { delay: d, duration: 0.7, ease: 'easeOut' as const } })
  const pop = (d: number) => ({ initial: reduce ? false : { opacity: 0, scale: 0.6 }, animate: { opacity: 1, scale: 1 }, transition: { delay: d, type: 'spring' as const, stiffness: 300, damping: 18 } })
  const grow = (d: number) => ({ initial: reduce ? false : { scaleX: 0, opacity: 0 }, animate: { scaleX: 1, opacity: 1 }, transition: { delay: d, duration: 0.5, ease: 'easeOut' as const } })
  const line = { stroke: 'rgba(255,255,255,.18)', strokeWidth: 1.5 }
  const soft = `${color}33`

  const scenes: ReactNode[] = [
    // 01 Discover: conversation + requirements checklist
    <g key="d">
      <motion.rect x="18" y="26" width="112" height="34" rx="12" fill={soft} stroke={color} {...pop(0.05)} />
      <motion.rect x="30" y="38" width="64" height="5" rx="2.5" fill={color} {...grow(0.25)} style={{ transformOrigin: '30px 40px' }} />
      <motion.rect x="30" y="48" width="40" height="4" rx="2" fill="rgba(255,255,255,.35)" {...grow(0.35)} style={{ transformOrigin: '30px 50px' }} />
      <motion.rect x="46" y="72" width="104" height="34" rx="12" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.25)" {...pop(0.3)} />
      <motion.rect x="58" y="84" width="60" height="5" rx="2.5" fill="rgba(255,255,255,.55)" {...grow(0.5)} style={{ transformOrigin: '58px 86px' }} />
      <motion.rect x="58" y="94" width="36" height="4" rx="2" fill="rgba(255,255,255,.3)" {...grow(0.6)} style={{ transformOrigin: '58px 96px' }} />
      <rect x="176" y="22" width="126" height="130" rx="14" fill="rgba(255,255,255,.04)" {...line} />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <motion.path d={`M190 ${48 + k * 28} l5 5 l9 -10`} stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" {...draw(0.7 + k * 0.25)} />
          <motion.rect x="216" y={44 + k * 28} width={70 - k * 9} height="5" rx="2.5" fill="rgba(255,255,255,.4)" {...grow(0.8 + k * 0.25)} style={{ transformOrigin: `216px ${46 + k * 28}px` }} />
        </g>
      ))}
      <motion.g {...pop(1.8)} style={{ transformOrigin: '150px 130px' }}><circle cx="150" cy="130" r="16" fill="none" stroke={color} strokeWidth="3" /><line x1="162" y1="142" x2="174" y2="154" stroke={color} strokeWidth="3.5" strokeLinecap="round" /></motion.g>
    </g>,

    // 02 Strategize: roadmap + architecture layers
    <g key="s">
      <motion.path d="M24 60 C80 20, 120 100, 170 60 S260 20, 300 56" stroke={color} strokeWidth="2.5" fill="none" strokeDasharray="2 7" strokeLinecap="round" {...draw(0.1)} />
      {[[24, 60], [100, 52], [170, 60], [240, 40], [300, 56]].map(([x, y], k) => (
        <motion.g key={k} {...pop(0.4 + k * 0.2)} style={{ transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r="9" fill="#0c1230" stroke={color} strokeWidth="2" />
          <text x={x} y={y + 3.5} textAnchor="middle" fontSize="9" fontWeight="600" fill="#fff">{k + 1}</text>
        </motion.g>
      ))}
      {[0, 1, 2].map((k) => (
        <motion.rect key={k} x={50 + k * 14} y={104 + k * 20} width={220 - k * 28} height="15" rx="6" fill={k === 0 ? soft : 'rgba(255,255,255,.06)'} stroke={k === 0 ? color : 'rgba(255,255,255,.22)'} {...grow(1 + k * 0.2)} style={{ transformOrigin: '160px 120px' }} />
      ))}
      <motion.text x="160" y="115.5" textAnchor="middle" fontSize="9" fill="#fff" fillOpacity=".8" {...pop(1.3)}>architecture</motion.text>
    </g>,

    // 03 Design: wireframe + cursor + swatches
    <g key="g">
      <rect x="28" y="16" width="264" height="146" rx="12" fill="rgba(255,255,255,.04)" {...line} />
      <rect x="28" y="16" width="264" height="22" rx="12" fill="rgba(255,255,255,.07)" />
      {[0, 1, 2].map((k) => <circle key={k} cx={44 + k * 12} cy="27" r="3" fill="rgba(255,255,255,.35)" />)}
      <motion.rect x="40" y="50" width="62" height="100" rx="8" fill="rgba(255,255,255,.06)" {...pop(0.2)} style={{ transformOrigin: '71px 100px' }} />
      <motion.rect x="114" y="50" width="164" height="40" rx="8" fill={soft} stroke={color} {...pop(0.4)} style={{ transformOrigin: '196px 70px' }} />
      <motion.rect x="114" y="102" width="76" height="48" rx="8" fill="rgba(255,255,255,.06)" {...pop(0.6)} style={{ transformOrigin: '152px 126px' }} />
      <motion.rect x="202" y="102" width="76" height="48" rx="8" fill="rgba(255,255,255,.06)" {...pop(0.8)} style={{ transformOrigin: '240px 126px' }} />
      {[color, '#a093ff', '#5fd1ff'].map((c, k) => <motion.circle key={k} cx={56 + k * 14} cy="66" r="5" fill={c} {...pop(1 + k * 0.1)} />)}
      <motion.path d="M0 0 L0 17 L5 13 L9 21 L12 19.5 L8 12 L14 12 Z" fill="#fff" stroke="#0c1230" strokeWidth="1"
        initial={reduce ? false : { x: 60, y: 140, opacity: 0 }} animate={reduce ? undefined : { x: [60, 130, 214, 160], y: [140, 66, 118, 70], opacity: 1 }} transition={{ duration: 3.2, delay: 1.2, repeat: Infinity, repeatDelay: 1 }} />
    </g>,

    // 04 Build: code editor + tests passing
    <g key="b">
      <rect x="22" y="14" width="276" height="130" rx="12" fill="#070b1f" stroke="rgba(255,255,255,.18)" />
      <rect x="22" y="14" width="276" height="20" rx="12" fill="rgba(255,255,255,.06)" />
      {[0, 1, 2].map((k) => <circle key={k} cx={37 + k * 12} cy="24" r="3" fill="rgba(255,255,255,.35)" />)}
      {[[0, 120, color], [14, 150, '#a093ff'], [14, 96, '#5fd1ff'], [28, 130, color], [14, 70, 'rgba(255,255,255,.45)'], [0, 40, '#a093ff'], [14, 110, '#5fd1ff'], [0, 24, 'rgba(255,255,255,.45)']].map(([ind, w, c], k) => (
        <motion.rect key={k} x={38 + (ind as number)} y={46 + k * 12} width={w as number} height="5" rx="2.5" fill={c as string} fillOpacity=".85" {...grow(0.2 + k * 0.18)} style={{ transformOrigin: `${38 + (ind as number)}px ${48 + k * 12}px` }} />
      ))}
      <motion.g {...pop(2)} style={{ transformOrigin: '236px 164px' }}>
        <rect x="170" y="150" width="130" height="26" rx="13" fill="#0c1230" stroke={color} />
        <path d="M186 163 l5 5 l9 -10" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="208" y="167" fontSize="10.5" fill="#fff" fontFamily="Geist Mono Variable, monospace">tests passed</text>
      </motion.g>
    </g>,

    // 05 Deploy: launch
    <g key="p">
      {[0, 1, 2, 3, 4, 5].map((k) => <motion.circle key={k} cx={120 + ((k * 37) % 80)} cy={150} r="2.2" fill={color} initial={reduce ? false : { opacity: 0 }} animate={reduce ? undefined : { y: [0, -120], opacity: [0, 0.9, 0] }} transition={{ duration: 2.2, delay: k * 0.3, repeat: Infinity }} />)}
      <motion.g initial={reduce ? false : { y: 24, opacity: 0 }} animate={reduce ? undefined : { y: [24, -4, 24], opacity: 1 }} transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', opacity: { duration: 0.4 } }} style={{ transformOrigin: '160px 90px' }}>
        <path d="M160 24 C178 48 180 84 172 112 H148 C140 84 142 48 160 24 Z" fill="#0c1230" stroke={color} strokeWidth="2.5" />
        <circle cx="160" cy="68" r="10" fill={soft} stroke={color} strokeWidth="2" />
        <path d="M148 98 L132 120 L148 114 Z M172 98 L188 120 L172 114 Z" fill={color} fillOpacity=".7" />
        <path d="M154 114 q6 22 12 0" fill={color} fillOpacity=".8" />
      </motion.g>
      <rect x="96" y="150" width="128" height="6" rx="3" fill="rgba(255,255,255,.14)" />
      <motion.g {...pop(0.8)} style={{ transformOrigin: '262px 50px' }}>
        <rect x="224" y="36" width="76" height="28" rx="14" fill="#0c1230" stroke={color} />
        <motion.circle cx="242" cy="50" r="4.5" fill={color} animate={reduce ? undefined : { opacity: [1, 0.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />
        <text x="254" y="54" fontSize="11" fontWeight="600" fill="#fff" fontFamily="Geist Mono Variable, monospace">LIVE</text>
      </motion.g>
    </g>,

    // 06 Support & Scale: growth chart + loop
    <g key="u">
      <line x1="34" y1="150" x2="296" y2="150" {...line} /><line x1="34" y1="150" x2="34" y2="20" {...line} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <motion.rect key={k} x={52 + k * 40} y={150 - (24 + k * 16)} width="24" height={24 + k * 16} rx="5" fill={k === 5 ? color : soft} stroke={color} strokeOpacity=".6"
          initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.15 + k * 0.12, duration: 0.5, ease: 'easeOut' }} style={{ transformOrigin: `${64 + k * 40}px 150px` }} />
      ))}
      <motion.path d="M64 112 L104 96 L144 90 L184 66 L224 52 L264 30" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" {...draw(0.9)} />
      <motion.g {...pop(1.7)} style={{ transformOrigin: '264px 30px' }}><circle cx="264" cy="30" r="7" fill="#fff" /><circle cx="264" cy="30" r="12" fill="none" stroke="#fff" strokeOpacity=".4" /></motion.g>
      <motion.path d="M250 170 a14 14 0 1 1 -4 -10 m4 -6 v8 h-8" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '250px 160px' }} />
    </g>,
  ]

  return <svg viewBox="0 0 320 190" className="h-auto w-full" role="img" aria-label={`Illustration of step ${index + 1}`}>{scenes[index]}</svg>
}
