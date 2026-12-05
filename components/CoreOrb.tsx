'use client'

// The homepage hero animation (Frank, Dec 5, 2026: "Let's go with core 4 though, and let's push it live"; first asked for in
// "there's no animation in the banner").
// The Core theme's hero animation (Frank Media/website/design/core/index.html): a glowing core with agents orbiting it
// and pulsing work back in. Ported as a quiet backdrop behind the homepage hero:
// - Dimmed and without the floating name labels, so it never competes with the headline or the button.
// - Reduced motion: one still frame, no loop.
// - Phones: fewer particles, lower pixel ratio, smaller orb; three.js loads only after the page is idle.
// - Stops drawing when the hero scrolls out of view.
import { useEffect, useRef } from 'react'

const THREE_URL = 'https://unpkg.com/three@0.160.0/build/three.module.js'

// faces (used on the homepage): The orb Frank liked, pushed further: the real team orbits the core as
// small portraits, and each finished task travels into the core and makes it glow. The same orb, now visibly your team.
const FACES = ['/Emmy.png', '/Musa.png', '/Barry.png', '/Chris.png', '/Hannah.png', '/Bruce.png', '/Vera.png'] // the agents in the hero's team row

export default function CoreOrb({ faces = false }: { faces?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = ref.current
    if (!wrap) return
    let cancelled = false
    let cleanup = () => {}

    const start = async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const THREE: any = await import(/* webpackIgnore: true */ THREE_URL)
      if (cancelled) return
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      const mob = wrap.clientWidth < 900

      const renderer = new THREE.WebGLRenderer({ antialias: !mob, alpha: true })
      renderer.setPixelRatio(Math.min(devicePixelRatio, mob ? 1.5 : 2))
      wrap.appendChild(renderer.domElement)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
      camera.position.set(0, 0, 10)
      const world = new THREE.Group()
      scene.add(world)
      const rnd = (a: number, b: number) => a + Math.random() * (b - a)
      const ADD = THREE.AdditiveBlending

      const c = document.createElement('canvas')
      c.width = c.height = 256
      const g = c.getContext('2d')!
      const r = g.createRadialGradient(128, 128, 0, 128, 128, 128)
      r.addColorStop(0, 'rgba(255,255,255,1)')
      r.addColorStop(0.18, 'rgba(160,210,255,.9)')
      r.addColorStop(0.4, 'rgba(43,140,255,.22)')
      r.addColorStop(0.7, 'rgba(43,140,255,.05)')
      r.addColorStop(1, 'rgba(43,140,255,0)')
      g.fillStyle = r
      g.fillRect(0, 0, 256, 256)
      const tex = new THREE.CanvasTexture(c)
      tex.colorSpace = THREE.SRGBColorSpace
      const sprite = (s: number, o: number) => {
        const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, blending: ADD, transparent: true, depthWrite: false, opacity: o }))
        m.scale.set(s, s, 1)
        return m
      }

      const glow = sprite(6, 0.35); world.add(glow)
      const inner = sprite(2.2, 0.9); world.add(inner)
      const shell = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.45, 1)),
        new THREE.LineBasicMaterial({ color: 0x2b8cff, transparent: true, opacity: 0.5, blending: ADD }))
      world.add(shell)
      const shell2 = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.05, 2)),
        new THREE.LineBasicMaterial({ color: 0x9ccbff, transparent: true, opacity: 0.16, blending: ADD }))
      world.add(shell2)

      const N = mob ? 900 : 2200
      const pp = new Float32Array(N * 3)
      for (let i = 0; i < N; i++) {
        const y = 1 - (2 * (i + 0.5)) / N, rr = Math.sqrt(1 - y * y), th = i * 2.399963, R = 1.75
        pp[i * 3] = Math.cos(th) * rr * R; pp[i * 3 + 1] = y * R; pp[i * 3 + 2] = Math.sin(th) * rr * R
      }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3))
      const dots = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xbfe0ff, size: 0.022, transparent: true, opacity: 0.55, blending: ADD, depthWrite: false }))
      world.add(dots)

      const M = mob ? 250 : 700
      const dp = new Float32Array(M * 3)
      for (let i = 0; i < M; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(rnd(3.5, 9)); dp.set([v.x, v.y, v.z], i * 3) }
      const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3))
      const dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x6fa8ff, size: 0.03, transparent: true, opacity: 0.45, blending: ADD, depthWrite: false }))
      world.add(dust)

      const zero = new THREE.Vector3()
      const agents = Array.from({ length: 7 }, (_, i) => {
        const rad = faces ? 3.2 + (i % 3) * 0.55 : 2.45 + (i % 3) * 0.42 // faces orbit wider, out around the words
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd(-0.7, 0.7), rnd(0, 3), rnd(-0.5, 0.5)))
        const ring = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(new THREE.EllipseCurve(0, 0, rad, rad).getPoints(160).map((p: { x: number; y: number }) => new THREE.Vector3(p.x, 0, p.y))),
          new THREE.LineBasicMaterial({ color: 0x2b8cff, transparent: true, opacity: 0.13, blending: ADD }))
        ring.quaternion.copy(q); world.add(ring)
        const node = sprite(faces ? 0.35 : 0.55, 1); world.add(node)
        let img: HTMLImageElement | null = null
        if (faces) {
          img = document.createElement('img')
          img.src = FACES[i]; img.alt = ''
          img.style.cssText = 'position:absolute;left:0;top:0;width:36px;height:36px;border-radius:50%;border:1.5px solid color-mix(in srgb, var(--color-accent-on-dark) 60%, transparent);background:var(--color-dim);will-change:transform,opacity;transition:opacity .6s ease;'
          wrap.appendChild(img)
        }
        const lg = new THREE.BufferGeometry().setFromPoints([zero.clone(), zero.clone()])
        const link = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: 0x5aaeff, transparent: true, opacity: 0, blending: ADD })); world.add(link)
        const pulse = sprite(0.28, 0); world.add(pulse)
        return { r: rad, q, sp: (0.1 + i * 0.012) * (i % 2 ? 1 : -1) * 0.9, ph: (i / 7) * 6.283, node, link, lg, pulse, next: 1.5 + i * 0.55, k: -1, img }
      })

      let W = 1, H = 1, scale = 1
      const size = () => {
        W = wrap.clientWidth; H = wrap.clientHeight
        renderer.setSize(W, H); camera.aspect = W / H; camera.updateProjectionMatrix()
        // Centered behind the headline; smaller on phones so the text stays the first thing you read.
        scale = W < 900 ? 0.62 : 0.95
        // Sit behind the headline, above the proof line and button, so the bright core never washes out small text.
        const vh = 2 * Math.tan(THREE.MathUtils.degToRad(19)) * 10
        world.position.set(0, vh * (W < 900 ? 0.2 : 0.14), 0)
      }
      size()
      addEventListener('resize', size)

      // The hero's words and button, measured so the faces can fade out of their way.
      let boxes: { left: number; right: number; top: number; bottom: number; big: boolean; pad: number }[] = []
      const measure = () => {
        const o = wrap.getBoundingClientRect()
        const hero = document.querySelector('section[aria-label="Hero"]')
        boxes = hero ? Array.from(hero.querySelectorAll('h1, p, a')).map((el) => {
          const r = el.getBoundingClientRect()
          return { left: r.left - o.left, right: r.right - o.left, top: r.top - o.top, bottom: r.bottom - o.top, big: el.tagName === 'H1', pad: el.tagName === 'A' ? 110 : 22 }
        }) : []
      }
      measure()
      const mt = faces ? window.setInterval(measure, 1000) : 0
      let flare = 0, visible = true, raf = 0
      const v = new THREE.Vector3(), wp = new THREE.Vector3(), t0 = performance.now()
      const render = (t: number) => {
        const e = 1 - Math.pow(1 - Math.min(1, t / 2.2), 3)
        world.scale.setScalar(scale * (0.55 + 0.45 * e))
        world.rotation.y = t * 0.06; world.rotation.x = 0.18
        shell.rotation.y = t * 0.18; shell.rotation.x = t * 0.07; shell2.rotation.y = -t * 0.24; dots.rotation.y = -t * 0.05; dust.rotation.y = t * 0.01
        flare *= 0.94
        glow.material.opacity = (0.28 + 0.2 * flare + 0.03 * Math.sin(t * 1.7)) * e
        inner.material.opacity = (0.45 + 0.2 * flare) * e
        for (const a of agents) {
          const ang = a.ph + t * a.sp
          v.set(Math.cos(ang) * a.r, 0, Math.sin(ang) * a.r).applyQuaternion(a.q); a.node.position.copy(v)
          if (a.k < 0 && t > a.next) a.k = 0
          if (a.k >= 0) {
            a.k += 1 / 60 / 1.1; const k = Math.min(1, a.k)
            a.pulse.position.lerpVectors(v, zero, k); a.pulse.material.opacity = k < 1 ? 1 : 0; a.link.material.opacity = 0.55 * (1 - k * 0.6)
            const arr = a.lg.attributes.position.array; arr[0] = v.x; arr[1] = v.y; arr[2] = v.z; a.lg.attributes.position.needsUpdate = true
            if (a.k >= 1) { flare = 1; a.k = -1; a.next = t + rnd(2.5, 6); a.link.material.opacity = 0 }
          }
          a.node.material.opacity = e
          if (a.img) {
            a.node.getWorldPosition(wp); const d = wp.distanceTo(camera.position); wp.project(camera)
            const sx = ((wp.x + 1) / 2) * W, sy = ((1 - wp.y) / 2) * H
            const behind = d > camera.position.z - world.position.z + 0.4
            const sc = (W < 900 ? 0.8 : 1) * (behind ? 0.8 : 1) * (a.k >= 0 ? 1.12 : 1)
            a.img.style.transform = `translate(${sx - 18}px, ${sy - 18}px) scale(${sc})`
            // Faces never sit on the words: inside the text block they fade almost out.
            // Behind the big headline a face may show faintly; behind small text or the button it all but disappears.
            const hit = boxes.find((b) => sx > b.left - b.pad && sx < b.right + b.pad && sy > b.top - b.pad && sy < b.bottom + b.pad)
            const inText = hit ? (hit.big ? 0.4 : 0.06) : 1
            a.img.style.opacity = String((behind ? 0.35 : 0.85) * inText * e)
          }
        }
        renderer.render(scene, camera)
      }
      const loop = (now: number) => { if (!visible) return; render((now - t0) / 1000); raf = requestAnimationFrame(loop) }
      const io = new IntersectionObserver(([en]) => {
        visible = en.isIntersecting
        if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
      })
      io.observe(wrap)
      if (reduce) { wrap.style.transition = 'none'; render(5) } else raf = requestAnimationFrame(loop)
      wrap.style.opacity = '0.6' // dimmed: a backdrop, never louder than the button

      cleanup = () => {
        agents.forEach((a) => a.img?.remove()); clearInterval(mt)
        cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', size)
        renderer.dispose(); renderer.domElement.remove()
      }
    }

    // Load after the page is idle so the headline and button come first on phones.
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback
    const timer = idle ? idle(() => { start() }) : window.setTimeout(() => { start() }, 300)
    return () => {
      cancelled = true
      const cancelIdle = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback
      if (idle && cancelIdle) cancelIdle(timer); else clearTimeout(timer)
      cleanup()
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="core-orb"
      style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100vh', minHeight: '640px', zIndex: -1, pointerEvents: 'none', overflow: 'hidden', opacity: 0, transition: 'opacity 1200ms ease' }}
    />
  )
}
