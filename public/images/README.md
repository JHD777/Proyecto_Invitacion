# Imágenes de la invitación

Aquí van las fotos reales del bachiller. Conserva **exactamente** estos nombres
(o actualiza las rutas en `src/data/invitation.ts`):

| Archivo | Uso | Tamaño recomendado |
| --- | --- | --- |
| `logo-colegio.png` | Escudo del colegio (sobre de bienvenida, header y footer). PNG con fondo transparente. | 512 × 512 px |
| `bachiller.jpg` | Retrato principal del bachiller (hero). Vertical. | 1000 × 1400 px |
| `galeria-1.jpg` | Recuerdo · formato vertical (3:4). | 900 × 1200 px |
| `galeria-2.jpg` | Recuerdo · formato cuadrado (1:1). | 1000 × 1000 px |
| `galeria-3.jpg` | Recuerdo · formato horizontal (4:3). | 1200 × 900 px |
| `galeria-4.jpg` | Recuerdo · formato vertical alto (2:3). | 900 × 1350 px |
| `og-cover.jpg` | Vista previa al compartir el enlace por WhatsApp / redes. **JPG 1200 × 630 px.** | 1200 × 630 px |

## Notas

- Si un archivo no existe o falla, el sitio muestra un marco elegante con el
  monograma (nunca un icono roto).
- Optimiza las fotos (por ejemplo con [Squoosh](https://squoosh.app)) antes de
  subirlas: idealmente menos de 300 KB por imagen.
- `og-cover.jpg` y `logo-colegio.png` pueden regenerarse con
  `npm run placeholders`. Para la portada definitiva, usa una foto del bachiller
  con el nombre y la fecha (1200×630).
- WhatsApp guarda la vista previa en caché: si cambias la portada, comparte el
  enlace con `?v=2` al final para forzar la actualización.
