'use client'

// LOOK TEST ONLY (Frank, Dec 5, 2026: "show me what that [Field theme] animation would look like on our current site").
// The Field theme's hero (Frank Media/website/design/field/index.html): a field of light points rolling like a calm sea
// toward the horizon. Ported calmer than samples 1 and 2 ("a bit distracting from the CTA"):
// - slower, lower waves; no bright sweep; no mouse ripple;
// - dimmed, and faded out around the headline and button, so the button stays the clear focus;
// - reduced motion: one still frame; phones: fewer points, lower resolution; three.js loads after the page is idle;
// - stops drawing when the hero is off screen.
import { useEffect, useRef } from 'react'

const THREE_URL = 'https://unpkg.com/three@0.160.0/build/three.module.js'

export default function FieldWaves() {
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
      const PR = Math.min(devicePixelRatio, mob ? 1.25 : 2)

      const renderer = new THREE.WebGLRenderer({ antialias: !mob, alpha: true })
      renderer.setPixelRatio(PR)
      wrap.appendChild(renderer.domElement)
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200)
      camera.position.set(0, 2.6, 9)
      camera.lookAt(0, 3.2, -6)

      const geo = new THREE.PlaneGeometry(70, 46, mob ? 140 : 240, mob ? 92 : 158)
      geo.rotateX(-Math.PI / 2)
      const n = geo.attributes.position.count
      const rand = new Float32Array(n)
      for (let i = 0; i < n; i++) rand[i] = Math.random()
      geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))
      const uni = { uTime: { value: 0 }, uPR: { value: PR }, uIn: { value: 0 } }
      const mat = new THREE.ShaderMaterial({
        uniforms: uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `
          uniform float uTime, uPR, uIn; attribute float aRand; varying float vH, vD, vR;
          void main() {
            vec3 p = position;
            float h = sin(p.x * .32 + uTime * .4) * .3 + sin(p.z * .45 + uTime * .28) * .26 + sin((p.x + p.z) * .75 + uTime * .6) * .08;
            h *= uIn; p.y = h; vH = h; vR = aRand;
            vec4 mv = modelViewMatrix * vec4(p, 1.); vD = -mv.z;
            gl_PointSize = (1.4 + aRand * 1.2) * (11. / vD) * uPR;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          varying float vH, vD, vR;
          void main() {
            vec2 c = gl_PointCoord - .5; float a = smoothstep(.5, .05, length(c));
            vec3 col = mix(vec3(.07, .24, .62), vec3(.55, .83, 1.), smoothstep(-.35, .65, vH));
            float fog = smoothstep(42., 5., vD) * smoothstep(2., 8., vD);
            gl_FragColor = vec4(col, a * fog * (.45 + .4 * vR));
          }`,
      })
      scene.add(new THREE.Points(geo, mat))

      const size = () => {
        const W = wrap.clientWidth, H = wrap.clientHeight
        renderer.setSize(W, H); camera.aspect = W / H; camera.fov = W < 900 ? 62 : 50; camera.updateProjectionMatrix()
      }
      size()
      addEventListener('resize', size)

      const t0 = performance.now()
      let raf = 0, visible = true
      const render = (t: number) => {
        uni.uTime.value = t
        uni.uIn.value = 1 - Math.pow(1 - Math.min(1, t / 2.5), 3)
        camera.position.x = Math.sin(t * 0.05) * 0.6
        camera.lookAt(0, 3.2, -6)
        renderer.render(scene, camera)
      }
      const loop = (now: number) => { if (!visible) return; render((now - t0) / 1000); raf = requestAnimationFrame(loop) }
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting
        if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop) }
      })
      io.observe(wrap)
      if (reduce) render(6); else raf = requestAnimationFrame(loop)
      wrap.style.opacity = '0.7'

      cleanup = () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', size); renderer.dispose(); renderer.domElement.remove() }
    }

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
      className="field-waves"
      style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '100vh', minHeight: '640px', zIndex: -1,
        pointerEvents: 'none', opacity: 0, transition: 'opacity 1200ms ease',
        // Quiet zone around the headline and button: the field fades out there.
        WebkitMaskImage: 'radial-gradient(ellipse 55% 42% at 50% 50%, transparent 0%, color-mix(in srgb, currentColor 25%, transparent) 55%, currentColor 100%)',
        maskImage: 'radial-gradient(ellipse 55% 42% at 50% 50%, transparent 0%, color-mix(in srgb, currentColor 25%, transparent) 55%, currentColor 100%)',
      }}
    />
  )
}
