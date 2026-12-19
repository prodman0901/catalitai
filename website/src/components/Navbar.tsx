import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV } from '../config/site'
import { Logo } from './Logo'
import { Button } from './ui'
import { useChat } from './ChatContext'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { pathname } = useLocation()
  const chat = useChat()
  useEffect(() => { if (chat.isOpen) setOpen(false) }, [chat.isOpen])

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      if (y <= 160) setHidden(false)
      else if (y > last + 4) setHidden(true)
      else if (y < last - 4) setHidden(false)
      last = y
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3.5 py-2 text-[13.5px] transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-white/65 hover:text-white'}`

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 focus-within:translate-y-0 ${hidden && !open ? '-translate-y-full ' : ''}${scrolled || open ? 'border-b border-white/10 bg-midnight-900/92 backdrop-blur-xl' : 'border-b border-transparent'}`}>
      <div className="container-x flex h-[68px] items-center justify-between">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button to="/contact" variant="primary" className="!px-5 !py-2.5">Start a Project</Button>
        </div>
        <button
          className="grid size-10 place-items-center rounded-full text-white ring-1 ring-white/15 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 68px)' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-midnight-900 lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col gap-1 pt-6">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.to === '/'}
                  className={({ isActive }) => `border-b border-white/10 py-4 text-2xl ${isActive ? 'text-white' : 'text-white/60'}`}>
                  {n.label}
                </NavLink>
              ))}
              <div className="pt-6"><Button to="/contact" variant="primary" className="w-full">Start a Project</Button></div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
