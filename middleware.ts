import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Lista dozwolonych subdomen
const VALID_SUBDOMAINS = ['api', 'login', 'dashboard', 'discord', 'callback']

export function middleware(request: NextRequest) {
  const host = request.headers.get('host') || ''
  const subdomain = host.split('.')[0]

  // Domena główna lub dozwolona subdomena: przepuść
  if (subdomain === 'unarc' || VALID_SUBDOMAINS.includes(subdomain)) {
    return NextResponse.next()
  }

  // Wszystkie inne nieprawidłowe subdomeny: przekieruj na stronę główną
  return NextResponse.redirect(new URL('/', 'https://unarc.cc.cd'))
}

export const config = {
  matcher: '/:path*',
}
