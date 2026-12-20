import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/** Animated illustration per service (pure SVG + motion). `replay` re-keys the scene so a click restarts it. */
export function ServiceScene({ id, color }: { id: string; color: string }) {
  const reduce = useReducedMotion()
  const draw = (d: number) => ({ initial: reduce ? false : { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { delay: d, duration: 0.7, ease: 'easeOut' as const } })
  const pop = (d: number) => ({ initial: reduce ? false : { opacity: 0, scale: 0.6 }, animate: { opacity: 1, scale: 1 }, transition: { delay: d, type: 'spring' as const, stiffness: 300, damping: 18 } })
  const grow = (d: number) => ({ initial: reduce ? false : { scaleX: 0, opacity: 0 }, animate: { scaleX: 1, opacity: 1 }, transition: { delay: d, duration: 0.5, ease: 'easeOut' as const } })
  const fade = (d: number) => ({ initial: reduce ? false : { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: d, duration: 0.5 } })
  const soft = `${color}33`
  const faint = 'rgba(255,255,255,.07)'
  const stroke = 'rgba(255,255,255,.22)'
  const label = (x: number, y: number, t: string, d = 1) => <motion.text x={x} y={y} textAnchor="middle" fontSize="9.5" fill="#fff" fillOpacity=".55" fontFamily="Geist Mono Variable, monospace" {...fade(d)}>{t}</motion.text>
  /** flowing dot along a straight path */
  const flow = (path: string, dur: number, begin = 0, c = color) => reduce ? null : <circle r="3" fill={c}><animateMotion dur={`${dur}s`} repeatCount="indefinite" path={path} begin={`${begin}s`} /></circle>

  const scenes: Record<string, ReactNode> = {
    ai: <g>
      <rect x="14" y="26" width="96" height="118" rx="12" fill={faint} stroke={stroke} />
      <motion.rect x="46" y="40" width="54" height="18" rx="9" fill={soft} stroke={color} {...pop(0.1)} />
      <motion.rect x="24" y="68" width="62" height="18" rx="9" fill="rgba(255,255,255,.1)" {...pop(0.4)} />
      <g>{[0, 1, 2].map((k) => <motion.circle key={k} cx={34 + k * 9} cy="115" r="3" fill="#fff" animate={reduce ? undefined : { opacity: [0.25, 1, 0.25] }} transition={{ duration: 1.1, repeat: Infinity, delay: k * 0.18 }} />)}</g>
      <motion.circle cx="168" cy="85" r="30" fill="none" stroke={color} strokeOpacity=".35" animate={reduce ? undefined : { scale: [1, 1.35], opacity: [0.6, 0] }} transition={{ duration: 2, repeat: Infinity }} style={{ transformOrigin: '168px 85px' }} />
      <motion.g {...pop(0.6)} style={{ transformOrigin: '168px 85px' }}>
        <circle cx="168" cy="85" r="22" fill={soft} stroke={color} strokeWidth="2" />
        <motion.path d="M168 72 L171 82 L181 85 L171 88 L168 98 L165 88 L155 85 L165 82 Z" fill={color} animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '168px 85px' }} />
      </motion.g>
      {[[40, 'doc'], [85, 'db'], [130, 'mail']].map(([y, k]) => (
        <g key={String(k)}>
          <motion.path d={`M190 85 L262 ${(y as number) + 4}`} stroke={color} strokeOpacity=".5" strokeDasharray="3 5" fill="none" {...draw(0.9)} />
          {flow(`M190 85 L262 ${(y as number) + 4}`, 2 + (y as number) / 100, (y as number) / 80)}
          <motion.rect x="246" y={y as number - 14} width="40" height="36" rx="9" fill={faint} stroke={stroke} {...pop(1)} style={{ transformOrigin: `266px ${y}px` }} />
          {k === 'doc' && <path d={`M256 ${(y as number) - 4}h20M256 ${y}h20M256 ${(y as number) + 4}h12`} stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" />}
          {k === 'db' && <g stroke="#fff" strokeOpacity=".7" strokeWidth="2" fill="none"><ellipse cx="266" cy={(y as number) - 5} rx="9" ry="4" /><path d={`M257 ${(y as number) - 5}v10c0 2.5 4 4 9 4s9-1.500 9-4v-10`} /></g>}
          {k === 'mail' && <g stroke="#fff" strokeOpacity=".7" strokeWidth="2" fill="none" strokeLinejoin="round"><rect x="256" y={(y as number) - 8} width="20" height="14" rx="2" /><path d={`M256 ${(y as number) - 7}l10 8 10-8`} /></g>}
        </g>
      ))}
      {label(168, 150, 'agent', 1.2)}
    </g>,

    software: <g>
      {[0, 1, 2].map((k) => <motion.rect key={k} x={18 + k * 10} y={30 + k * 18} width="92" height="70" rx="10" fill={k === 2 ? soft : faint} stroke={k === 2 ? color : stroke} {...pop(0.1 + k * 0.15)} style={{ transformOrigin: '64px 70px' }} />)}
      <motion.path d="M38 112 h40 M38 124 h26" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" {...draw(0.7)} />
      <motion.path d="M118 80 H190" stroke={color} strokeWidth="2" strokeDasharray="3 5" {...draw(0.7)} />
      {flow('M118 80 H190', 1.6, 0.5)}{flow('M190 80 H118', 1.6, 1.3, '#fff')}
      <motion.g {...pop(0.9)} style={{ transformOrigin: '206px 80px' }}><rect x="190" y="66" width="34" height="28" rx="14" fill={soft} stroke={color} strokeWidth="2" /><text x="207" y="84" textAnchor="middle" fontSize="11" fontWeight="600" fill="#fff" fontFamily="Geist Mono Variable, monospace">API</text></motion.g>
      <motion.path d="M224 80 H262" stroke={color} strokeWidth="2" strokeDasharray="3 5" {...draw(1.1)} />
      {flow('M224 80 H262', 1.2, 0.9)}
      <motion.g {...pop(1.2)} style={{ transformOrigin: '284px 80px' }} stroke={color} strokeWidth="2" fill="rgba(255,255,255,.05)">
        <ellipse cx="284" cy="62" rx="20" ry="8" /><path d="M264 62v36c0 4.500 9 8 20 8s20-3.500 20-8V62" /><path d="M264 80c0 4.500 9 8 20 8s20-3.500 20-8" fill="none" />
      </motion.g>
      <motion.g animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '206px 138px' }}>
        <circle cx="206" cy="138" r="14" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeDasharray="5 4.500" /><circle cx="206" cy="138" r="6" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
      </motion.g>
      {label(284, 130, 'data', 1.4)}{label(64, 150, 'your app', 1)}
    </g>,

    'web-mobile': <g>
      <motion.g {...pop(0.1)} style={{ transformOrigin: '110px 80px' }}>
        <rect x="22" y="24" width="176" height="112" rx="9" fill={faint} stroke={stroke} /><path d="M10 144 h200 l-8 8 H18 Z" fill="rgba(255,255,255,.12)" />
        <rect x="22" y="24" width="176" height="18" rx="9" fill="rgba(255,255,255,.07)" />
        <motion.rect x="34" y="52" width="70" height="40" rx="6" fill={soft} stroke={color} {...pop(0.4)} style={{ transformOrigin: '69px 72px' }} />
        <motion.rect x="112" y="52" width="76" height="14" rx="5" fill="rgba(255,255,255,.14)" {...grow(0.6)} style={{ transformOrigin: '112px 59px' }} />
        <motion.rect x="112" y="72" width="56" height="10" rx="5" fill="rgba(255,255,255,.1)" {...grow(0.75)} style={{ transformOrigin: '112px 77px' }} />
        {[0, 1, 2].map((k) => <motion.rect key={k} x={34 + k * 52} y="102" width="44" height="26" rx="6" fill={faint} stroke={stroke} {...pop(0.9 + k * 0.1)} style={{ transformOrigin: `${56 + k * 52}px 115px` }} />)}
      </motion.g>
      <motion.g {...pop(0.5)} style={{ transformOrigin: '248px 90px' }}>
        <rect x="216" y="30" width="62" height="118" rx="12" fill="#0c1230" stroke={stroke} strokeWidth="1.5" />
        <rect x="240" y="35" width="14" height="3" rx="1.5" fill="rgba(255,255,255,.3)" />
        <rect x="224" y="48" width="46" height="30" rx="6" fill={soft} stroke={color} />
        <rect x="224" y="86" width="46" height="8" rx="4" fill="rgba(255,255,255,.14)" /><rect x="224" y="100" width="32" height="8" rx="4" fill="rgba(255,255,255,.1)" />
        <rect x="224" y="118" width="46" height="18" rx="9" fill={color} fillOpacity=".85" />
      </motion.g>
      {!reduce && <motion.circle cx="247" cy="127" r="4" fill="#fff" fillOpacity=".5" animate={{ scale: [0.6, 3], opacity: [0.7, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: 1 }} style={{ transformOrigin: '247px 127px' }} />}
      <motion.path d="M200 84 C206 70 210 70 214 84" stroke={color} strokeWidth="2" fill="none" strokeDasharray="3 4" {...draw(1.1)} />
      {label(110, 168, 'web', 1.3)}{label(247, 168, 'mobile', 1.3)}
    </g>,

    product: <g>
      <motion.g {...pop(0.1)} style={{ transformOrigin: '52px 78px' }}>
        <circle cx="52" cy="70" r="20" fill={soft} stroke={color} strokeWidth="2" /><path d="M44 96h16M46 102h12" stroke="#fff" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={52 + 28 * Math.cos((-Math.PI) + k * 0.785)} y1={70 + 28 * Math.sin((-Math.PI) + k * 0.785)} x2={52 + 35 * Math.cos((-Math.PI) + k * 0.785)} y2={70 + 35 * Math.sin((-Math.PI) + k * 0.785)} stroke={color} strokeWidth="2" strokeLinecap="round" />)}
      </motion.g>
      <motion.path d="M84 80 h28" stroke={color} strokeWidth="2.500" strokeLinecap="round" markerEnd="url(#ar)" {...draw(0.5)} />
      <motion.g {...pop(0.8)} style={{ transformOrigin: '152px 82px' }}>
        <rect x="120" y="54" width="64" height="56" rx="9" fill={faint} stroke={stroke} /><rect x="120" y="54" width="64" height="12" rx="6" fill="rgba(255,255,255,.1)" />
        <rect x="128" y="74" width="30" height="8" rx="4" fill={soft} stroke={color} /><rect x="128" y="88" width="48" height="6" rx="3" fill="rgba(255,255,255,.18)" />
      </motion.g>
      <motion.path d="M192 82 h26" stroke={color} strokeWidth="2.500" strokeLinecap="round" {...draw(1.2)} />
      {[0, 1, 2].map((k) => <motion.rect key={k} x={226 + k * 3} y={104 - k * 26} width="64" height="22" rx="7" fill={k === 2 ? soft : faint} stroke={k === 2 ? color : stroke} {...grow(1.5 + k * 0.2)} style={{ transformOrigin: '258px 100px' }} />)}
      {[0, 1, 2, 3].map((k) => <motion.circle key={k} cx={296 + (k % 2) * 8} cy={40 + k * 14} r="3" fill={color} animate={reduce ? undefined : { opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.8, repeat: Infinity, delay: 2 + k * 0.25 }} />)}
      {label(52, 130, 'idea', 1)}{label(152, 130, 'MVP', 1.3)}{label(258, 130, 'SaaS', 1.8)}
      <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill={color} /></marker></defs>
    </g>,

    strategy: <g>
      {[0, 1, 2].map((k) => <motion.path key={k} d={`M${24 + k * 16} ${30 + k * 34} H${164 - k * 16} L${152 - k * 16} ${62 + k * 34} H${36 + k * 16} Z`} fill={k === 2 ? soft : faint} stroke={k === 2 ? color : stroke} {...pop(0.1 + k * 0.2)} style={{ transformOrigin: '94px 80px' }} />)}
      {[[70, 14], [100, 10], [128, 18], [86, 6], [112, 24]].map(([x, y], k) => <motion.circle key={k} cx={x} cy={y} r="3" fill="#fff" fillOpacity=".8" animate={reduce ? undefined : { y: [0, 100], opacity: [0, 1, 0.6, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.45 }} />)}
      {label(94, 52, 'plan', 0.6)}{label(94, 86, 'position', 0.8)}{label(94, 120, 'launch', 1)}
      <motion.g {...pop(0.9)} style={{ transformOrigin: '248px 84px' }}>
        {[38, 26, 14].map((r, k) => <circle key={r} cx="248" cy="84" r={r} fill={k === 2 ? color : 'none'} fillOpacity={k === 2 ? 0.9 : 0} stroke={k === 2 ? color : stroke} strokeWidth="2" />)}
      </motion.g>
      <motion.path d="M190 30 L246 82" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" {...draw(1.4)} />
      <motion.path d="M190 30 l-7 -2 m7 2 l-2 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" {...fade(1.4)} />
      <motion.circle cx="248" cy="84" r="8" fill="none" stroke="#fff" strokeOpacity=".7" animate={reduce ? undefined : { scale: [1, 2.4], opacity: [0.8, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 2.1 }} style={{ transformOrigin: '248px 84px' }} />
      {label(248, 138, 'target', 1.6)}
    </g>,

    transformation: <g>
      {[0, 1, 2].map((k) => <motion.g key={k} {...pop(0.1 + k * 0.12)} style={{ transformOrigin: '58px 80px' }}><rect x="24" y={34 + k * 34} width="68" height="26" rx="4" fill="rgba(255,255,255,.05)" stroke="rgba(255,255,255,.25)" strokeDasharray="4 3" /><circle cx="36" cy={47 + k * 34} r="3" fill="rgba(255,255,255,.35)" /><rect x="46" y={44 + k * 34} width="36" height="5" rx="2.500" fill="rgba(255,255,255,.2)" /></motion.g>)}
      <motion.path d="M108 84 H196" stroke={color} strokeWidth="2.500" strokeDasharray="3 6" strokeLinecap="round" {...draw(0.8)} />
      {flow('M108 84 H196', 1.5, 0.8)}{flow('M108 84 H196', 1.5, 1.4, '#fff')}
      <motion.path d="M190 76 l10 8 -10 8" stroke={color} strokeWidth="2.500" fill="none" strokeLinecap="round" strokeLinejoin="round" {...fade(1.2)} />
      {[[232, 46], [276, 66], [248, 100], [286, 120], [226, 132]].map(([x, y], k, arr) => (
        <g key={k}>
          {k > 0 && <motion.line x1={arr[k - 1][0]} y1={arr[k - 1][1]} x2={x} y2={y} stroke={color} strokeOpacity=".5" {...fade(1.4 + k * 0.1)} />}
          <motion.circle cx={x} cy={y} r="9" fill={k % 2 ? soft : color} fillOpacity={k % 2 ? 1 : 0.85} stroke={color} strokeWidth="2" {...pop(1.3 + k * 0.12)} style={{ transformOrigin: `${x}px ${y}px` }} />
        </g>
      ))}
      <motion.line x1="232" y1="46" x2="248" y2="100" stroke={color} strokeOpacity=".5" {...fade(1.9)} />
      {label(58, 150, 'legacy', 0.8)}{label(256, 156, 'modern', 1.8)}
    </g>,

    government: <g>
      <motion.g {...pop(0.1)} style={{ transformOrigin: '70px 90px' }}>
        <path d="M18 62 L70 30 L122 62 Z" fill={soft} stroke={color} strokeWidth="2" strokeLinejoin="round" />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={28 + k * 25} y="68" width="10" height="46" rx="2" fill="rgba(255,255,255,.14)" stroke={stroke} />)}
        <rect x="14" y="118" width="112" height="10" rx="3" fill="rgba(255,255,255,.14)" /><rect x="8" y="130" width="124" height="8" rx="3" fill="rgba(255,255,255,.09)" />
      </motion.g>
      <motion.path d="M140 84 H188" stroke={color} strokeWidth="2" strokeDasharray="3 5" {...draw(0.7)} />
      {flow('M140 84 H188', 1.4, 0.6)}
      <motion.g {...pop(0.9)} style={{ transformOrigin: '244px 84px' }}>
        <rect x="192" y="34" width="104" height="100" rx="10" fill={faint} stroke={stroke} /><rect x="192" y="34" width="104" height="16" rx="10" fill="rgba(255,255,255,.08)" />
        {[0, 1, 2].map((k) => <rect key={k} x="204" y={60 + k * 18} width={80 - k * 14} height="8" rx="4" fill="rgba(255,255,255,.2)" />)}
      </motion.g>
      <motion.g {...pop(1.5)} style={{ transformOrigin: '280px 120px' }}>
        <circle cx="280" cy="122" r="15" fill="#0c1230" stroke={color} strokeWidth="2" /><path d="M273 122 l5 5 l9 -10" stroke={color} strokeWidth="2.500" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      {label(70, 154, 'institution', 1)}{label(244, 154, 'portal', 1.4)}
    </g>,
  }

  return <svg viewBox="0 0 320 170" className="h-auto w-full" role="img" aria-label={`Animated illustration: ${id}`}>{scenes[id] ?? null}</svg>
}
