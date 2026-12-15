# Feature: marfil palette, post-event closure, 08:00 entry time
Scope: restyle the whole invitation to the navy / royal blue / gold / ivory palette from the reference image, make the invitation stop working after Dec 25 2026, and move the entry time to 08:00 (morning). Nothing else changes.

## Specs

**S1 — Whole-project palette change.**
The site palette is exactly these five colors (from the reference image):

- Azul marino `#071638` — "Color principal de las flores y el birrete." Primary ink: headings, body text, deep surfaces.
- Azul rey `#17458A` — "Detalles y flores azules." Secondary accent: links, buttons, secondary borders/surfaces.
- Dorado `#C69A43` — "Letras, adornos y bordes." Ornaments, hairlines, borders, display accent.
- Blanco marfil `#F4F0DF` — "Fondo de la invitación." Page background and light surfaces.
- Blanco `#FFFFFF` — "Flores y detalles decorativos." Highlights, elevated cards, decorative detail.

- S1.1 Every rendered surface uses only these five colors; derivatives are allowed only as alpha/opacity steps of these same hexes. No new hues.
- S1.2 No old palette value survives where the site renders: `#070709`, `#0e0e12`, `#161410`, `#d4af37`, `#ebd073`, `#f8f5ec`, `#ada69b`, `#090b10`, `#B8912F`, `#E8CE7A` and their `rgba()` equivalents.
- S1.3 The page background is `#F4F0DF` (marfil); the near-black background is gone, and the site reads as a light invitation.
- S1.4 Contrast: normal text keeps WCAG AA (>= 4.5:1) against its background. `#C69A43` is never the color of small body text on `#F4F0DF`; body text uses `#071638` / `#17458A`. Gold stays for ornaments, borders, and large display type.
- S1.5 `meta.themeColor` and `public/favicon.svg` use the new palette.
- S1.6 The generated OG cover `public/images/og-cover.jpg` uses the new palette; regenerating it must not overwrite `public/images/logo-colegio.png` (restore that file from git after running the generator).
- S1.7 Section order, copy, typography, animations and interactions stay as they are; only color/contrast treatments change.
- S1.8 No old-palette literal remains anywhere in the repository (`src/data/invitation.ts` JSDoc example and the non-rendered `dressCode.suggested` swatches included: `#090B10` → `#071638`, `#D4AF37` → `#C69A43`, `#F7F4EB` → `#F4F0DF`), and the generated OG cover `public/images/og-cover.jpg` shows the event's real date and entry time (`25 · 12 · 2026`, `08:00 HRS`).
- S1.9 The hero subtitle «Mi Graduación» renders in azul rey `#17458A` on the marfil background (8.15:1, WCAG AA) instead of the gold display gradient on marfil (2.27:1). The gold display gradient stays only where gold sits on azul marino (the welcome seal initials, 6.86:1).

**S2 — The invitation stops working after the 25th.**
Verbatim: "aparte la invitación lógicamente ya no funcione posterior al 25"

- S2.1 Cut-off instant: `2026-12-25T23:59:59-04:00` (end of Friday Dec 25 2026, Bolivia time). Before and during Dec 25 the site behaves exactly as today.
- S2.2 After the cut-off no invitation content is reachable: no welcome overlay, no hero, dedication, countdown, event details, timeline, gallery, music button, or RSVP/WhatsApp link. Instead one closed state shows, in the site's voice, a short Spanish message stating the invitation is over (for example «Esta invitación ha finalizado»), in the palette.
- S2.3 Static-host compatible: the check runs in the browser from the built HTML. No server, no build-time freeze.
- S2.4 No flash of protected content: until the check resolves the invitation stays hidden (inline head script + a class on `<html>`), and the closed state is what shows.
- S2.5 Timezone-safe: absolute instants are compared against the fixed `-04:00` offset, never local wall-clock.

**S3 — Entry time 08:00 (morning).**
Verbatim: "hay que colocar que la fecha, la hora de ingreso sería a las 8" · "es en la mañana a las 8;00 am"

- S3.1 `event.dateISO` = `'2026-12-25T08:00:00-04:00'`; `event.timeLabel` = `'08:00 hrs'`.
- S3.2 `event.blocks[0].time` = `'08:00 hrs'`; its venue note stays coherent ("llegar unos minutos antes").
- S3.3 `meta.description` says 08:00 hrs, not 09:00 hrs.
- S3.4 The countdown targets 08:00.
- S3.5 The itinerary keeps its title «Itinerario de la mañana» and only its entry steps move so the entry is at 08:00: Llegada `07:40`, Acto Académico `08:00`. The remaining steps keep their current times (10:00, 11:00, 11:45).
- S3.6 `MEMORY.md` records the new palette, the 08:00 entry time and the post-event closure.

## Tasks

- T1 — S1 — route: gentle-ai-worker (writer) — commit: `9bb3e88 feat: apply navy, royal blue, gold and ivory palette` (S1.8 deferred to T3)
- T2 — S2 — route: gentle-ai-worker (writer) — commit: `a1f0b28 feat: close the invitation after the event date`
- T3 — S3 (+ S1.8) — route: gentle-ai-worker (writer) — commit: `0d66b66 chore: set entry time to 08:00 and align leftover palette literals`
- T4 — S1.9 — route: gentle-ai-worker (writer) — commit: `fix: render hero subtitle in royal blue for legibility`

Evidence:
- T1: `ASTRO_TELEMETRY_DISABLED=1 npm run check` → 0 errors / 0 warnings / 0 hints (24 files); `npm run build` → 1 page built; old-palette grep over `dist/` → 0; new palette present (`#071638`, `#17458a`, `#c69a43`, `#f4f0df`, `#ffffff`); `git diff src/data/invitation.ts` → only `themeColor`; contrast on `#F4F0DF`: `#071638` 15.56:1, `#17458A` 8.16:1; gold `#C69A43` kept for ornaments/display only (2.27:1 on marfil).
- T2: `ASTRO_TELEMETRY_DISABLED=1 npm run check` → 0 errors (25 files); `npm run build` → 1 page; `dist/index.html` carries `closesAtMs = 1798257599000` and `Date.now() > closesAtMs`; built CSS has `html.invitation-closed .closed-state{display:flex}`; boundary booleans: 2026-12-25T12:00:00-04:00 false, 23:59:59-04:00 false, 2026-12-26T00:00:00-04:00 true, 2026-12-25T23:59:59-05:00 true.

## Log

- L1 (user): "[Image #2] [Image #1] colores. Eso me dice que hay que cambiar los colores, pero en base a las siguientes imágenes que te pasé, con esos colores sería cambiarlo todo el proyecto. Eh, verlo también y demás, así que quiero que se cambie todo eso a esos colores, además que en principio eso, que aparte la invitación lógicamente ya no funcione posterior al 25, las básicas. Además que hay que colocar que la fecha, la hora de ingreso sería a las 8. Y no mucho más, solo esos cambios."
- L2 (user, palette reference image caption): "La invitación tiene una paleta de colores azul marino, azul rey, dorado y blanco marfil. Es una combinación elegante, delicada y sofisticada." — Azul marino #071638 "Color principal de las flores y el birrete." · Azul rey #17458A "Detalles y flores azules." · Dorado #C69A43 "Letras, adornos y bordes." · Blanco marfil #F4F0DF "Fondo de la invitación." · Blanco #FFFFFF "Flores y detalles decorativos."
- L3 (user, answering the entry-time question): "es en la mañana a las 8;00 am"
- L4 (user, reviewing the gold hero subtitle on marfil): selected option "Pasarlo a azul rey" — "«Mi Graduación» en #17458A sobre marfil: 8.15:1, se lee nítido y mantiene la jerarquía; el dorado queda en bordes y adornos."
