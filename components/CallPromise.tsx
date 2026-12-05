// The full promise (plan page and inner pages). On the homepage it shows under the hero button only (Frank, Dec 5, 2026).
export const CALL_PROMISE = 'Send us your store. Your plan arrives within 24 hours: 3 places AI would save you time and money.'

// Homepage hero only (Frank, Dec 5, 2026): one short line, no "Free."
export const HERO_PROMISE = 'Your plan arrives within 24 hours.'

export default function CallPromise({ dark = false, align = 'center', text = CALL_PROMISE }: { dark?: boolean; align?: 'center' | 'left'; text?: string }) {
  return (
    <p
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: '14px',
        lineHeight: 1.5,
        letterSpacing: '-0.01em',
        color: dark ? 'rgba(255,255,255,0.72)' : 'var(--color-muted)',
        margin: '12px 0 0',
        textAlign: align,
        maxWidth: '360px',
        marginLeft: align === 'center' ? 'auto' : 0,
        marginRight: align === 'center' ? 'auto' : 0,
        textWrap: 'balance',
      }}
    >
      {text}
    </p>
  )
}
