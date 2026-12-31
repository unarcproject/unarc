// middleware.ts (katalog główny projektu)
export default function middleware(request: Request) {
  const url = new URL(request.url);
  const host = request.headers.get('host') || '';
  const pathname = url.pathname;

  // Subdomeny, które wymagają, aby ścieżka zaczynała się od /<subdomain>
  const SUBDOMAIN_FOLDERS: Record<string, string> = {
    'dashboard.unarc.cc.cd': '/dashboard',
    'discord.unarc.cc.cd': '/discord',
    'callback.unarc.cc.cd': '/callback',
    'login.unarc.cc.cd': '/login',
    'api.unarc.cc.cd': '/api',
  };

  const requiredPrefix = SUBDOMAIN_FOLDERS[host];

  if (requiredPrefix) {
    // Jeśli ścieżka nie zaczyna się od wymaganego prefiksu, przekieruj na stronę główną
    if (pathname === '/' || !pathname.startsWith(requiredPrefix)) {
      return Response.redirect('https://unarc.cc.cd', 302);
    }
    // W przeciwnym razie przepuść (Vercel wewnętrznie kieruje do odpowiedniego folderu)
    return;
  }

  // Domena główna: przekieruj podścieżki na odpowiednie subdomeny
  if (host === 'unarc.cc.cd') {
    if (pathname === '/') {
      return; // Strona główna przepuszczaj
    }

    const firstSegment = '/' + pathname.split('/')[1];
    const targetHost = Object.entries(SUBDOMAIN_FOLDERS).find(
      ([, prefix]) => prefix === firstSegment
    )?.[0];

    if (targetHost) {
      const restPath = pathname.slice(firstSegment.length) || '/';
      return Response.redirect(`https://${targetHost}${restPath}`, 302);
    }

    // Nieistniejące ścieżki przekieruj na stronę główną
    return Response.redirect('https://unarc.cc.cd', 302);
  }

  return; // Inne przypadki przepuść
}
