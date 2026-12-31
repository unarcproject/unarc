// middleware.ts (katalog główny projektu)
export default function middleware(request: Request) {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Mapowanie ścieżek na subdomeny
  const subdomainMap: Record<string, string> = {
    '/api': 'api.unarc.cc.cd',
    '/login': 'login.unarc.cc.cd',
    '/dashboard': 'dashboard.unarc.cc.cd',
    '/discord': 'discord.unarc.cc.cd',
    '/callback': 'callback.unarc.cc.cd',
  };

  // Sprawdź, czy pierwszy segment ścieżki pasuje do skonfigurowanej podścieżki
  const firstSegment = '/' + pathname.split('/')[1];

  if (subdomainMap[firstSegment]) {
    const targetHost = subdomainMap[firstSegment];
    // Zachowaj pozostałą część ścieżki (usuń pierwszy segment)
    const restPath = pathname.slice(firstSegment.length) || '/';
    return Response.redirect(`https://${targetHost}${restPath}`, 302);
  }

  // Jeśli ścieżka nie pasuje do żadnej skonfigurowanej podścieżki, przekieruj na stronę główną
  return Response.redirect('https://unarc.cc.cd', 302);
}
