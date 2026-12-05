'use client'

// LOOK TEST ONLY. An exact port of the Field theme's hero animation (Frank Media/website/design/field/index.html),
// Frank, Dec 5, 2026: "make it the same design as the original field demo". Same waves, speed, brightness, sweep,
// mouse ripple, camera drift and scroll tilt, same hero gradient and horizon glow. Nothing toned down.
// Kept from the site's rules: reduced motion shows one still frame; three.js loads after the page is idle;
// drawing stops when the hero is off screen. Touch moves the ripple on phones (pointer events cover touch).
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
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      const PR = Math.min(devicePixelRatio, 2)
      renderer.setPixelRatio(PR)
      wrap.appendChild(renderer.domElement)
      const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200)
      camera.position.set(0, 2.6, 9); camera.lookAt(0, 3.2, -6)
      const geo = new THREE.PlaneGeometry(70, 46, 280, 184); geo.rotateX(-Math.PI / 2)
      const n = geo.attributes.position.count, rand = new Float32Array(n)
      for (let i = 0; i < n; i++) rand[i] = Math.random()
      geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))
      const uni = { uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0, -2) }, uPR: { value: PR }, uIn: { value: 0 } }
      const mat = new THREE.ShaderMaterial({
        uniforms: uni, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: `
uniform float uTime,uPR,uIn;uniform vec2 uMouse;attribute float aRand;varying float vH,vD,vB,vR;
void main(){vec3 p=position;
 float h=sin(p.x*.32+uTime*.55)*.38+sin(p.z*.45+uTime*.38)*.32+sin((p.x+p.z)*.75+uTime*.9)*.12+sin(p.x*1.3-p.z*.9+uTime*1.3)*.05;
 float d=distance(p.xz,uMouse);h+=sin(d*2.4-uTime*3.2)*.28*exp(-d*.32);
 h*=uIn;p.y=h;vH=h;vR=aRand;
 float sweep=mod(uTime*5.,46.)-23.;vB=exp(-pow(p.z-sweep,2.)*.35);
 vec4 mv=modelViewMatrix*vec4(p,1.);vD=-mv.z;
 gl_PointSize=(1.6+aRand*1.4+vB*2.)*(11./vD)*uPR;gl_Position=projectionMatrix*mv;}`,
        fragmentShader: `
varying float vH,vD,vB,vR;
void main(){vec2 c=gl_PointCoord-.5;float a=smoothstep(.5,.05,length(c));
 vec3 col=mix(vec3(.07,.24,.62),vec3(.55,.83,1.),smoothstep(-.35,.65,vH));col+=vB*vec3(.5,.75,1.);
 float fog=smoothstep(42.,5.,vD)*smoothstep(2.,8.,vD);
 gl_FragColor=vec4(col,a*fog*(.55+.45*vR)+vB*a*fog*.6);}`,
      })
      scene.add(new THREE.Points(geo, mat))

      const size = () => {
        const W = wrap.clientWidth, H = wrap.clientHeight
        renderer.setSize(W, H); camera.aspect = W / H; camera.fov = W < 900 ? 62 : 50; camera.updateProjectionMatrix()
      }
      size()
      addEventListener('resize', size)

      // Mouse ripple: the cursor (or a finger) is projected onto the field and the waves ring out from it.
      const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3(), ndc = new THREE.Vector2()
      const target = new THREE.Vector2(0, -2)
      const move = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect()
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
        ray.setFromCamera(ndc, camera)
        if (ray.ray.intersectPlane(plane, hit)) target.set(hit.x, hit.z)
      }
      addEventListener('pointermove', move)
      addEventListener('pointerdown', move)

      const t0 = performance.now()
      let raf = 0, visible = true
      const render = (t: number) => {
        uni.uTime.value = t
        uni.uIn.value = 1 - Math.pow(1 - Math.min(1, t / 2.5), 3)
        uni.uMouse.value.lerp(target, 0.06)
        camera.position.x = Math.sin(t * 0.07) * 0.8
        camera.position.y = 2.6 - Math.min(scrollY, 800) * 0.0015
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

      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect()
        removeEventListener('resize', size); removeEventListener('pointermove', move); removeEventListener('pointerdown', move)
        renderer.dispose(); renderer.domElement.remove()
      }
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
      aria-hidden="true"
      className="field-waves"
      style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '100vh', minHeight: '760px', zIndex: -1, pointerEvents: 'none', overflow: 'hidden',
        // The Field hero's own gradient, ending in the Core page color so the sections below join it cleanly.
        background: 'linear-gradient(color-mix(in srgb, var(--color-bg) 40%, black) 0%, var(--color-bg) 45%, color-mix(in srgb, var(--color-accent) 14%, var(--color-bg)) 100%)',
      }}
    >
      <div ref={ref} style={{ position: 'absolute', inset: 0 }} />
      {/* The horizon glow */}
      <div style={{
        position: 'absolute', left: 0, right: 0, top: '66%', height: '240px', marginTop: '-120px', pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, color-mix(in srgb, var(--color-accent-on-dark) 28%, transparent), transparent 70%)',
      }} />
      {/* The Field hero's dark pool behind the words (.copy::before in the original), so small text stays readable */}
      <div style={{
        position: 'absolute', left: '50%', top: '4%', width: 'min(1100px, 96vw)', height: '96%', transform: 'translateX(-50%)', pointerEvents: 'none',
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, color-mix(in srgb, var(--color-bg) 85%, transparent), transparent 72%)',
      }} />
    </div>
  )
}
