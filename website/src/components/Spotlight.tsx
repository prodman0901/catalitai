import type { CSSProperties, ElementType, ReactNode, MouseEvent } from 'react'

/** Card with a cursor-following glow. Pass `as={Link}` etc. for links. */
export function Spotlight({
  as: Tag = 'div', className = '', children, glow, tilt = false, ...rest
}: { as?: ElementType; className?: string; children: ReactNode; glow?: string; tilt?: boolean; [k: string]: unknown }) {
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
    if (tilt && matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5
      e.currentTarget.style.transform = `perspective(900px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg)`
    }
  }
  const leave = (e: MouseEvent<HTMLElement>) => { if (tilt) e.currentTarget.style.transform = '' }
  return <Tag className={`spot ${className}`} onMouseMove={move} onMouseLeave={leave} style={glow ? ({ '--spot': glow } as CSSProperties) : undefined} {...rest}>{children}</Tag>
}
