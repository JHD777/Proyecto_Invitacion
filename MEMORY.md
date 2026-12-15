# MEMORY.md — Contexto y Decisiones del Proyecto

Registro vivo de las decisiones de diseño, preferencias del propietario y estado actual de esta invitación.

---

## Decisiones de Producto y Alcance
- **Tipo de evento:** Invitación personal de graduación de **un solo bachiller** (no grupal de promoción).
- **Despliegue objetivo:** Sitio 100% estático en **GitHub Pages** (`output: 'static'` con GitHub Actions).
- **Secciones descartadas para esta edición:**
  - **Código de vestimenta (Dress Code):** No se incluirá en esta invitación.
  - **Confirmación de asistencia (RSVP):** No se incluirá por ahora.
- **Secciones activas / de interés:**
  - Pantalla de bienvenida con destellos (`GoldDust.astro`), sello con iniciales, logo del colegio y música ambiental (`public/audio/music.mp3`).
  - Hero con retrato del bachiller y nombre protagonista.
  - Dedicatoria personal.
  - Cuenta regresiva en tiempo real.
  - Detalles de evento con enfoque en **ubicación / GPS** (y potencial código QR de ubicación o botón de guardar en calendario).
  - Itinerario (se mantiene de momento; pendiente de ajustar horarios/pasos finales).
  - Galería «Mis recuerdos».
  - Footer personal.

---

## Decisiones Visuales y de Audio
- **Estética:** Editorial de lujo / gala nocturna con destellos sutiles, adaptable a los **colores institucionales del colegio** manteniendo elegancia y legibilidad.
- **Música:** Se cargará primero un archivo local en `public/audio/music.mp3` para pruebas y luego se reemplazará por una pista libre de derechos de autor antes del despliegue final.

---

## Decisiones de Paleta, Horario de Ingreso y Cierre
- **Paleta de la invitación (aplicada en todo el proyecto):** azul marino `#071638` (tinta principal: títulos, texto y superficies profundas), azul rey `#17458A` (acento secundario: enlaces, botones, bordes y superficies), dorado `#C69A43` (adornos, filetes, bordes y acento de display), blanco marfil `#F4F0DF` (fondo de la página y superficies claras) y blanco `#FFFFFF` (destacados, tarjetas elevadas y detalle decorativo). Solo se admiten pasos de alfa de estos mismos tonos; el dorado no se usa como texto de cuerpo sobre marfil.
- **Hora de ingreso: 08:00 hrs (mañana).** `event.dateISO` = `2026-12-25T08:00:00-04:00`, `event.timeLabel` = `08:00 hrs`, el bloque del acto académico y la cuenta regresiva apuntan a las 08:00. El itinerario conserva su título «Itinerario de la mañana» y sus pasos quedan: **Llegada 07:40**, **Acto Académico 08:00**, y el resto sin cambios (10:00, 11:00, 11:45).
- **Cierre posterior al evento:** la invitación deja de funcionar en `2026-12-25T23:59:59-04:00` (`event.closesAtISO`, hora de Bolivia UTC-4). Antes y durante el 25 el sitio funciona igual; después solo se muestra el estado cerrado en la paleta, sin contenido de la invitación.

---

## Pendientes / Estado Actual
- [x] Nombre del colegio (**Colegio Nacional Manuel María Caballero**), escudo (`public/images/logo-colegio.png`) y paleta azul marino / azul rey / dorado / blanco marfil aplicados.
- [x] Promoción **CELANS 2026**, Vallegrande, Santa Cruz, Bolivia.
- [x] Fecha y ubicación configuradas: **Viernes 25 de Diciembre de 2026, 08:00 hrs** en **Coliseo Yamil Anas de Vallegrande**.
- [x] Usuario de GitHub configurado en `astro.config.mjs`: **`jhd777`**.
- [x] Eliminados Dress Code y RSVP; agregado bloque de **Google Calendar / archivo `.ics` / Compartir** y botón **Ver ubicación GPS**.
- [x] Archivo `public/audio/music.mp3` convertido desde `music.opus` y activo.
- [x] Itinerario ajustado a la mañana (**07:40 – 11:45**, llegada 07:40 y acto principal a las **08:00 hrs**).
- [x] Sello e iniciales temporales actualizadas a **`2026`** (en lugar de `MMC`), más animación de destellos dorados al abrir la invitación.
- [ ] Datos personales del bachiller (nombre completo, iniciales y foto `public/images/bachiller.jpg`) pendientes por privacidad hasta el despliegue final.
- [ ] Fotos reales de «Mis recuerdos» (`public/images/galeria-1..4.jpg`).
- [ ] Borrar `public/audio/music.opus` y reemplazar `public/audio/music.mp3` por pista libre de derechos antes de publicar en GitHub Pages.
