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

## Pendientes (Esperando Datos del Usuario)
- [ ] Nombre del colegio, logo oficial (`public/images/logo-colegio.png`) y colores institucionales.
- [ ] Nombre completo del bachiller, iniciales, año, foto principal (`public/images/bachiller.jpg`) y dedicatoria.
- [ ] Fecha, hora, dirección y enlace/coordenadas GPS exactas del Acto Académico y/o Recepción.
- [ ] Fotos para «Mis recuerdos» (`public/images/galeria-1..4.jpg`).
- [ ] Archivo `public/audio/music.mp3`.
- [ ] Ajustar `src/pages/index.astro` / `EventDetails.astro` para quitar Dress Code y RSVP e incorporar extras de ubicación/GPS.
- [ ] Configurar usuario real en `astro.config.mjs` (`GITHUB_USER`).
