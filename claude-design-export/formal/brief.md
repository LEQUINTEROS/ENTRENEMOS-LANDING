# Versión 1 — Landing formal (`/`)

**Intent:** pieza editorial, calmada y honesta. Transmite competencia y cuidado. Para inversores y público general. Referencia estética: ahead-app, pero traducida a una paleta cálida terrosa.

## Secciones (en orden)

1. **Nav** — sticky, logo + 5 links (Cómo funciona · Identidad · Precios · Preguntas · Sistema) + "Iniciar sesión" + "Empezar gratis".
2. **Hero** — headline `Moverte cuenta. Aunque sea poco.` + sub `El fitness que no te pide ser otra persona.` Mockup detallado del teléfono a la derecha con saludo, semana en dots, VozBanner y tarjeta de sesión.
3. **Problema** — `No lo dejas por pereza` · `Lo dejas porque nunca llegó a formar parte de quien crees que eres.`
4. **Pilares** — 3 tarjetas numeradas (Decidimos por ti / Identidad emergente / Acumulación, nunca castigo).
5. **Etapas** — grid 2×2 de las cuatro voces internas (Empezando / Moviéndome / Constante / Parte de mí).
6. **Comparación** — tabla Entrenemos vs. apps convencionales (7 filas).
7. **CheckIn** — chips de estado emocional (Bien · Tranqui · Meh · Cansada · Mal día).
8. **Precios** — Gratis (0€) + Premium (9,99€/mes o 79,99€/año).
9. **FAQ** — 7 preguntas en acordeón.
10. **CTA final** — gradiente coral→tierra con botones iOS/Android.
11. **Footer** — dark tinta con tres columnas.

## Voz

- Sin exclamaciones acumuladas.
- `tú` España, `vos` Argentina (vocabulario ajustado por mercado).
- Copy base de hero: `Moverte cuenta. Aunque sea poco.` con marker coral en "Aunque sea poco".

## Arquitectura de código

- `app/page.tsx` ensambla las secciones.
- Cada sección es un componente en `components/landing/`.
- Tokens en `lib/tokens.ts` (única fuente de verdad para color/tipo/motion).
- Animaciones: Intersection Observer + `.reveal/.is-visible` en `app/globals.css`. Nada de framer-motion en esta versión.

## Prompts sugeridos para Claude Design

- "Crear una variante del hero más cinematográfica, con video loop del mockup del teléfono que respira."
- "Rediseñar los pilares como cards horizontales apiladas con scroll progresivo."
- "Agregar una sección de testimonios antes de Precios, manteniendo el tono sin culpa (no quotes marketinero)."
- "Proponer una animación para el CTA final que no use el gradiente coral→tierra."
