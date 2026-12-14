import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const SESSION_COOKIE_NAME = 'session'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Login and signup pages are public (signup creates a PENDING account
  // that still cannot sign in until an ADMIN or HEAD approves it)
  if (pathname.startsWith('/login') || pathname.startsWith('/signup')) {
    return NextResponse.next()
  }

  // Everything else needs a session cookie (cheap check only).
  // The real validation happens on the server in each page.
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images).*)'],
}