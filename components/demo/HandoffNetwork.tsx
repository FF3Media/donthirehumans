'use client'

// LOOK TEST ONLY: sample 6 (Frank, Dec 5, 2026: "Give me some more samples... Push the team").
// Handoff network: the agents sit in a wide arc around the headline. Every second or two one of them passes a piece
// of work to another: a spark travels the link between them, and the one receiving it lights up. It reads as a team
// handing work along, never as decoration for its own sake. Calm by design:
// - one handoff at a time (two at most), never in rhythm;
// - nothing below the headline's middle on the center line, so the button area stays still;
// - canvas 2D, no library; stops drawing off screen; reduced motion: one still frame with one handoff mid-way;
// - phones: fewer agents, smaller arc.
import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; glow: number }
type Hop = { a: number; b: number; k: number; bend: number }

export default function HandoffNetwork() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const blue = getComputedStyle(cv).color // the theme's on-dark blue, via currentColor
    let W = 0, H = 0, nodes: Node[] = [], links: [number, number][] = []
    const hops: Hop[] = []

    const layout = () => {
      const PR = Math.min(devicePixelRatio, 2)
      W = cv.clientWidth; H = cv.clientHeight
      cv.width = W * PR; cv.height = H * PR; ctx.setTransform(PR, 0, 0, PR, 0, 0)
      const mob = W < 900
      const n = mob ? 7 : 9
      // An arc from lower left, over the top, to lower right, around the headline (center about 42% down).
      const cx = W / 2, cy = H * (mob ? 0.42 : 0.5), rx = Math.min(W * (mob ? 0.44 : 0.46), 700), ry = H * (mob ? 0.3 : 0.38)
      nodes = Array.from({ length: n }, (_, i) => {
        const t = Math.PI * (0.9 + (1.2 * i) / (n - 1)) + Math.sin(i * 2.3) * 0.05 // uneven spacing
        return { x: cx + Math.cos(t) * rx, y: cy + Math.sin(t) * ry * (1 + 0.08 * Math.cos(i * 1.7)), glow: 0 }
      })
      // Each agent links to its neighbors and to one across the arc: a team, not a chain.
      links = []
      for (let i = 0; i < n; i++) {
        if (i < n - 1) links.push([i, i + 1])
        if (i < n - 3 && i % 2 === 0) links.push([i, i + 3])
      }
    }
    layout()
    addEventListener('resize', layout)

    const pt = (h: Hop, k: number) => {
      const A = nodes[h.a], B = nodes[h.b]
      const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 - h.bend
      const u = 1 - k
      return [u * u * A.x + 2 * u * k * mx + k * k * B.x, u * u * A.y + 2 * u * k * my + k * k * B.y]
    }

    let next = 1.2
    const spawn = (t: number) => {
      const [a, b] = links[Math.floor(Math.random() * links.length)]
      const flip = Math.random() < 0.5
      hops.push({ a: flip ? b : a, b: flip ? a : b, k: 0, bend: 18 + Math.random() * 26 })
      next = t + 1.1 + Math.random() * 1.6
    }

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, W, H)
      ctx.strokeStyle = blue; ctx.fillStyle = blue
      // links: faint
      ctx.globalAlpha = 0.16; ctx.lineWidth = 1
      for (const [a, b] of links) {
        const A = nodes[a], B = nodes[b]
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.quadraticCurveTo((A.x + B.x) / 2, (A.y + B.y) / 2 - 24, B.x, B.y); ctx.stroke()
      }
      // handoffs: a spark with a short tail
      for (let i = hops.length - 1; i >= 0; i--) {
        const h = hops[i]
        h.k = Math.min(1, h.k + dt / 1.3)
        const e = h.k < 0.5 ? 2 * h.k * h.k : 1 - Math.pow(-2 * h.k + 2, 2) / 2
        for (let s = 0; s < 8; s++) {
          const kk = Math.max(0, e - s * 0.025)
          const [x, y] = pt(h, kk)
          ctx.globalAlpha = 0.95 * (1 - s / 8); ctx.beginPath(); ctx.arc(x, y, 3 - s * 0.28, 0, 6.283); ctx.fill()
        }
        if (h.k >= 1) { nodes[h.b].glow = 1; hops.splice(i, 1) }
      }
      // agents: small rings; the one that just received work lights up, then settles
      for (const nd of nodes) {
        nd.glow *= Math.pow(0.25, dt) // fades over about 2s
        ctx.globalAlpha = 0.45 + 0.5 * nd.glow; ctx.lineWidth = 1.4
        ctx.beginPath(); ctx.arc(nd.x, nd.y, 10, 0, 6.283); ctx.stroke()
        ctx.globalAlpha = 0.6 + 0.4 * nd.glow; ctx.beginPath(); ctx.arc(nd.x, nd.y, 3.2, 0, 6.283); ctx.fill()
        if (nd.glow > 0.02) { ctx.globalAlpha = 0.35 * nd.glow; ctx.beginPath(); ctx.arc(nd.x, nd.y, 10 + 18 * (1 - nd.glow), 0, 6.283); ctx.stroke() }
      }
      ctx.globalAlpha = 1
      if (!reduce && t > next && hops.length < 2) spawn(t)
    }

    let raf = 0, visible = true, last = performance.now()
    const t0 = last
    const loop = (now: number) => {
      if (!visible) return
      draw((now - t0) / 1000, Math.min(0.05, (now - last) / 1000)); last = now
      raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      if (visible && !reduce) { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(loop) }
    })
    io.observe(cv)
    if (reduce) {
      hops.push({ a: 2, b: 3, k: 0.5, bend: 24 }); nodes[1].glow = 0.6; draw(0, 0)
    } else raf = requestAnimationFrame(loop)
    requestAnimationFrame(() => { cv.style.opacity = '0.9' })

    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', layout) }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', minHeight: '640px', zIndex: -1, pointerEvents: 'none',
        color: 'var(--color-accent-on-dark)', opacity: 0, transition: 'opacity 1200ms ease 400ms',
      }}
    />
  )
}
