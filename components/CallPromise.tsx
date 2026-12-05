// The one promise under every "Get my free AI plan" button (Frank, Dec 5, 2026).
export const CALL_PROMISE = 'Send us your store. Your plan arrives within the hour: 3 places AI would save you time and money.'

export default function CallPromise({ dark = false, align = 'center' }: { dark?: boolean; align?: 'center' | 'left' }) {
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
      {CALL_PROMISE}
    </p>
  )
}
