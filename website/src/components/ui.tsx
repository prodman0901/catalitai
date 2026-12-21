import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { NetworkCanvas } from './NetworkCanvas'
import type { ReactNode } from 'react'
import { useChat } from './ChatContext'

type Variant = 'primary' | 'secondary' | 'ghost-dark' | 'ghost-light'
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-white text-midnight-900 hover:bg-volt-300/90 shadow-[0_0_0_1px_rgb(255_255_255/.1)]',
  secondary: 'bg-gradient-to-b from-volt-500 to-volt-600 text-white hover:from-volt-400 hover:to-volt-500 shadow-[0_8px_24px_-8px_rgb(61_123_255/.6)]',
  'ghost-dark': 'text-white ring-1 ring-white/20 hover:bg-white/10',
  'ghost-light': 'text-ink ring-1 ring-ink/15 hover:bg-ink/5',
}

export function Button({
  to, href, variant = 'secondary', children, arrow = true, className = '', type, onClick, disabled,
}: {
  to?: string; href?: string; variant?: Variant; children: ReactNode; arrow?: boolean
  className?: string; type?: 'button' | 'submit'; onClick?: () => void; disabled?: boolean
}) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 disabled:opacity-60 disabled:pointer-events-none ${VARIANTS[variant]} ${className}`
  const inner = (
    <>
      {children}
      {arrow && <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />}
    </>
  )
  const cta = typeof children === 'string' ? children : undefined
  const chat = useChat()
  if (to?.startsWith('/contact')) {
    const type = new URLSearchParams(to.split('?')[1] ?? '').get('type') ?? undefined
    return <button type="button" onClick={() => chat.open(type)} className={cls} data-cta={cta}>{inner}</button>
  }
  if (to) return <Link to={to} className={cls} data-cta={cta}>{inner}</Link>
  if (href) return <a href={href} className={cls} data-cta={cta}>{inner}</a>
  return <button type={type ?? 'button'} onClick={onClick} disabled={disabled} className={cls} data-cta={type === 'submit' ? undefined : cta}>{inner}</button>
}

export const contactLink = (type?: string) => (type ? `/contact?type=${encodeURIComponent(type)}` : '/contact')

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow, title, lead, tone = 'light', align = 'left',
}: { eyebrow: string; title: ReactNode; lead?: ReactNode; tone?: 'light' | 'dark'; align?: 'left' | 'center' }) {
  const dark = tone === 'dark'
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow mb-4 ${dark ? 'text-volt-300' : 'text-volt-600'}`}>{eyebrow}</p>
      <h2 className={`text-3xl leading-[1.05] sm:text-4xl lg:text-[3.25rem] ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
      {lead && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-white/65' : 'text-mist-600'}`}>{lead}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, lead, children, image }: { eyebrow: string; title: ReactNode; lead: ReactNode; children?: ReactNode; image?: string }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, reduce ? 1 : 0.15])
  return (
    <section ref={ref} className="noise relative overflow-hidden bg-midnight-900 pb-16 pt-32 sm:pb-20 sm:pt-40">
      {image && (
        <motion.div style={{ y }} className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-25 sm:w-3/5 sm:opacity-60 lg:w-1/2" aria-hidden>
          <img src={img(image)} alt="" decoding="async" className="size-full object-cover [mask-image:linear-gradient(90deg,transparent,#000_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-900 via-transparent to-midnight-900/40" />
          <div className="absolute inset-0 bg-volt-700/20 mix-blend-multiply" />
        </motion.div>
      )}
      <div className="grid-bg absolute inset-0" aria-hidden />
      <NetworkCanvas />
      <div className="absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-volt-600/20 blur-[120px]" aria-hidden />
      <div className="absolute -right-40 top-10 h-[360px] w-[360px] rounded-full bg-ultra-600/20 blur-[110px]" aria-hidden />
      <motion.div style={{ y, opacity }} className="container-x relative">
        <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="eyebrow mb-5 text-volt-300">{eyebrow}</motion.p>
        <motion.h1 initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }} className="max-w-4xl text-4xl leading-[1.02] text-white sm:text-5xl lg:text-[4rem]">{title}</motion.h1>
        <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">{lead}</motion.p>
        {children && <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.32 }} className="mt-9 flex flex-wrap gap-3">{children}</motion.div>}
      </motion.div>
    </section>
  )
}

export const img = (n: string) => `${import.meta.env.BASE_URL}img/${n}.jpg`

/** Decorative/atmospheric photo with a gentle zoom on hover. */
export function Photo({ name, alt = '', className = '', children }: { name: string; alt?: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <img src={img(name)} alt={alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
      {children}
    </div>
  )
}
