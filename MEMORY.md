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

## Pendientes / Estado Actual
- [x] Nombre del colegio (**Colegio Nacional Manuel María Caballero**), escudo (`public/images/logo-colegio.png`) y paleta negro/dorado aplicados.
- [x] Promoción **CELANS 2026**, Vallegrande, Santa Cruz, Bolivia.
- [x] Fecha y ubicación configuradas: **Viernes 25 de Diciembre de 2026, 09:00 hrs** en **Coliseo Yamil Anas de Vallegrande**.
- [x] Usuario de GitHub configurado en `astro.config.mjs`: **`jhd777`**.
- [x] Eliminados Dress Code y RSVP; agregado bloque de **Google Calendar / archivo `.ics` / Compartir** y botón **Ver ubicación GPS**.
- [x] Archivo `public/audio/music.mp3` convertido desde `music.opus` y activo.
- [x] Itinerario ajustado a la mañana (**08:40 – 11:45**, acto principal a las **09:00 hrs**).
- [x] Sello e iniciales temporales actualizadas a **`2026`** (en lugar de `MMC`), más animación de destellos dorados al abrir la invitación.
- [ ] Datos personales del bachiller (nombre completo, iniciales y foto `public/images/bachiller.jpg`) pendientes por privacidad hasta el despliegue final.
- [ ] Fotos reales de «Mis recuerdos» (`public/images/galeria-1..4.jpg`).
- [ ] Borrar `public/audio/music.opus` y reemplazar `public/audio/music.mp3` por pista libre de derechos antes de publicar en GitHub Pages.
