// middleware.ts (katalog główny projektu)
export default function middleware(request: Request) {
  const host = request.headers.get('host') || ''
  const subdomain = host.split('.')[0]
  const VALID = ['api', 'login', 'dashboard', 'discord', 'callback']

  if (subdomain === 'unarc' || VALID.includes(subdomain)) {
    return // przepuść
  }

  return Response.redirect('https://unarc.cc.cd', 302)
}

export const config = {
  matcher: '/:path*',
}
