import { useRef, type ReactNode } from 'react'

/** Wrapper that nudges its child toward the cursor (fine pointers only). */
export function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const fine = typeof matchMedia !== 'undefined' && matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches
  return (
    <span ref={ref} className="inline-block transition-transform duration-200 ease-out"
      onMouseMove={fine ? (e) => { const r = ref.current!.getBoundingClientRect(); ref.current!.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)` } : undefined}
      onMouseLeave={fine ? () => { ref.current!.style.transform = '' } : undefined}>
      {children}
    </span>
  )
}
