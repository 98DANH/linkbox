/** Valida que una URL sea http o https segura */
export function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Intenta obtener la imagen OpenGraph (`og:image` o `twitter:image`) de una URL
 * en tiempo de compilación. Devuelve `null` si falla o no existe.
 */
export async function fetchOgImage(rawUrl: string): Promise<string | null> {
  if (!isSafeHttpUrl(rawUrl)) return null;

  try {
    const response = await fetch(rawUrl, {
      signal: AbortSignal.timeout(4000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BoxLinkBot/1.0)',
      },
    });
    if (!response.ok) return null;

    const html = await response.text();
    const match =
      html.match(
        /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i
      ) ||
      html.match(
        /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i
      ) ||
      html.match(
        /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i
      );

    if (!match?.[1]) return null;
    const resolved = new URL(match[1], rawUrl).href;
    return isSafeHttpUrl(resolved) ? resolved : null;
  } catch {
    return null;
  }
}

