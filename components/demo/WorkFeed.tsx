'use client'

// LOOK TEST ONLY (Frank, Dec 5, 2026: "give me some samples"). Hero backdrop idea 3: "the AI team at work". Two faint
// columns of finished tasks drift upward at the sides of the hero, each with the agent's face and a check. The tasks are
// the same lines the hero already uses; no numbers or results are claimed. The centre stays clear for the headline and
// button. CSS animation only. Reduced motion: the columns stand still.
import Image from 'next/image'

const tasks = [
  { name: 'Emmy', avatar: '/Emmy.png', task: 'Sent your abandoned-cart emails' },
  { name: 'Musa', avatar: '/Musa.png', task: 'Moved ad budget to the ads that sell' },
  { name: 'Barry', avatar: '/Barry.png', task: 'Posted today’s product video' },
  { name: 'Michael', avatar: '/Chris.png', task: 'Answered last night’s order questions' },
  { name: 'Hannah', avatar: '/Hannah.png', task: 'Wrote a product page in your voice' },
  { name: 'Bruce', avatar: '/Bruce.png', task: 'Texted your offer to your best customers' },
  { name: 'Vera', avatar: '/Vera.png', task: 'Replied to a new review' },
  { name: 'Eve', avatar: '/Evie.png', task: 'Found where shoppers drop off' },
]

function Column({ items, dur }: { items: typeof tasks; dur: number }) {
  const list = [...items, ...items]
  return (
    <div className="wf-col">
      <ul className="wf-track" style={{ animationDuration: `${dur}s` }}>
        {list.map((t, i) => (
          <li key={i} className="wf-item">
            <Image src={t.avatar} alt="" width={28} height={28} className="wf-face" />
            <span className="wf-text"><b>{t.name}</b> {t.task}</span>
            <span className="wf-check">✓</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function WorkFeed() {
  return (
    <div aria-hidden="true" className="wf">
      <Column items={tasks} dur={38} />
      <Column items={[...tasks.slice(4), ...tasks.slice(0, 4)]} dur={46} />
      <style dangerouslySetInnerHTML={{ __html: `
        .wf { position: absolute; top: 0; left: 0; right: 0; height: 100vh; min-height: 640px; z-index: -1; pointer-events: none;
              display: flex; justify-content: space-between; overflow: hidden;
              -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 18%, #000 78%, transparent 100%);
                      mask-image: linear-gradient(180deg, transparent 0, #000 18%, #000 78%, transparent 100%); }
        .wf-col { width: clamp(130px, 24vw, 330px); overflow: hidden; opacity: .55; }
        .wf-col:last-child { -webkit-mask-image: linear-gradient(270deg, #000 40%, transparent); mask-image: linear-gradient(270deg, #000 40%, transparent); }
        .wf-col:first-child { -webkit-mask-image: linear-gradient(90deg, #000 40%, transparent); mask-image: linear-gradient(90deg, #000 40%, transparent); }
        .wf-track { list-style: none; margin: 0; padding: 0 clamp(10px, 2vw, 32px); display: flex; flex-direction: column; gap: 12px;
                    animation-name: wf-up; animation-timing-function: linear; animation-iteration-count: infinite; }
        .wf-col:last-child .wf-track { animation-direction: reverse; }
        .wf-item { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px;
                   background: rgba(11,18,32,.8); border: 1px solid rgba(138,149,168,.15); font-size: 13px; line-height: 1.3; color: #B9C3D4; }
        .wf-item b { color: #F2F5FA; font-weight: 600; }
        .wf-face { width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0; background: #283245; }
        .wf-text { flex: 1; min-width: 0; }
        .wf-check { flex-shrink: 0; width: 18px; height: 18px; border-radius: 50%; background: rgba(43,140,255,.18); color: #2B8CFF;
                    font-size: 11px; display: flex; align-items: center; justify-content: center; }
        @keyframes wf-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @media (max-width: 700px) {
          /* Phones: faces and checks only, so no text competes with the headline. */
          .wf-col { width: 64px; opacity: .45; }
          .wf-track { padding: 0 8px; }
          .wf-item { padding: 6px; gap: 0; position: relative; justify-content: center; }
          .wf-text { display: none; }
          .wf-check { position: absolute; right: -2px; bottom: -2px; width: 16px; height: 16px; }
        }
        @media (prefers-reduced-motion: reduce) { .wf-track { animation: none; } }
      ` }} />
    </div>
  )
}
