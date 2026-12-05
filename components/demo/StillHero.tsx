'use client'

// LOOK TEST ONLY (Frank, Dec 5, 2026: "give me a version without an animated background... 3 or 4 versions...
// including the one... with the team"). Four heroes with nothing moving behind them, on Core in Inter:
// clean, team lineup, org chart, video-call grid. The headline, proof line and button are the live hero's,
// word for word; the button stays the one bright thing. Entrance: one short fade, none with reduced motion.
import Image from 'next/image'
import CallPromise, { HERO_PROMISE } from '@/components/CallPromise'

export type StillVariant = 'clean' | 'lineup' | 'org' | 'call'

// The team, in plain words, no numbers. Tasks match the live hero; Clark's is new.
const FRANK = { name: 'Frank', avatar: '/Frank.png', role: 'Founder', task: 'Runs your AI team' }
const TEAM = [
  { name: 'Clark', avatar: '/Clark.png', role: 'SEO agent', task: 'Gets your products found on Google' },
  { name: 'Emmy', avatar: '/Emmy.png', role: 'Email agent', task: 'Sends your abandoned-cart emails' },
  { name: 'Musa', avatar: '/Musa.png', role: 'Paid search agent', task: 'Moves ad budget to the ads that sell' },
  { name: 'Barry', avatar: '/Barry.png', role: 'Social agent', task: 'Posts your product videos every day' },
  { name: 'Michael', avatar: '/Chris.png', role: 'Customer service', task: 'Answers order questions overnight' },
  { name: 'Hannah', avatar: '/Hannah.png', role: 'Content agent', task: 'Writes product pages in your voice' },
  { name: 'Bruce', avatar: '/Bruce.png', role: 'SMS agent', task: 'Texts your offers to your best customers' },
  { name: 'Vera', avatar: '/Vera.png', role: 'Reviews agent', task: 'Replies to every new review' },
  { name: 'Eve', avatar: '/Evie.png', role: 'Conversion agent', task: 'Finds where shoppers drop off' },
]

const css = `
  :root { --sh-on-accent: #fff; } /* white on the button blue, 4.8:1 (Cora) */
  .sh { min-height: 100vh; display: flex; flex-direction: column; align-items: center; text-align: center;
    padding: clamp(120px, 12vw, 150px) clamp(20px, 5vw, 80px) clamp(72px, 9vw, 110px); background: var(--color-bg); }
  .sh-v-clean { justify-content: center; }
  .sh-in { animation: sh-in .5s cubic-bezier(.22,1,.36,1) both; }
  .sh-in-2 { animation-delay: .08s; } .sh-in-3 { animation-delay: .14s; } .sh-in-4 { animation-delay: .3s; animation-duration: .7s; }
  @keyframes sh-in { from { opacity: 0; transform: translateY(12px); } }
  .sh h1 { margin: 0; max-width: 1160px; font-family: var(--font-display); font-weight: 800; letter-spacing: -0.04em; line-height: 1;
    font-size: clamp(46px, 7vw, 100px); text-wrap: balance; overflow-wrap: break-word; min-width: 0; color: var(--color-text); }
  .sh-v-clean h1 { font-size: clamp(52px, 9.2vw, 136px); letter-spacing: -0.05em; line-height: .95; }
  .sh h1 span { display: block; }
  .sh h1 .sh-blue { color: var(--color-accent); }
  .sh-proof { margin: clamp(20px, 2.2vw, 28px) 0 0; max-width: 720px; font-family: var(--font-display); font-weight: 500;
    font-size: clamp(18px, 2.2vw, 24px); line-height: 1.4; letter-spacing: -0.02em; color: var(--color-muted); text-wrap: balance; }
  .sh-proof strong { color: var(--color-text); font-weight: 700; }
  .sh-cta { margin-top: clamp(32px, 4vw, 52px); display: flex; flex-direction: column; align-items: center; }
  .sh-btn { font-family: var(--font-display); font-weight: 500; font-size: 16px; letter-spacing: -0.01em; color: var(--sh-on-accent);
    background: var(--color-accent); padding: 16px 32px; border-radius: 980px; text-decoration: none; transition: opacity 200ms, transform 200ms; }
  .sh-v-clean .sh-btn { font-size: 17px; padding: 18px 36px; }
  .sh-btn:hover { opacity: .88; } .sh-btn:active { transform: scale(.98); }
  .sh-btn:focus-visible, .sh-tile:focus-visible { outline: 2px solid var(--color-accent-on-dark); outline-offset: 3px; }
  .sh-team { margin-top: clamp(48px, 6vw, 80px); width: 100%; max-width: 1120px; }
  .sh-face { border-radius: 14px; overflow: hidden; background: var(--color-dim); flex-shrink: 0; }
  .sh-face img { width: 100%; height: 100%; object-fit: cover; image-rendering: pixelated; display: block; }
  .sh-name { font-family: var(--font-display); font-weight: 600; font-size: 14px; color: var(--color-text); margin: 0; }
  .sh-role { font-family: var(--font-display); font-size: 13px; color: var(--color-muted); margin: 2px 0 0; line-height: 1.3; }

  /* 2. Lineup: one row, like a company photo */
  .sh-line { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: clamp(10px, 1.4vw, 20px); }
  .sh-line li { display: flex; flex-direction: column; align-items: center; gap: 10px; transition: transform 220ms cubic-bezier(.22,1,.36,1); }
  .sh-line li:hover { transform: translateY(-4px); }
  .sh-line .sh-face { width: 100%; aspect-ratio: 1; border: 1px solid var(--color-line); }
  .sh-line li:first-child .sh-face { box-shadow: 0 0 0 2px var(--color-accent-on-dark); }
  @media (max-width: 760px) { .sh-line { grid-template-columns: repeat(5, minmax(0, 1fr)); row-gap: 22px; } .sh-line .sh-role { display: none; } }

  /* 3. Org chart: Frank on top, the team reporting to him */
  .sh-org { display: flex; flex-direction: column; align-items: center; }
  .sh-boss { display: flex; align-items: center; gap: 14px; padding: 12px 20px 12px 12px; border-radius: 18px; text-align: left;
    background: var(--color-surface); border: 1px solid color-mix(in srgb, var(--color-accent-on-dark) 45%, transparent); }
  .sh-boss .sh-face { width: 52px; height: 52px; }
  .sh-stem { width: 1px; height: 28px; background: var(--color-dim); }
  .sh-reports { position: relative; display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 10px; width: 100%; padding-top: 28px; }
  .sh-reports::before { content: ""; position: absolute; top: 0; left: calc(100% / 18); right: calc(100% / 18); height: 1px; background: var(--color-dim); }
  .sh-reports li { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 6px 14px;
    border-radius: 14px; background: var(--color-surface); border: 1px solid var(--color-line); }
  .sh-reports li::before { content: ""; position: absolute; top: -28px; left: 50%; width: 1px; height: 28px; background: var(--color-dim); }
  .sh-reports .sh-face { width: 44px; height: 44px; border-radius: 50%; }
  .sh-status { display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-display); font-size: 12px; color: var(--color-muted); }
  .sh-light { width: 7px; height: 7px; border-radius: 50%; background: var(--color-accent-on-dark);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent-on-dark) 22%, transparent); }
  @media (max-width: 900px) {
    .sh-reports { grid-template-columns: repeat(3, minmax(0, 1fr)); padding-top: 20px; }
    .sh-reports::before { left: calc(100% / 6); right: calc(100% / 6); }
    .sh-reports li::before { display: none; }
    .sh-reports li:nth-child(-n+3)::before { display: block; top: -20px; height: 20px; }
  }

  /* 4. Video-call grid: each agent on camera, one line on what they're doing */
  .sh-call { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; max-width: 980px; margin: 0 auto;
    padding: 10px; border-radius: 22px; background: var(--color-band); border: 1px solid var(--color-line); }
  .sh-tile { position: relative; aspect-ratio: 16 / 9; border-radius: 14px; overflow: hidden; background: var(--color-surface);
    display: flex; align-items: center; justify-content: center; text-align: left; }
  .sh-tile .sh-face { width: 24%; aspect-ratio: 1; border-radius: 50%; margin-bottom: 14%; }
  .sh-cap { position: absolute; left: 8px; right: 8px; bottom: 8px; padding: 6px 10px; border-radius: 10px;
    background: color-mix(in srgb, var(--color-bg) 78%, transparent); }
  .sh-cap .sh-name { font-size: 13px; } .sh-cap .sh-role { font-size: 12px; margin: 1px 0 0; color: var(--color-muted);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .sh-tile-on { box-shadow: inset 0 0 0 2px var(--color-accent-on-dark); }
  @media (max-width: 760px) { .sh-call { grid-template-columns: repeat(2, minmax(0, 1fr)); } .sh-call li:nth-child(n+7) { display: none; } }
  @media (max-width: 760px) { .sh-tile { aspect-ratio: 4 / 3; } }

  @media (prefers-reduced-motion: reduce) { .sh-in { animation: none; } .sh-line li, .sh-btn { transition: none; } }
`

function Face({ src, size }: { src: string; size: number }) {
  return (
    <span className="sh-face">
      <Image src={src} alt="" width={size} height={size} />
    </span>
  )
}

export default function StillHero({ variant }: { variant: StillVariant }) {
  return (
    <section aria-label="Hero" className={`sh sh-v-${variant}`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <h1 className="sh-in">
        <span>We build AI teams</span>
        <span className="sh-blue">that grow your business.</span>
      </h1>
      <p className="sh-proof sh-in sh-in-2">
        Proven inside an <strong>8-figure e&#8209;commerce operation running 30+&nbsp;online stores</strong>. Now we build yours.
      </p>
      <div className="sh-cta sh-in sh-in-3">
        <a className="sh-btn" href="/contact">Get my free AI plan</a>
        <CallPromise text={HERO_PROMISE} />
      </div>

      {variant === 'lineup' && (
        <div className="sh-team sh-in sh-in-4">
          <ul className="sh-line" aria-label="Your team" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {[FRANK, ...TEAM].map((a) => (
              <li key={a.name}>
                <Face src={a.avatar} size={112} />
                <div>
                  <p className="sh-name">{a.name}</p>
                  <p className="sh-role">{a.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {variant === 'org' && (
        <div className="sh-team sh-org sh-in sh-in-4">
          <div className="sh-boss">
            <Face src={FRANK.avatar} size={52} />
            <div>
              <p className="sh-name">Frank, founder</p>
              <p className="sh-role">Runs your AI team with you</p>
            </div>
          </div>
          <div className="sh-stem" />
          <ul className="sh-reports" aria-label="Your AI team" style={{ listStyle: 'none', margin: 0 }}>
            {TEAM.map((a) => (
              <li key={a.name}>
                <Face src={a.avatar} size={44} />
                <div>
                  <p className="sh-name">{a.name}</p>
                  <p className="sh-role">{a.role}</p>
                </div>
                <span className="sh-status"><span className="sh-light" aria-hidden="true" />Working</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {variant === 'call' && (
        <div className="sh-team sh-in sh-in-4">
          <ul className="sh-call" aria-label="Your AI team at work" style={{ listStyle: 'none' }}>
            {TEAM.map((a, i) => (
              <li key={a.name} className={`sh-tile${i === 4 ? ' sh-tile-on' : ''}`}>
                <Face src={a.avatar} size={96} />
                <div className="sh-cap">
                  <p className="sh-name">{a.name}</p>
                  <p className="sh-role">{a.task}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
