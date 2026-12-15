# Feature: floral frame and larger typography
Scope: add the floral frame from the reference invitation (navy and royal-blue blooms, white daisies, gold leaves) around the page and on the welcome overlay, animated and responsive, and enlarge every text on the site for mobile legibility. No palette change, no copy change, no behavior change to the closure gate or the event data.

## Specs

**S1 — Floral frame like the reference image.**
Verbatim: "se ve mucho color naranja, amarillo, naranja, que sé qué color será, no sé, hueso, no sé cómo se diga. Así que, en base a la imagen que te envié, si te das cuenta tiene flores y demás, entonces eso implementémoslo también. Ejemplo, está bien el fondo, pero para que no sea tan cansador a la vista, impleméntalo esas flores también"

- S1.1 A decorative floral frame built only from the five palette colors renders around the invitation: deep navy `#071638` and royal blue `#17458A` peony/rose-like blooms, white `#FFFFFF` daisies with navy centers, gold `#C69A43` leaves and stems, over the marfil `#F4F0DF` background. No new hue, no external image, no new dependency.
- S1.2 Placement follows the reference: the four corners carry the dense bouquets, the side margins carry sprigs and scattered petals, and the centre column stays free for text. The frame never sits between the reader and the copy: text remains on an opaque or genuinely readable surface at every width.
- S1.3 The frame is decorative only: `aria-hidden="true"`, `pointer-events: none`, nothing focusable, no layout shift (section positions and scroll height unchanged versus today).

**S2 — The flowers move, and they appear when the invitation opens.**
Verbatim: "que tenga animación lógicamente y demás, que sea muy bonito y al momento de abrir la invitación también esas flores aparezcan"

- S2.1 The frame animates softly and continuously (sway/bloom), and the flowers bloom in with a staggered entrance when the invitation opens through the existing `invitation:opened` event.
- S2.2 The welcome overlay shows the flowers behind the envelope, animating there too.
- S2.3 `prefers-reduced-motion: reduce` turns the animation off (static frame still visible).
- S2.4 Under `html.invitation-closed` the floral frame is hidden with the rest of the invitation; the closed panel stays as it is (no animated flowers there).
- S2.5 Animation is CSS transform/opacity only or a single small rAF loop; it must not block interaction, must not run when closed, and adds no network request.

**S3 — Responsive.** Verbatim: "todo tiene que verse muy bien en modo también responsivo"
- S3.1 Checked at 360, 390, 768, 1024 and 1440 px: no horizontal scroll, no text/decoration overlap, nothing clipped. On narrow screens the frame thins to corners plus small side sprigs so the text column keeps its width.

**S4 — Every text bigger.** Verbatim: "las letras. En general, todas las letras tienen que ser grandes para que incluso las personas que estén un poquito mal tal vez de la vista puedan leerlos fácilmente, porque hay que tomar en cuenta que la mayoría lo ve desde su celular, no lo ve desde la mayoría de computadora. Entonces, las letras tienen que crecer aún más en todo, en todo, todas las letras tienen que crecer más."
- S4.1 Every text size grows, mobile first: body copy and paragraphs ≥ `1.125rem` (18px) on a 390px viewport; buttons, fields and links ≥ `1rem` (16px); labels, eyebrows and small-caps micro-labels ≥ `0.82rem` (13px); section headings, the hero name and the countdown numbers grow proportionally. Nothing rendered on the page stays below `0.82rem` (13px).
- S4.2 Hierarchy, letter-spacing and line-height stay coherent (line-height ≥ 1.4 for paragraphs), AA contrast is preserved, and no text wraps awkwardly or clips at 360px with the new sizes.
- S4.3 No copy, section order or data changes; only type scale, line-height and the spacing needed to hold the bigger text.

## Tasks

- T7 — S1, S2 — route: gentle-ai-worker (writer) — commit: `feat: add animated floral frame in the invitation palette`
- T8 — S3, S4 — route: gentle-ai-worker (writer) — commit: `feat: enlarge typography for mobile legibility`
- T9 — verify in the browser at 360/390/768/1440 px + fresh native review

## Log

- L1 (user): "Dos cosas muy importantes para este proyecto lo que estoy viendo es que, uno, ejemplo, está bien, al momento de ver la invitación está bien, pero, por ejemplo, se ve mucho color naranja, amarillo, naranja, que sé qué color será, no sé, hueso, no sé cómo se diga. Así que, en base a la imagen que te envié, si te das cuenta tiene flores y demás, entonces eso implementémoslo también. Ejemplo, está bien el fondo, pero para que no sea tan cansador a la vista, impleméntalo esas flores también, que tenga animación lógicamente y demás, que sea muy bonito y al momento de abrir la invitación también esas flores aparezcan. Y todo tiene que verse muy bien en modo también responsivo. Otra cosa a tomar en cuenta muy importante, las letras. En general, todas las letras tienen que ser grandes para que incluso las personas que estén un poquito mal tal vez de la vista puedan leerlos fácilmente, porque hay que tomar en cuenta que la mayoría lo ve desde su celular, no lo ve desde la mayoría de computadora. Entonces, las letras tienen que crecer aún más en todo, en todo, todas las letras tienen que crecer más."
- L2 (reference image): corner bouquets of navy and royal-blue peonies with white daisies and gold leaves over a cream ground, a navy graduation cap, gold script title and a navy graduate figure.
