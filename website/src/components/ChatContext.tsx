import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

interface ChatCtx { isOpen: boolean; presetType?: string; sessionKey: number; open: (type?: string) => void; close: () => void; restart: () => void }
const Ctx = createContext<ChatCtx | null>(null)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false)
  const [presetType, setPreset] = useState<string | undefined>()
  const [sessionKey, setKey] = useState(0)
  const open = useCallback((type?: string) => {
    // A different project type starts a fresh conversation; re-opening keeps the current one.
    setPreset((prev) => { if (type && type !== prev) setKey((k) => k + 1); return type ?? prev })
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  const restart = useCallback(() => { setPreset(undefined); setKey((k) => k + 1) }, [])
  const value = useMemo(() => ({ isOpen, presetType, sessionKey, open, close, restart }), [isOpen, presetType, sessionKey, open, close, restart])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useChat() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useChat must be used inside ChatProvider')
  return c
}
