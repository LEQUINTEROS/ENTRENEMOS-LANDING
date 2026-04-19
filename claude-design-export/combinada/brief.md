# Versión 3 — Landing combinada (`/combinada`)

**Intent:** lo mejor de las dos anteriores. Mantiene el espíritu editorial, la tipografía y la paleta de la formal, pero recupera los elementos interactivos e irreverentes del experimento. Sin el ScrollNav lateral. Sin el mazo de tarot (reemplazado por una ruleta slot con reel real). Sin la sección "Lo que no vas a encontrar" (reemplazada por seis flip-cards de comparación). Se añaden dos capas de evidencia científica (citas reales con paper + año) y una sección interactiva sobre identidad (ser > hacer).

## Secciones (en orden)

1. **Nav** — mismo componente formal, sticky.

2. **HeroCombina** (`pt-2 md:pt-4 pb-10 md:pb-14`)
   - **Bloque tachado animado:** arriba del H1, línea tipeada con cursor coral parpadeante que cicla por tres promesas vacías (*«Transformá tu cuerpo en 30 días.»* → *«Convertite en tu mejor versión.»* → *«Cambiá tu vida en 8 semanas.»*), tachándolas con una línea coral que crece left-to-right. Al terminar queda el eyebrow "(ya te lo dijeron bastante)" en gris tenue.
   - H1 `text-d1 md:text-d2` (56 → 80 px): *Moverte cuenta. / **Aunque sean diez minutos.*** (marker coral).
   - Subtítulo `text-base md:text-lg`.
   - CTAs: "Dejar mi correo" (#entrar) · "Ver la evidencia" (#ciencia).
   - Mockup del teléfono a la derecha que **rota automáticamente** entre cuatro voces (Día 1 / Semana 2 / Mes 2 / Mes 6), con dot indicator clicable debajo. Respeta `prefers-reduced-motion`.
   - **Objetivo:** que todo el hero quepa en un viewport desktop de 900px de alto bajo la Nav.

3. **Pilares** — reutiliza la tarjeta formal (Decidimos por ti / Identidad emergente / Acumulación).

4. **EvidenciaCiencia** (`#ciencia`) — tres tarjetas con citas reales:
   - 01 coral: `Diez minutos cuentan` — Bull et al., BJSM 2020 (WHO eliminó el mínimo de 10 min).
   - 02 salvia: `66 días, no 21` — Lally et al., European Journal of Social Psychology 2010 (rango 18–254 días).
   - 03 arena: `Identidad antes que fuerza de voluntad` — Wood & Rünger, Annual Review of Psychology 2016 + BJ Fogg 2019.
   - Cada tarjeta muestra el mito tachado (coral line-through), explicación y cita.

5. **IdentidadShift** (`#identidad`) — *NUEVA*. Expande la carta 03 de EvidenciaCiencia. Dos columnas:
   - **Izquierda:** eyebrow, H2 (*La diferencia se nota en cómo te nombrás.*), párrafo, **toggle pill `HACER / SER`**, micro-cita research.
   - **Derecha:** 4 cartas acordeón numeradas `01`–`04`. Cada fila tiene una línea que morfea entre modo HACER (tachada, tinta-tenue) y modo SER (font-black con `mark-coral`). Clic en el `+` expande una nota micro-ensayo debajo (border-top, bg-papel, dot coral).
   - Cuatro pares:
     - `Hago 10 minutos de ejercicio.` → `Soy alguien que se mueve.` — *La acción se olvida. La identidad se repite sola.*
     - `Entreno porque toca.` → `Aparezco porque así soy.` — *Obligación vs. naturaleza. La segunda se sostiene sin disciplina.*
     - `Falté dos días pero retomo.` → `Vuelvo. Eso también es parte.` — *Volver también es identidad. No caída ni reinicio.*
     - `Cumplí la semana completa.` → `Soy constante, sin épica.` — *El logro se agota. El carácter no.*

6. **RuedaExcusas (slot reel)** (`#excusas`, `bg-crema`) — *REDISEÑADA*. Dos cards gemelas:
   - **Card izquierda (reel):** header con ✦ coral rotando + contador `n/9`. Ventana de 3 filas (216 px) con fades arriba/abajo en bg-papel, banda central coral-soft con triángulos indicadores apuntando al centro. Strip de 54 filas (9 excusas × 6 repeticiones) con animación seamless: `y` se translada de `-ITEM_H` a `-(L+1)·ITEM_H` en loop linear 0.45 s (los extremos muestran las mismas 3 filas → no hay salto). Tras 1.1-1.5 s de giro, ease-out a la fila target con cubic `[0.16, 1, 0.3, 1]`. Botón tinta con spinner durante el giro.
   - **Card derecha (respuesta):** header chip salvia. Respuesta en `font-display font-black text-2xl`. Historial pequeño separado por border-top cuando hay más de una tirada.
   - Nueve excusas con respuestas honestas (*Estoy cansada*, *Mañana empiezo*, *Me da vergüenza*, *No tengo equipo*, *No soy deportista*, etc.).

7. **ComparacionCards** (`#comparacion`, `bg-papel`) — seis flip-cards 3D (hover rotateY 180°). Front bg-crema con chip coral-soft "Entrenemos"; back bg-tinta con chip crema/10 "Otras apps" y la frase opuesta en line-through coral. Seis ejes: voz, qué pasa si faltás, duración mínima, a qué te llevan, lo que miden, la promesa de fondo.

8. **EvidenciaSlider** (`#dosis`, `bg-tinta text-crema`) — slider 0–60 min/día. Fórmula logarítmica `42 · (1 − e^(−0.055·min))` que refleja la curva dose-response real (plateau ~42 %). Muestra el % grande animado, el tier actual (Sedentario → Muy activo) y 5 chips preset. Thumb coral con fill gradient. Citas: Chastin 2019 · Ekelund 2019 · Saint-Maurice 2020.

9. **LeadFormCombina** (`#entrar`, `bg-papel`) — columna izquierda con promesa anti-spam (3 bullets) + columna derecha con formulario en bg-crema border-borde rounded-xl. Dos pasos: etapa (4 opciones 2×2) + email. Submit fake 900 ms → card de éxito con `border-l-4 border-salvia` y copy "Gracias. Te escribimos una sola vez."

10. **Footer** — mismo componente formal.

## Paddings

Todas las secciones propias de /combinada usan `py-16 md:py-20` (se redujeron desde `py-24 md:py-32` para que el scroll respire mejor y se vean varias secciones por pantalla). Pilares mantiene su padding original (compartido con la formal).

## Diferencias clave vs. las otras dos

| Dimensión | Formal (v1) | Experimento (v2) | Combinada (v3) |
|---|---|---|---|
| Tipografía | Nunito | Fraunces serif variable | Nunito |
| Navegación | Nav sticky | Nav sticky + ScrollNav lateral | Nav sticky (sin ScrollNav) |
| Hero tachado | — | Typewriter + strike central en el H1 | Typewriter + strike **arriba** del H1 (3 mentiras) |
| Sección identidad | Pilares estáticos | `VocesIdentidad` 4-stage | **IdentidadShift con toggle hacer/ser + 4 acordeones** |
| Interacción excusas | — | Mazo de tarot (pull card) | **Slot reel seamless con landing ease-out** |
| "No vas a encontrar" | Lista de tachados | Sección tachada scrolleable | **6 flip-cards comparación** |
| Evidencia científica | Implícita | Citas sueltas | **2 secciones + slider dose-response interactivo** |
| Lead form | CTA a waitlist | LeadForm Fraunces | LeadForm tono formal Nunito |
| Framer Motion | No | Sí | Sí (contenido y funcional) |

## Voz y filtro

Mismo filtro triple del proyecto. Vocabulario neutro con "vos" cuando suena natural. Sin exclamaciones acumuladas. Sin emojis de fuego/rayo/músculo. El único adorno es el asterisco ✦ del reel (girando mientras el strip corre).

## Arquitectura de código

```
app/combinada/page.tsx
  ├── Nav                   (components/landing/Nav)
  ├── HeroCombina           (components/combinada)  — pt-2 md:pt-4 pb-10 md:pb-14
  ├── Pilares               (components/landing)
  ├── EvidenciaCiencia      (components/combinada)  — py-16 md:py-20
  ├── IdentidadShift        (components/combinada)  — py-16 md:py-20  [NUEVA]
  ├── RuedaExcusas          (components/combinada)  — py-16 md:py-20  [reescrita]
  ├── ComparacionCards      (components/combinada)  — py-16 md:py-20
  ├── EvidenciaSlider       (components/combinada)  — py-16 md:py-20
  ├── LeadFormCombina       (components/combinada)  — py-16 md:py-20
  └── Footer                (components/landing)
```

- Tokens en `lib/tokens.ts` (`bg-papel`, `bg-crema`, `text-coral-ink`, `text-tinta-suave`, `mark-coral`, `balanced`, `pretty`, `rounded-pill`, `font-display`, `text-d1/d2/d3`).
- Framer Motion: `motion`, `AnimatePresence`, `useAnimationControls`, `useReducedMotion`.
- Reutiliza `Container`, `Reveal`, `Button` de `components/ui/`.

## Archivos a subir a Claude Design

Recomendado: capturar las 8 secciones en 1440 × altura completa. Seguí `../README.md` paso 6.

```
combinada/
├── brief.md           ← este archivo
├── full-page.png      ← captura a 1440, altura completa
├── hero.png
├── pilares.png        (opcional — compartido con formal)
├── evidencia-ciencia.png
├── identidad-shift.png
├── ruleta.png
├── comparacion.png
├── slider-dosis.png
└── lead.png
```

## Prompts sugeridos para Claude Design

- **Hero:** "Mostrame otra forma de hacer el bloque tachado arriba del H1 — en vez de tipeo con strike, probá con palabras que se desvanecen en cascada." 
- **IdentidadShift:** "En lugar del toggle HACER/SER, proponé un slider horizontal que morfea continuamente entre los dos modos — cada posición intermedia muestra ambas frases solapadas con distinta opacidad."
- **RuedaExcusas:** "Rediseñar la ruleta con una metáfora alternativa (máquina de escribir con rollo de papel, carrusel de polaroids, cajón de fichas) manteniendo el reel scrolleando seamless y el feel de aterrizaje."
- **Slider dosis:** "Agregar un gráfico real de la curva logarítmica detrás del slider — eje X minutos, eje Y % reducción — con el punto actual marcado sobre la curva."
- **Hero mobile:** "Variante del hero en 375 px: mockup del teléfono arriba, etapas como timeline horizontal scrolleable, el bloque tachado se mantiene arriba del H1."
- **Evidencia + Identidad unidas:** "Unificar EvidenciaCiencia + IdentidadShift en una sola pieza más densa tipo broadsheet editorial, con las 3 cards de evidencia en la columna izquierda y el toggle SER/HACER con los 4 acordeones ocupando la derecha."
- **Ruleta + ComparacionCards:** "Proponé un layout donde la ruleta 'dispara' automáticamente una flip-card de comparación contextual — si la excusa es 'no tengo tiempo', se voltea la card de duración mínima."

## Cómo iterar

1. Abrí Claude Design, nuevo proyecto.
2. Pegá el contexto de marca del `../README.md`.
3. Subí `full-page.png` + las capturas de sección específicas que quieras iterar.
4. Pegá este `brief.md` completo.
5. Opcional: enlazá `components/combinada/` como contexto de código.
6. Describí el cambio en plano. Ej: "Quiero ver una variante del hero donde el tachado ocupe más presencia y el H1 sea más chico todavía."
