/**
 * Prefija rutas locales (ej: "/profile.png") con `import.meta.env.BASE_URL`
 * para que funcionen tanto en raíz ("/") como en subdirectorios ("/linkbox/").
 */
export function withBase(path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|data:)/i.test(path)) return path;

  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}` || '/';
}
