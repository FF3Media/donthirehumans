import { NextRequest, NextResponse } from 'next/server'

// No fallback by design — see middleware.ts.
const PASSWORD = process.env.SITE_PASSWORD

export async function POST(req: NextRequest) {
  if (!PASSWORD) {
    return NextResponse.json(
      { success: false, error: 'Site password is not configured.' },
      { status: 503 },
    )
  }

  const { password } = await req.json()

  if (password === PASSWORD) {
    const res = NextResponse.json({ success: true })
    res.cookies.set('site-auth', PASSWORD, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: '/',
    })
    return res
  }

  return NextResponse.json({ success: false }, { status: 401 })
}
