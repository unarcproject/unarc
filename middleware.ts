// middleware.ts (katalog główny projektu)
export default function middleware(request: Request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Żądania do strony głównej przepuszczaj bezpośrednio, nie przekierowuj
  if (pathname === '/') {
    return;
  }

  // Mapowanie ścieżek na subdomeny
  const subdomainMap: Record<string, string> = {
    '/api': 'api.unarc.cc.cd',
    '/login': 'login.unarc.cc.cd',
    '/dashboard': 'dashboard.unarc.cc.cd',
    '/discord': 'discord.unarc.cc.cd',
    '/callback': 'callback.unarc.cc.cd',
  };

  const firstSegment = '/' + pathname.split('/')[1];

  if (subdomainMap[firstSegment]) {
    const targetHost = subdomainMap[firstSegment];
    const restPath = pathname.slice(firstSegment.length) || '/';
    return Response.redirect(`https://${targetHost}${restPath}`, 302);
  }

  // Nieistniejące ścieżki przekieruj na stronę główną
  return Response.redirect('https://unarc.cc.cd', 302);
}
