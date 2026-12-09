# AGENTS.md — Guía para Agentes y Reutilización de la Plantilla

Este repositorio es una **plantilla estática en Astro + Tailwind CSS** diseñada para crear invitaciones virtuales de **graduación personal (un solo bachiller)**, listas para desplegarse en **GitHub Pages**.

---

## 1. Regla Principal: Enfoque Personal
- Esta invitación celebra a **un único estudiante/bachiller**, no a una promoción grupal.
- Toda la narrativa, jerarquía tipográfica, dedicatoria y firma deben girar en torno al graduado(a) y su familia.

---

## 2. Stack y Comandos
- **Framework:** Astro (`output: 'static'`) + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript estricto.
- **Iconos:** `@lucide/astro`.
- **Comandos:**
  - `npm run dev` — Servidor local con recarga en vivo.
  - `npm run check` — Verificación de tipos y plantillas (`astro check`).
  - `npm run build` — Compila el sitio estático en `dist/`.
  - `npm run preview` — Sirve `dist/` localmente tal como se verá en GitHub Pages.
  - `npm run placeholders` — Regenera las imágenes placeholder (`og-cover.jpg`, `logo-colegio.png`).
- **Nota de entorno:** Si `astro check` falla por permisos al escribir telemetría global, ejecutar con `ASTRO_TELEMETRY_DISABLED=1`.

---

## 3. Arquitectura y Archivos Clave
1. **`src/data/invitation.ts`** *(Fuente única de verdad)*
   - Centraliza todos los textos, fechas (`dateISO`), lugares, links de Google Maps / GPS, galería, música y metadatos SEO/OpenGraph.
   - Al reutilizar el proyecto para otra persona, **edita primero este archivo** antes de tocar componentes.
2. **`src/lib/asset.ts`** *(Rutas compatibles con GitHub Pages)*
   - Todas las rutas públicas (`/images/...`, `/audio/...`) **deben pasar por `asset()`** o `absoluteUrl()` para respetar el `base` configurado en `astro.config.mjs`.
3. **`src/styles/global.css`** *(Tokens de diseño `@theme`)*
   - Define fuentes (`--font-display`, `--font-sans`) y paleta (`--color-midnight`, `--color-night`, `--color-night-2`, `--color-gold`, `--color-champagne`, `--color-ivory`, `--color-warm`).
   - Para adaptar el sitio a los **colores de un colegio**, actualiza las variables `@theme` y los gradientes radiales del `body` manteniendo contraste AA/AAA y estética editorial elegante.
4. **`src/pages/index.astro`** *(Composición de secciones)*
   - Controla el orden y visibilidad de los bloques. Para quitar o agregar una sección (por ejemplo, quitar `RsvpSection`, ocultar Dress Code, o añadir un bloque de ubicación GPS/QR o calendario), hazlo aquí manteniendo los componentes independientes.
5. **`src/components/ImageFrame.astro`**
   - Renderiza imágenes con fallback automático (`data-image-error`) mostrando un marco editorial con monograma si falta el archivo.
6. **`src/components/WelcomeOverlay.astro`**
   - Detecta en tiempo de build si `public/audio/music.mp3` existe. Si existe, inicia la música al pulsar «Abrir Invitación» y muestra el botón flotante Play/Pausa.

---

## 4. Estructura de Assets (`public/`)
- `public/images/bachiller.jpg` — Retrato principal del estudiante.
- `public/images/logo-colegio.png` — Escudo/logo del colegio (idealmente PNG con fondo transparente).
- `public/images/galeria-1.jpg` ... `galeria-4.jpg` — Fotos de recuerdos.
- `public/images/og-cover.jpg` — Portada `1200x630` para vista previa al compartir en WhatsApp.
- `public/audio/music.mp3` — Música ambiental en bucle (MP3 ligero, < 3 MB recomendado).

---

## 5. Checklist para Reutilizar con Otro Bachiller
1. Actualizar `GITHUB_USER` y `REPO_NAME` (y `base` si usa dominio propio) en `astro.config.mjs`.
2. Reemplazar los archivos en `public/images/` y `public/audio/music.mp3`.
3. Actualizar `src/styles/global.css` si se adaptan los colores al colegio del nuevo graduado.
4. Rellenar `src/data/invitation.ts` con los datos reales (nombre, iniciales, fecha ISO, lugares/GPS, dedicatoria, itinerario, galería).
5. Ajustar en `src/pages/index.astro` las secciones activas según lo que necesite el evento.
6. Ejecutar `npm run check` y `npm run build` antes de hacer `git push` a `main` (`.github/workflows/deploy.yml` despliega automáticamente a GitHub Pages).
