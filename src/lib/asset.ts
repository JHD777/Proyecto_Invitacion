/**
 * Helper de rutas públicas.
 *
 * En GitHub Pages el sitio NO vive en la raíz del dominio, sino en
 * `/Proyecto_Invitacion/`. `import.meta.env.BASE_URL` ya incluye ese prefijo
 * (configurado en astro.config.mjs), así que todas las imágenes, el audio y la
 * imagen de OpenGraph deben pasar por aquí.
 *
 *   asset('/images/bachiller.jpg')
 *   → '/Proyecto_Invitacion/images/bachiller.jpg'
 */
const RAW_BASE = import.meta.env.BASE_URL || '/';
const BASE = RAW_BASE.replace(/\/+$/, '');

export function asset(path: string): string {
  if (!path) return BASE || '/';

  // URLs absolutas (http, https, //, data:, blob:) se respetan tal cual.
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  const clean = path.replace(/^\/+/, '');
  return clean ? `${BASE}/${clean}` : `${BASE}/`;
}

/** URL absoluta del sitio (útil para canonical y OpenGraph). */
export function absoluteUrl(path: string, site: URL | undefined): string {
  const relative = asset(path);
  if (!site) return relative;
  return new URL(relative, site).href;
}
