import { useReducedMotion } from 'framer-motion'
import type { PillarId } from '../data/pillars'

/** Small looping SVG illustrations (SMIL), one per pillar. Static under reduced motion. */
export function PillarArt({ id, color }: { id: PillarId; color: string }) {
  const still = useReducedMotion()
  const a = (attr: string, values: string, dur: string, begin = '0s') =>
    still ? null : <animate attributeName={attr} values={values} dur={dur} begin={begin} repeatCount="indefinite" />
  return (
    <svg viewBox="0 0 96 96" className="size-20 sm:size-24" aria-hidden fill="none">
      {id === 'build' && <>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={20 + i * 6} y={60 - i * 18} width={56 - i * 12} height="14" rx="4" stroke={color} strokeWidth="2" fill={color} fillOpacity={0.12 + i * 0.1}>
            {a('y', `${60 - i * 18};${54 - i * 18};${60 - i * 18}`, '2.4s', `${i * 0.3}s`)}
          </rect>
        ))}
      </>}
      {id === 'intelligence' && <>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const ang = (i / 6) * Math.PI * 2, x = 48 + 32 * Math.cos(ang), y = 48 + 32 * Math.sin(ang)
          return <g key={i}><line x1="48" y1="48" x2={x} y2={y} stroke={color} strokeOpacity=".35" /><circle cx={x} cy={y} r="4.5" fill={color}>{a('r', '3;6;3', '2.4s', `${i * 0.3}s`)}</circle></g>
        })}
        <circle cx="48" cy="48" r="10" fill={color} fillOpacity=".25" stroke={color} strokeWidth="2">{a('r', '10;13;10', '2.4s')}</circle>
      </>}
      {id === 'transform' && <>
        <rect x="14" y="30" width="30" height="30" stroke={color} strokeWidth="2" fillOpacity=".12" fill={color} rx="4">{a('rx', '4;15;4', '3s')}</rect>
        <path d="M50 45h26m0 0-8-8m8 8-8 8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{a('transform', 'translate(0 0);translate(5 0);translate(0 0)', '1.6s')}</path>
        <circle cx="82" cy="45" r="4" fill={color} />
      </>}
    </svg>
  )
}
