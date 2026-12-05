'use client'

// LOOK TEST ONLY: sample 5 (Frank, Dec 5, 2026: "Give me some more samples... Push the team").
// Signal beams: thin lines run in from every edge of the screen and meet at one point above the headline.
// Small packets of light travel inward along them at different speeds: work arriving from every direction,
// all landing in one place. Calm by design:
// - pure SVG and CSS (no library, nothing to download);
// - the area around the button is masked out, so nothing moves near it;
// - reduced motion: the packets hold still mid-line; phones: half the beams;
// - starts after the headline (fades in at 0.6s).
import { useMemo } from 'react'

const FX = 720, FY = 120 // meeting point, in a 1440 x 900 frame: centered, just above the headline

// Start points around the edges (not evenly spaced, so it never reads as a pattern).
const STARTS: [number, number][] = [
  [0, 90], [0, 330], [0, 610], [0, 860], [180, 0], [420, 0], [610, 0], [860, 0], [1080, 0], [1300, 0],
  [1440, 120], [1440, 380], [1440, 640], [1440, 880], [140, 900], [1290, 900],
]

export default function SignalBeams() {
  const beams = useMemo(
    () =>
      STARTS.map(([x, y], i) => {
        // A gentle bend so the lines feel drawn, not ruled.
        const mx = (x + FX) / 2 + (i % 2 ? 1 : -1) * (40 + (i * 37) % 90)
        const my = (y + FY) / 2 + (i % 3 ? -1 : 1) * (30 + (i * 23) % 70)
        return {
          d: `M${x} ${y} Q${mx} ${my} ${FX} ${FY}`,
          dur: 3.6 + ((i * 1.37) % 3.2), // 3.6s to 6.8s
          delay: 0.6 + ((i * 0.83) % 4.1),
          phone: i % 2 === 0,
        }
      }),
    [],
  )

  return (
    <div aria-hidden="true" className="sb-wrap">
      <style>{`
        .sb-wrap { position: absolute; top: 0; left: 0; right: 0; height: 100vh; min-height: 640px; z-index: -1; pointer-events: none;
          color: var(--color-accent-on-dark); opacity: 0; animation: sb-in 1.4s ease 0.4s forwards;
          -webkit-mask-image: radial-gradient(ellipse 34% 20% at 50% 64%, transparent 0%, transparent 55%, currentColor 100%);
                  mask-image: radial-gradient(ellipse 34% 20% at 50% 64%, transparent 0%, transparent 55%, currentColor 100%); }
        .sb-wrap svg { width: 100%; height: 100%; display: block; }
        .sb-line { fill: none; stroke: currentColor; stroke-opacity: .1; stroke-width: 1; }
        .sb-pkt { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-dasharray: 46 1000;
          stroke-dashoffset: 1000; animation: sb-go var(--dur) cubic-bezier(.45,0,.2,1) var(--delay) infinite; opacity: .85; }
        .sb-core { fill: currentColor; opacity: .5; transform-origin: ${FX}px ${FY}px; transform-box: view-box; animation: sb-breathe 5s ease-in-out infinite; }
        .sb-halo { fill: url(#sb-g); opacity: .55; }
        @keyframes sb-in { to { opacity: .75; } }
        @keyframes sb-go { 0% { stroke-dashoffset: 1000; } 100% { stroke-dashoffset: -46; } }
        @keyframes sb-breathe { 0%, 100% { opacity: .35; transform: scale(1); } 50% { opacity: .6; transform: scale(1.25); } }
        @media (max-width: 899px) { .sb-phone-off { display: none; } }
        @media (prefers-reduced-motion: reduce) {
          .sb-wrap { animation: none; opacity: .75; }
          .sb-pkt { animation: none; stroke-dashoffset: 500; }
          .sb-core { animation: none; }
        }
      `}</style>
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="sb-g">
            <stop offset="0" stopColor="currentColor" stopOpacity=".35" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>
        {beams.map((b, i) => (
          <g key={i} className={b.phone ? undefined : 'sb-phone-off'}>
            <path className="sb-line" d={b.d} pathLength={1000} />
            <path className="sb-pkt" d={b.d} pathLength={1000} style={{ ['--dur' as string]: `${b.dur}s`, ['--delay' as string]: `${b.delay}s` }} />
          </g>
        ))}
        <circle className="sb-halo" cx={FX} cy={FY} r={90} />
        <circle className="sb-core" cx={FX} cy={FY} r={3.5} />
      </svg>
    </div>
  )
}
