'use client'

// LOOK TEST ONLY (Frank, Dec 5, 2026: "give me some samples"). Hero backdrop idea 2: a field of small cells, each one a
// task. Work lands in quiet waves: cells light up blue and fade, like a team getting through a to-do list. The middle,
// behind the headline and button, stays darker so the button is always the brightest thing on screen.
// Plain canvas, no library. Reduced motion: a still, faint grid. Pauses when off screen.
import { useEffect, useRef } from 'react'

export default function WorkGrid() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, cols = 0, rows = 0, cell = 0, dpr = 1
    let heat = new Float32Array(0)
    const resize = () => {
      dpr = Math.min(devicePixelRatio, 2)
      W = cv.clientWidth; H = cv.clientHeight
      cv.width = W * dpr; cv.height = H * dpr
      cell = W < 700 ? 18 : 24
      cols = Math.ceil(W / cell); rows = Math.ceil(H / cell)
      heat = new Float32Array(cols * rows)
    }
    resize()
    addEventListener('resize', resize)

    // Darker in the middle (behind the text), brighter toward the edges.
    const mask = (x: number, y: number) => {
      // On phones the text fills the width, so the whole field stays quieter.
      const dx = (x - W / 2) / (W * 0.45), dy = (y - H * 0.45) / (H * 0.4)
      const m = Math.min(1, Math.max(0.08, Math.sqrt(dx * dx + dy * dy) - 0.45))
      return W < 700 ? m * 0.55 : m
    }

    type Wave = { x: number; y: number; r: number; max: number }
    let waves: Wave[] = []
    let nextWave = 0

    const draw = (t: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      if (!reduce && t > nextWave) {
        waves.push({ x: Math.random() * cols, y: Math.random() * rows, r: 0, max: 4 + Math.random() * 7 })
        nextWave = t + 500 + Math.random() * 900
      }
      for (const w of waves) {
        w.r += 0.12
        for (let i = 0; i < cols * rows; i++) {
          const cx = i % cols, cy = (i / cols) | 0
          const d = Math.hypot(cx - w.x, cy - w.y)
          if (Math.abs(d - w.r) < 0.6 && Math.random() < 0.55) heat[i] = 1
        }
      }
      waves = waves.filter((w) => w.r < w.max)
      for (let i = 0; i < cols * rows; i++) {
        const cx = i % cols, cy = (i / cols) | 0
        const x = cx * cell, y = cy * cell
        const m = mask(x + cell / 2, y + cell / 2)
        const h = heat[i]
        ctx.fillStyle = h > 0.02 ? `rgba(43,140,255,${(0.08 + 0.6 * h) * m})` : `rgba(138,149,168,${0.07 * m})`
        const s = cell - 6
        ctx.fillRect(x + 3, y + 3, s, s)
        heat[i] = h * 0.965
      }
    }

    let raf = 0, visible = true
    const loop = (t: number) => { if (!visible) return; draw(t); raf = requestAnimationFrame(loop) }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
    })
    io.observe(cv)
    if (reduce) draw(0); else raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize) }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', minHeight: '640px', zIndex: -1, pointerEvents: 'none', display: 'block' }}
    />
  )
}
