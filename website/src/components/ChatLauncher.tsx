import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'
import { ProjectChat } from './ProjectChat'
import { useChat } from './ChatContext'

/** Minimal floating chat window over the current page. Opened by any "Discuss / Start a project" CTA. */
export function ChatLauncher() {
  const { isOpen, open, close, presetType, sessionKey, restart } = useChat()
  const btn = useRef<HTMLButtonElement>(null)
  const [hint, setHint] = useState(false)
  useEffect(() => {
    if (sessionStorage.getItem('chat-hint-dismissed')) return
    const t = setTimeout(() => setHint(true), 7000); return () => clearTimeout(t)
  }, [])
  useEffect(() => { if (isOpen) setHint(false) }, [isOpen])
  const dismissHint = () => { setHint(false); sessionStorage.setItem('chat-hint-dismissed', '1') }
  useEffect(() => {
    if (!isOpen) return
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { close(); btn.current?.focus() } }
    window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc)
  }, [isOpen, close])

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-40 flex flex-col items-end gap-3 sm:inset-x-auto sm:bottom-5 sm:right-5">
      <AnimatePresence>
        {isOpen && (
          <motion.div role="dialog" aria-label="Project chat" initial={{ opacity: 0, y: 16, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.97 }} transition={{ duration: 0.22 }}
            className="pointer-events-auto h-[min(30rem,calc(100dvh-6.5rem))] w-full overflow-hidden rounded-2xl border border-mist-200 bg-white shadow-2xl shadow-midnight-900/25 sm:w-[22rem]">
            <ProjectChat key={sessionKey} presetType={presetType} onRestart={restart} onClose={close} />
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {hint && !isOpen && (
          <motion.div role="status" initial={{ opacity: 0, y: 8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}
            className="pointer-events-auto flex items-center gap-2 rounded-2xl bg-white py-2 pl-4 pr-2 text-sm shadow-xl ring-1 ring-mist-200">
            <button onClick={() => { dismissHint(); open() }} className="text-left">Have a project in mind? <span className="text-volt-600">Chat with us</span></button>
            <button onClick={dismissHint} aria-label="Dismiss" className="grid size-6 place-items-center rounded-full text-mist-500 hover:bg-mist-100">×</button>
          </motion.div>
        )}
      </AnimatePresence>
      <button ref={btn} onClick={() => (isOpen ? close() : open())} aria-expanded={isOpen} aria-label={isOpen ? 'Close chat' : 'Start a project chat'}
        className="pointer-events-auto flex h-12 items-center gap-2 rounded-full bg-midnight-900 px-4 text-sm font-medium text-white shadow-xl ring-1 ring-white/10 transition hover:bg-volt-600 sm:px-5 motion-safe:[animation:nudge_3.5s_ease-in-out_3s_2]">
        {isOpen ? <X className="size-5" aria-hidden /> : <><MessageCircle className="size-5" aria-hidden /><span className="hidden sm:inline">Start a project</span></>}
      </button>
    </div>
  )
}
