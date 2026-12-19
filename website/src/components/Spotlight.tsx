import type { CSSProperties, ElementType, ReactNode, MouseEvent } from 'react'

/** Card with a cursor-following glow. Pass `as={Link}` etc. for links. */
export function Spotlight({
  as: Tag = 'div', className = '', children, glow, ...rest
}: { as?: ElementType; className?: string; children: ReactNode; glow?: string; [k: string]: unknown }) {
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return <Tag className={`spot ${className}`} onMouseMove={move} style={glow ? ({ '--spot': glow } as CSSProperties) : undefined} {...rest}>{children}</Tag>
}
