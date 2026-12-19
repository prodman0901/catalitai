import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

/** Cycles words in place. All words are stacked invisibly in one grid cell so the width never changes (no layout shift). */
export function CycleWord({ words }: { words: string[] }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [reduce, words.length])
  return (
    <span className="inline-grid align-bottom" aria-label={`${words[0]}.`}>
      {words.map((w) => <span key={w} aria-hidden className="accent invisible col-start-1 row-start-1 whitespace-nowrap">{w}.</span>)}
      <AnimatePresence initial={false}>
        <motion.span key={words[i]} aria-hidden className="accent col-start-1 row-start-1 whitespace-nowrap" initial={{ opacity: 0, y: '25%' }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: '-25%' }} transition={{ duration: 0.4, ease: 'easeOut' }}>
          {words[i]}.
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
