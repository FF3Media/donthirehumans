// Text contrast helpers for the dark Core look (Cora's re-check, Dec 5, 2026).
// Agent and industry brand colors were picked for white pages; on navy some fall under 4.5:1.

const lum = (hex: string) => {
  const h = hex.replace('#', '')
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}
const mix = (hex: string, t: number) => {
  const h = hex.replace('#', '')
  return '#' + [0, 2, 4].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) + (255 - parseInt(h.slice(i, i + 2), 16)) * t).toString(16).padStart(2, '0')).join('')
}

/** A brand color made light enough to read as text on the Core navy (at least 5.2:1 on the card color #0B1220, which leaves room for the tinted cards). */
export function onDark(hex: string, bg = '#0B1220', target = 5.2): string {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return hex
  let t = 0
  let c = hex
  while (ratio(c, bg) < target && t < 1) { t += 0.04; c = mix(hex, t) }
  return c
}

/** A brand color as text on a badge tinted with that same color (`${color}18` over the card): measured against the tint. */
export function onTint(hex: string, alphaHex = '18', base = '#141B29'): string { // base: the card (#0B1220 plus 4% white), per Cora
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return hex
  const a = parseInt(alphaHex, 16) / 255
  const ch = (h: string, i: number) => parseInt(h.slice(1 + i, 3 + i), 16)
  const bg = '#' + [0, 2, 4].map((i) => Math.round(ch(base, i) * (1 - a) + ch(hex, i) * a).toString(16).padStart(2, '0')).join('')
  return onDark(hex, bg, 5)
}

/** Text color for a button filled with a brand color: dark ink on light colors, white on dark ones. */
export function inkOn(hex: string): string {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) return '#fff'
  return ratio('#ffffff', hex) >= 4.5 ? '#fff' : '#05080F'
}
