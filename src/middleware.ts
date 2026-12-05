import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getSession } from './lib/auth'

const publicPaths = ['/login']
const protectedPaths = ['/home', '/change-password', '/admin', '/time-zone', '/department', '/stats', '/target', '/calendar', '/resource', '/history']

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public paths
  if (publicPaths.some(path => pathname.startsWith(path))) {
    // If user is already logged in and tries to access login, redirect to home
    if (pathname === '/login') {
      const session = await getSession()
      if (session) {
        if (session.forcePasswordChange) {
          return NextResponse.redirect(new URL('/change-password', request.url))
        }
        return NextResponse.redirect(new URL('/home', request.url))
      }
    }
    return NextResponse.next()
  }

  // Check authentication for protected paths
  const session = await getSession()

  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Force password change if needed
  if (session.forcePasswordChange && pathname !== '/change-password') {
    return NextResponse.redirect(new URL('/change-password', request.url))
  }

  // Admin-only paths
  if (pathname.startsWith('/admin') && session.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/home', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|images).*)',
  ],
}
