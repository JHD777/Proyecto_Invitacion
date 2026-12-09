# Invitación de Graduación · Bachiller 2026

Invitación virtual **personal** para la graduación de un solo bachiller
(dirigida a familiares y amigos). Estática, editorial y mobile-first: sobre de
bienvenida con sus iniciales, retrato enmarcado, dedicatoria a la familia,
cuenta regresiva en vivo, acto académico y recepción con mapas, itinerario,
galería y confirmación por WhatsApp.

Construida con **Astro 7**, **Tailwind CSS 4** y **TypeScript estricto**. Sin
frameworks de UI ni hidratación: HTML + CSS + un poco de JavaScript nativo.

---

## Stack

| Herramienta | Uso |
| --- | --- |
| [Astro](https://docs.astro.build) (`output: 'static'`) | Generación del sitio |
| [Tailwind CSS 4](https://tailwindcss.com) vía `@tailwindcss/vite` | Estilos |
| TypeScript (`astro/tsconfigs/strict`) | Tipado de los datos |
| [`@lucide/astro`](https://lucide.dev) | Iconos SVG (tree-shaking) |
| Google Fonts | `Cormorant Garamond` + `Plus Jakarta Sans` |
| `withastro/action@v3` | Despliegue automático en GitHub Pages |

Todo el JS son scripts `<script>` de Astro (~4 KB) para la cuenta regresiva, los
revelados al scroll, el RSVP, la música y el fallback de imágenes.

---

## Requisitos

- Node.js 20+ (recomendado 22 LTS)
- npm 10+

## Comandos

```bash
npm install        # instalar dependencias
npm run dev        # servidor local → http://localhost:4321/Proyecto_Invitacion/
npm run build      # build estático en dist/
npm run preview    # previsualizar el build
npm run check      # chequeo de tipos de Astro + TS (0 errores)
npm run placeholders # regenerar og-cover.jpg y logo-colegio.png
```

> **Ojo con el `base`:** el proyecto está configurado para publicarse en
> `https://TU_USUARIO.github.io/Proyecto_Invitacion/`, por eso en local la URL
> incluye `/Proyecto_Invitacion/`. Es intencional: así lo que ves en local es
> exactamente lo que verás en GitHub Pages.

---

## Estructura

```
.
├── .github/workflows/deploy.yml   # CI/CD a GitHub Pages
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── audio/README.md            # aquí va music.mp3
│   └── images/                    # fotos reales + og-cover.jpg
├── scripts/generate-placeholders.mjs
├── src/
│   ├── components/
│   │   ├── WelcomeOverlay.astro   # 1 · sobre con iniciales + música
│   │   ├── Hero.astro             # 2 · nombre, retrato, frase personal
│   │   ├── Dedication.astro       # 3 · dedicatoria a padres y amigos
│   │   ├── Countdown.astro        # 4 · cuenta regresiva
│   │   ├── EventDetails.astro     # 5 · acto académico, recepción, dress code
│   │   ├── Timeline.astro         # 6 · itinerario
│   │   │   └── TimelineItem.astro
│   │   ├── Gallery.astro          # 7 · galería + enlaces externos
│   │   ├── RsvpSection.astro      # 8 · formulario → WhatsApp
│   │   ├── Footer.astro           # 9 · firma personal, año y escudo
│   │   ├── DetailCard.astro       # tarjeta reutilizable
│   │   ├── ImageFrame.astro       # imagen con fallback estilizado
│   │   ├── SectionHeading.astro   # encabezado de sección
│   │   ├── Ornament.astro         # divisor ornamental
│   │   ├── GoldDust.astro         # partículas doradas CSS
│   │   └── ExternalLinkIcon.astro
│   ├── data/invitation.ts         # ← TODA la información editable
│   ├── layouts/Layout.astro       # SEO, OpenGraph, fuentes, scripts
│   ├── lib/asset.ts               # helper de rutas con `base`
│   ├── pages/index.astro          # composición de secciones
│   └── styles/global.css          # tokens, componentes y animaciones
├── astro.config.mjs               # site + base de GitHub Pages
└── tsconfig.json
```

---

## 1 · Editar los datos del bachiller y del evento

Todo el contenido vive en **`src/data/invitation.ts`**.

```ts
bachiller: {
  fullName: 'Nombre y Apellido del Estudiante', // ← protagonista del hero
  initials: 'J.P.',                             // ← sello de bienvenida
  year: 2026,
  photo: { src: '/images/bachiller.jpg', alt: 'Retrato del bachiller' },
  invitation: 'Hay pasos que se dan en compañía…',
  signature: 'Con cariño, J.P.',
},

event: {
  kicker: 'Graduación Bachiller 2026',
  title: 'Mi Graduación',
  dateISO: '2026-12-19T19:00:00-04:00', // ← alimenta la cuenta regresiva
  dateLabel: 'Sábado 19 de Diciembre de 2026',
  timeLabel: '19:00 hrs',
  blocks: [
    {
      label: 'Acto Académico',
      title: 'Ceremonia de Graduación',
      time: '19:00 hrs',
      icon: 'ceremony',
      venue: {
        name: 'Auditorio del Colegio Ejemplo',
        address: 'Av. Principal #123',
        city: 'Zona Central',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=…',
        note: 'Ingreso por la puerta principal.',
      },
    },
    { /* Recepción: misma estructura, icon: 'reception' */ },
  ],
},
```

Recomendaciones:

- `dateISO` debe ser ISO 8601 **con zona horaria** (`-04:00` en Bolivia). Si no,
  la cuenta regresiva se calcula en la zona del visitante.
- `event.blocks` admite uno o dos eventos. Cada tarjeta muestra su propio
  botón «Cómo llegar» con `mapsUrl`.
- `rsvp.whatsapp` va **sin `+`, sin espacios ni guiones**: `59170000000`.
  `rsvp.whatsappDisplay` es solo el texto visible: `+591 700 00000`.
- La dedicatoria (`dedication.paragraphs`), el dress code, el itinerario y la
  galería también se editan en este archivo.

---

## 2 · Cambiar las imágenes

Coloca tus archivos en `public/images/` con estos nombres:

| Archivo | Dónde aparece | Formato ideal |
| --- | --- | --- |
| `logo-colegio.png` | Escudo en el sobre, header y footer | PNG transparente 512×512 |
| `bachiller.jpg` | Retrato principal del hero | 1000×1400 (3:4) |
| `galeria-1.jpg` … `galeria-4.jpg` | Galería de recuerdos | 900×1200 / 1000×1000 / 1200×900 / 900×1350 |
| `og-cover.jpg` | Vista previa en WhatsApp | **1200×630** |

- **Fallback automático:** si una imagen falta o falla, el sitio muestra un
  marco editorial con el monograma del bachiller (o del colegio). Nunca se ve
  un icono roto.
- Puedes cambiar las rutas, los textos alternativos (`alt`) y las proporciones
  en `gallery.items` / `bachiller.photo` dentro de `invitation.ts`.
- Comprime las fotos antes de subirlas (menos de 300 KB por imagen).
- `og-cover.jpg` y `logo-colegio.png` se pueden regenerar con
  `npm run placeholders`. Para una portada con la foto real, reemplaza
  `og-cover.jpg` por tu propio diseño de 1200×630.
- WhatsApp cachea las vistas previas: comparte el enlace con `?v=2` para forzar
  la actualización de la tarjeta.

Detalle técnico: los `src` se escriben como `/images/archivo.jpg` (sin el
`base`) y `src/lib/asset.ts` añade `/Proyecto_Invitacion` automáticamente. **No
los cambies a rutas relativas.**

### Música ambiental

1. Copia tu canción en `public/audio/music.mp3`.
2. El botón flotante aparece solo si el archivo existe. Astro comprueba el
   archivo **en tiempo de build**, así que vuelve a compilar/desplegar después de
   añadirlo (y no se genera ninguna petición 404 mientras no exista).
3. Para desactivarla: `music.enabled = false` en `invitation.ts`.
4. No se puede reproducir automáticamente por políticas del navegador: se inicia
   **al pulsar «Abrir Invitación»** (interacción del usuario). Si el navegador
   bloquea el autoplay, el botón queda oculto sin errores.

---

## 3 · Confirmaciones (RSVP por WhatsApp)

El formulario es estático: pide **nombre del invitado**, **acompañantes** y un
**mensaje de felicitación**, compone el texto y abre
`https://wa.me/<número>?text=…` en una pestaña nueva. El invitado solo pulsa
**Enviar** dentro de WhatsApp.

Para personalizar el mensaje, edita `rsvp.messageTemplate`. Tokens disponibles:
`{bachiller}`, `{nombre}`, `{acompanantes}`, `{mensaje}`. `\n` crea saltos de
línea y `*texto*` pone negritas en WhatsApp. `rsvp.maxCompanions` controla las
opciones del selector.

---

## 4 · Publicar en GitHub Pages

### Paso 1 · Configurar el repositorio en Astro

En `astro.config.mjs`:

```js
const GITHUB_USER = 'TU_USUARIO';       // ← tu usuario de GitHub
const REPO_NAME = 'Proyecto_Invitacion'; // ← nombre exacto del repositorio
```

- Repo `TU_USUARIO/Proyecto_Invitacion` → ya está listo: `site` =
  `https://TU_USUARIO.github.io` y `base` = `/Proyecto_Invitacion`.
- Repo raíz `TU_USUARIO.github.io` → `base` debe ser `'/'`.
- Dominio propio → `site: 'https://tudominio.com'`, `base: '/'`.

### Paso 2 · Subir el proyecto

```bash
git init                     # si aún no es un repo
git add .
git commit -m "Invitación de graduación"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/Proyecto_Invitacion.git
git push -u origin main
```

### Paso 3 · Activar GitHub Pages

1. En GitHub abre el repositorio → **Settings** → **Pages**.
2. En **Build and deployment → Source**, elige **GitHub Actions**
   (no "Deploy from a branch").
3. Ve a la pestaña **Actions** y verifica que `Deploy to GitHub Pages` termine en
   verde. El workflow se dispara en cada push a `main`.
4. La invitación quedará en
   `https://TU_USUARIO.github.io/Proyecto_Invitacion/`.

> La primera vez GitHub puede pedirte aprobar el entorno `github-pages` en
> **Settings → Environments**. El workflow ya declara los permisos necesarios
> (`pages: write`, `id-token: write`).

### Alternativa sin Actions

También puedes ejecutar `npm run build` y publicar la carpeta `dist/` en una
rama `gh-pages` (por ejemplo con `gh-pages -d dist`).

---

## 5 · Añadir nuevas secciones

1. Crea el componente, por ejemplo `src/components/GiftEnvelope.astro`.
2. Añade sus datos tipados en `src/data/invitation.ts` (interfaz
   `InvitationData`) y rellénalos.
3. Impórtalo y colócalo en `src/pages/index.astro`:

```astro
---
import GiftEnvelope from '../components/GiftEnvelope.astro';
---
…
<main id="contenido" tabindex="-1" class="relative outline-none">
  <Hero />
  <Dedication />
  <Countdown />
  <EventDetails />
  <Timeline />
  <Gallery />
  <GiftEnvelope />   <!-- ← nueva sección -->
  <RsvpSection />
</main>
```

Ideas: sobre de regalos / datos bancarios, playlist de Spotify embebida, video
de recuerdos, QR con la ubicación de cada evento. Reutiliza los estilos
`.card-glass`, `.btn-gold`, `SectionHeading` y `Ornament`.

---

## 6 · Personalización visual

- **Colores y tipografías:** tokens `@theme` al inicio de
  `src/styles/global.css` (`--color-gold`, `--color-midnight`, `--font-display`…).
- **Botones, tarjetas, inputs, revelados:** clases `.btn-gold`, `.btn-outline`,
  `.card-glass`, `.field`, `[data-reveal]` en el mismo archivo.
- **Animaciones:** partículas doradas (`GoldDust.astro`), `gold-sheen`,
  `dust-float`; todas respetan `prefers-reduced-motion`.
- **Accesibilidad:** skip-link, foco visible, `aria` en formularios y diálogo,
  contraste alto, contenido visible sin JavaScript.
- **SEO:** `Layout.astro` incluye OpenGraph, Twitter Card, canonical y JSON-LD
  (`schema.org/Event`) con el nombre del bachiller.

---

## Checklist antes de publicar

- [ ] `npm run check` sin errores.
- [ ] `npm run build` sin errores.
- [ ] `GITHUB_USER` y `REPO_NAME` correctos en `astro.config.mjs`.
- [ ] Nombre, iniciales y firma del bachiller actualizados.
- [ ] Fotos en `public/images/` (`bachiller.jpg`, galería) y `og-cover.jpg`
      personalizado (1200×630).
- [ ] `rsvp.whatsapp` con código de país, sin `+` ni espacios.
- [ ] `dateISO` con la zona horaria correcta.
- [ ] Dedicatoria, dress code y enlaces de mapas revisados.
- [ ] Probado en móvil (360 px) y escritorio.

Hecho con cariño para una noche inolvidable. 🎓
