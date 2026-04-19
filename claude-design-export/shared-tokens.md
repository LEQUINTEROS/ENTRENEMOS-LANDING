# Tokens compartidos entre ambas versiones

## Color

| Token | Hex | Uso |
|-------|-----|-----|
| crema | `#F4EDE4` | fondo base |
| papel | `#FAF6F0` | superficies elevadas (cards) |
| lino | `#E8DDD4` | neutro suave |
| borde | `#E0D4C8` | strokes sutiles |
| coral | `#E2734A` | acento primario / CTA display |
| coral-ink | `#B5542F` | coral AA-safe para texto chico |
| coral-soft | `#F6D2BF` | hover chips, backgrounds suaves |
| salvia | `#7BAE8E` | éxito / completado |
| salvia-soft | `#D3E4D9` | |
| arena | `#E8C468` | hitos |
| arena-soft | `#F4E3AE` | |
| tierra (estado) | `#C17E54` | emocional: "cansada" · no reutilizar |
| gris (estado) | `#5F5F5F` | emocional: "mal día" · no reutilizar |
| tinta | `#2A241F` | texto principal (warm near-black) |
| tinta-suave | `#5F574F` | secundario |
| tinta-tenue | `#8B8178` | captions |

## Tipografía

- **Display:** Nunito (600–900), headlines.
- **Body:** Nunito Sans (400–700), párrafos.
- Escala fluida con `clamp()`. Tamaños: xs → d3. Las versiones actuales usan también `text-4xl/5xl/6xl/7xl` fluidos (ver `tailwind.config.ts`).

## Motion

- Durations: instant 120ms, fast 200ms, base 320ms, slow 520ms, crawl 1200ms.
- Easings: soft `cubic-bezier(0.22, 0.61, 0.36, 1)` — nunca overshoots.
- Respeta `prefers-reduced-motion` siempre.

## Radios y sombras

- Radios: sm 8 · md 12 · lg 20 · xl 28 · 2xl 40 · pill 999.
- Shadows: xs → lg escalonadas, con tinta (warm near-black) en lugar de negro puro.

## Voz (filtro triple para cualquier decisión)

1. ¿Le habla a alguien que nunca se sintió parte del fitness?
2. ¿Alimenta autonomía, competencia o conexión?
3. ¿Si lo uso después del peor día, me hace sentir mejor o peor?
