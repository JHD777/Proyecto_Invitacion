/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Generador de imágenes base (placeholders elegantes)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Crea:
 *    public/images/og-cover.jpg      → vista previa 1200×630 para WhatsApp/redes
 *    public/images/logo-colegio.png  → emblema provisional de la institución
 *
 *  Uso:  npm run placeholders
 *  Requiere `sharp` (ya incluido en devDependencies).
 *
 *  Los archivos se pueden reemplazar en cualquier momento por los reales
 *  conservando el mismo nombre.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const OUT_DIR = path.resolve('public/images');

const GOLD = '#C69A43';
const ROYAL = '#17458A';
const NAVY = '#071638';
const MARFIL = '#F4F0DF';
const WHITE = '#FFFFFF';

const serif = "Georgia, 'Times New Roman', serif";
const sans = "'Segoe UI', Arial, sans-serif";

const corners = (inset, size, opacity) => {
  const x2 = 1200 - inset;
  const y2 = 630 - inset;
  const s = size;
  const attrs = `fill="none" stroke="${GOLD}" stroke-opacity="${opacity}" stroke-width="1"`;
  return `
    <path d="M${inset} ${inset + s} V${inset} H${inset + s}" ${attrs} />
    <path d="M${x2 - s} ${inset} H${x2} V${inset + s}" ${attrs} />
    <path d="M${inset} ${y2 - s} V${y2} H${inset + s}" ${attrs} />
    <path d="M${x2 - s} ${y2} H${x2} V${y2 - s}" ${attrs} />
  `;
};

/* ── 1 · Portada OpenGraph / WhatsApp ─────────────────────────────────────── */
const cover = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" stop-color="${MARFIL}" />
      <stop offset="0.55" stop-color="${WHITE}" />
      <stop offset="1" stop-color="${MARFIL}" />
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#C69A43" stop-opacity="0.26" />
      <stop offset="0.55" stop-color="#C69A43" stop-opacity="0.08" />
      <stop offset="1" stop-color="#C69A43" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#C69A43" />
      <stop offset="0.35" stop-color="#C69A43" stop-opacity="0.72" />
      <stop offset="0.55" stop-color="#C69A43" />
      <stop offset="0.75" stop-color="#C69A43" stop-opacity="0.72" />
      <stop offset="1" stop-color="#C69A43" />
    </linearGradient>
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)" />
  <ellipse cx="600" cy="-40" rx="720" ry="420" fill="url(#glow)" />
  <ellipse cx="600" cy="660" rx="640" ry="300" fill="url(#glow)" opacity="0.5" />

  <rect x="38" y="38" width="1124" height="554" fill="none" stroke="${GOLD}" stroke-opacity="0.26" />
  <rect x="50" y="50" width="1100" height="530" fill="none" stroke="${GOLD}" stroke-opacity="0.1" />
  ${corners(62, 44, 0.55)}

  <text x="600" y="132" text-anchor="middle" font-family="${sans}"
        font-size="17" letter-spacing="9" fill="${ROYAL}" fill-opacity="0.85">
    COLEGIO EJEMPLO
  </text>
  <line x1="500" y1="156" x2="700" y2="156" stroke="${GOLD}" stroke-opacity="0.35" />

  <text x="600" y="258" text-anchor="middle" font-family="${serif}"
        font-size="62" letter-spacing="2" fill="url(#gold)">
    NOMBRE Y APELLIDO
  </text>
  <text x="600" y="322" text-anchor="middle" font-family="${serif}"
        font-size="62" letter-spacing="2" fill="url(#gold)">
    DEL ESTUDIANTE
  </text>
  <text x="600" y="366" text-anchor="middle" font-family="${serif}"
        font-size="30" font-style="italic" fill="${NAVY}" fill-opacity="0.9">
    Mi Graduación · Bachiller 2026
  </text>

  <g transform="translate(600 408)" fill="none" stroke="${GOLD}" stroke-opacity="0.6">
    <line x1="-120" y1="0" x2="-16" y2="0" />
    <line x1="16" y1="0" x2="120" y2="0" />
    <path d="M0 -8 L8 0 L0 8 L-8 0 Z" fill="${GOLD}" stroke="none" />
  </g>

  <text x="600" y="474" text-anchor="middle" font-family="${sans}"
        font-size="18" letter-spacing="7" fill="${ROYAL}">
    19 · 12 · 2026   ·   19:00 HRS
  </text>
  <text x="600" y="512" text-anchor="middle" font-family="${serif}"
        font-size="22" font-style="italic" fill="${NAVY}">
    Auditorio del Colegio Ejemplo
  </text>

  <text x="600" y="574" text-anchor="middle" font-family="${sans}"
        font-size="11" letter-spacing="6" fill="${NAVY}" fill-opacity="0.55">
    INVITACIÓN PERSONAL
  </text>

  <rect width="1200" height="630" filter="url(#noise)" opacity="0.05" />
</svg>
`;

/* ── 2 · Logo / emblema provisional ───────────────────────────────────────── */
const logo = `
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 640 640">
  <defs>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C69A43" />
      <stop offset="0.45" stop-color="#FFFFFF" stop-opacity="0.85" />
      <stop offset="0.7" stop-color="#C69A43" />
      <stop offset="1" stop-color="#C69A43" stop-opacity="0.8" />
    </linearGradient>
  </defs>

  <g fill="none" stroke="url(#gold)">
    <circle cx="320" cy="320" r="286" stroke-width="4" stroke-opacity="0.7" />
    <circle cx="320" cy="320" r="270" stroke-width="1.2" stroke-opacity="0.45" />
  </g>

  <g fill="url(#gold)">
    <path d="M320 138 l10 10 -10 10 -10 -10 Z" />
    <path d="M320 482 l10 10 -10 10 -10 -10 Z" />
  </g>

  <text x="320" y="374" text-anchor="middle" font-family="${serif}"
        font-size="150" letter-spacing="14" fill="url(#gold)">
    CE
  </text>
</svg>
`;

/* ── Ejecución ────────────────────────────────────────────────────────────── */
await mkdir(OUT_DIR, { recursive: true });

await sharp(Buffer.from(cover))
  .jpeg({ quality: 90, chromaSubsampling: '4:4:4', mozjpeg: true })
  .toFile(path.join(OUT_DIR, 'og-cover.jpg'));

await sharp(Buffer.from(logo))
  .png({ compressionLevel: 9 })
  .toFile(path.join(OUT_DIR, 'logo-colegio.png'));

console.log('✓ public/images/og-cover.jpg');
console.log('✓ public/images/logo-colegio.png');
console.log('\nReemplaza estos archivos por los oficiales cuando los tengas.');
