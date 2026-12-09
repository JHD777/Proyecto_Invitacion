// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN PARA GITHUB PAGES
 *  Cambia únicamente `site` (tu usuario de GitHub) si el repositorio cambia.
 *
 *  - Si el repo se llama exactamente `Proyecto_Invitacion` y vive en
 *    https://github.com/TU_USUARIO/Proyecto_Invitacion
 *    → site: 'https://TU_USUARIO.github.io'  y  base: '/Proyecto_Invitacion'
 *
 *  - Si publicas en un dominio propio (ej. https://gala-mipromocion.com)
 *    → site: 'https://gala-mipromocion.com' y base: '/'
 *
 *  - Si el repositorio es TU_USUARIO.github.io (repositorio raíz)
 *    → site: 'https://TU_USUARIO.github.io' y base: '/'
 * ─────────────────────────────────────────────────────────────────────────────
 */
const GITHUB_USER = 'TU_USUARIO'; // ← cambia esto por tu usuario de GitHub
const REPO_NAME = 'Proyecto_Invitacion'; // ← cambia esto si renombras el repo

export default defineConfig({
  site: `https://${GITHUB_USER}.github.io`,
  base: `/${REPO_NAME}`,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve('./src'),
      },
    },
  },
});
