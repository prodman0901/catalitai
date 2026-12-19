import { useEffect, useRef } from 'react'

/** Lightweight particle network that reacts to the cursor. Pauses off-screen / hidden tab; static under reduced motion. */
export function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext('2d')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, visible = true
    const mouse = { x: -999, y: -999 }
    let pts: { x: number; y: number; vx: number; vy: number }[] = []

    const resize = () => {
      const r = c.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio || 1, 2)
      w = r.width; h = r.height; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(70, Math.max(22, (w * h) / 17000)))
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28 }))
      draw()
    }
    function draw() {
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        if (!reduce) {
          p.x += p.vx; p.y += p.vy
          if (p.x < 0 || p.x > w) p.vx *= -1
          if (p.y < 0 || p.y > h) p.vy *= -1
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy)
          if (d < 110 && d > 0) { p.x += (dx / d) * 0.8; p.y += (dy / d) * 0.8 }
        }
        ctx.fillStyle = 'rgba(160,147,255,.55)'; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fill()
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)
          if (d < 120) { ctx.strokeStyle = `rgba(95,147,255,${0.16 * (1 - d / 120)})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke() }
        }
        const m = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y)
        if (m < 170) { ctx.strokeStyle = `rgba(143,179,255,${0.5 * (1 - m / 170)})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke() }
      }
    }
    const loop = () => { if (visible && !document.hidden) draw(); raf = requestAnimationFrame(loop) }
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top }
    const leave = () => { mouse.x = mouse.y = -999 }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(c); resize()
    window.addEventListener('resize', resize); window.addEventListener('pointermove', move); document.addEventListener('pointerleave', leave)
    if (!reduce) raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave) }
  }, [])
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
}
