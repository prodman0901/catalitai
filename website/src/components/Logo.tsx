import { Link } from 'react-router-dom'
import { useId } from 'react'

/** Text-based mark. Replace <LogoMark/> / wordmark here when an official asset exists. */
export function LogoMark({ size = 28 }: { size?: number }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5f93ff" />
          <stop offset="1" stopColor="#a093ff" />
        </linearGradient>
      </defs>
      <path d="M45 20.5A17.5 17.5 0 1 0 45 43.5" fill="none" stroke={`url(#${id})`} strokeWidth="6.5" strokeLinecap="round" />
      <circle cx="48" cy="32" r="5" fill="#a093ff" className="origin-[48px_32px] motion-safe:group-hover:[animation:spark_.7s_ease-out]" />
      <circle cx="48" cy="32" r="9" fill="none" stroke="#a093ff" strokeOpacity=".35" />
    </svg>
  )
}

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  return (
    <Link to="/" aria-label="Catalit AI home" className="group inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`text-[19px] font-medium tracking-tight ${tone === 'dark' ? 'text-white' : 'text-ink'}`}>
        catalit<span className="text-ultra-400">.</span>
        <span className={tone === 'dark' ? 'text-volt-300' : 'text-volt-600'}>ai</span>
      </span>
    </Link>
  )
}
