import { NextRequest, NextResponse } from 'next/server'

// No fallback by design: if SITE_PASSWORD is unset or empty, the gate fails
// closed rather than accepting a default that lives in source control.
const PASSWORD = process.env.SITE_PASSWORD

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Local preview only (next dev): no password. The live site stays gated.
  if (process.env.NODE_ENV === 'development') return NextResponse.next()

  // Allow the password page, any API route, Next assets, and public files.
  // API routes are open so they can stream and return their own JSON errors
  // rather than being 302'd to an HTML password screen.
  if (
    pathname.startsWith('/password') ||
    // Temporary public look previews (Frank, Dec 5: "Don't put it behind a password"). Delete after he picks. /demo/core also covers core-2, core-3 and core-field.
    pathname.startsWith('/demo/field') ||
    pathname.startsWith('/demo/core') ||
    pathname.startsWith('/demo/still') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    /\.(png|jpe?g|gif|svg|webp|ico|txt|xml|json|webmanifest)$/i.test(pathname)
  ) {
    return NextResponse.next()
  }

  // Misconfiguration: deny everything instead of silently opening the site.
  if (!PASSWORD) {
    return new NextResponse(
      'Site password is not configured. Set SITE_PASSWORD and redeploy.',
      { status: 503, headers: { 'Content-Type': 'text/plain' } },
    )
  }

  const cookie = req.cookies.get('site-auth')?.value
  if (cookie === PASSWORD) {
    return NextResponse.next()
  }

  const url = req.nextUrl.clone()
  url.pathname = '/password'
  url.searchParams.set('from', pathname)
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
