// Entrenemos Design Tokens
// Single source of truth. Imported by Tailwind config and design-system docs.

export const color = {
  // Surfaces
  crema: "#F4EDE4",        // app background
  papel: "#FAF6F0",        // raised surface (cards)
  lino: "#E8DDD4",         // soft neutral
  blanco: "#FFFFFF",
  borde: "#E0D4C8",        // subtle stroke

  // Brand
  coral: "#E2734A",        // primary accent (active / CTA display)
  coralInk: "#B5542F",     // AA-safe coral for small text / filled button labels
  coralSoft: "#F6D2BF",    // coral tint (backgrounds, hover chips)
  salvia: "#7BAE8E",       // success / complete
  salviaSoft: "#D3E4D9",
  arena: "#E8C468",        // warm accent (milestones)
  arenaSoft: "#F4E3AE",

  // Emotional states (do NOT reuse for UI accents)
  estadoTierra: "#C17E54", // "cansada"
  estadoGris: "#5F5F5F",   // "mal día"

  // Ink
  tinta: "#2A241F",        // body text (warm near-black)
  tintaSuave: "#5F574F",   // secondary text
  tintaTenue: "#8B8178",   // tertiary / captions

  // Status / feedback
  foco: "#E2734A66",       // focus ring (coral @ 40%)
};

export const font = {
  display: "var(--font-display)", // Nunito
  body: "var(--font-body)",       // Nunito Sans
};

// Type scale — fluid, clamp-based.
export const fontSize = {
  // label / caption
  "xs":  "clamp(0.75rem,  0.72rem + 0.15vw, 0.8125rem)",   // 12 → 13
  "sm":  "clamp(0.875rem, 0.84rem + 0.2vw,  0.9375rem)",   // 14 → 15
  "base":"clamp(1rem,     0.96rem + 0.2vw,  1.0625rem)",   // 16 → 17
  "lg":  "clamp(1.125rem, 1.08rem + 0.25vw, 1.1875rem)",   // 18 → 19
  "xl":  "clamp(1.25rem,  1.18rem + 0.4vw,  1.375rem)",    // 20 → 22
  "2xl": "clamp(1.5rem,   1.4rem + 0.6vw,   1.75rem)",     // 24 → 28
  "3xl": "clamp(1.875rem, 1.7rem + 0.9vw,   2.25rem)",     // 30 → 36
  // display
  "d1":  "clamp(2.5rem,   2.1rem + 2vw,     3.5rem)",      // 40 → 56
  "d2":  "clamp(3.25rem,  2.6rem + 3.3vw,   5rem)",        // 52 → 80
  "d3":  "clamp(4rem,     3rem + 5vw,       7rem)",        // 64 → 112
};

export const space = {
  "0.5": "2px",
  "1":   "4px",
  "2":   "8px",
  "3":   "12px",
  "4":   "16px",
  "5":   "20px",
  "6":   "24px",
  "7":   "32px",
  "8":   "40px",
  "9":   "48px",
  "10":  "64px",
  "11":  "80px",
  "12":  "96px",
  "13":  "128px",
};

export const radius = {
  sm:  "8px",
  md:  "12px",
  lg:  "20px",
  xl:  "28px",
  "2xl": "40px",
  pill: "999px",
};

export const shadow = {
  xs: "0 1px 2px rgba(42, 36, 31, 0.06)",
  sm: "0 2px 6px rgba(42, 36, 31, 0.06), 0 1px 2px rgba(42, 36, 31, 0.04)",
  md: "0 10px 30px -12px rgba(42, 36, 31, 0.18), 0 2px 6px rgba(42, 36, 31, 0.06)",
  lg: "0 30px 60px -20px rgba(42, 36, 31, 0.25), 0 6px 12px rgba(42, 36, 31, 0.06)",
  focus: "0 0 0 4px rgba(226, 115, 74, 0.35)",
};

export const motion = {
  // Entrenemos motion is slow-calm, never snappy.
  duration: {
    instant: "120ms",
    fast: "200ms",
    base: "320ms",
    slow: "520ms",
    crawl: "1200ms",
  },
  easing: {
    // Soft — matches brand: never overshoots, never snaps back hard
    soft: "cubic-bezier(0.22, 0.61, 0.36, 1)",
    in:   "cubic-bezier(0.4, 0, 0.6, 1)",
    out:  "cubic-bezier(0.16, 1, 0.3, 1)",
  },
};

export const voice = {
  stage1: "Tímida, cautelosa, esperanzada — aún no cree.",
  stage2: "Gana confianza, se sorprende.",
  stage3: "Firme, cálida, acompaña.",
  stage4: "Es el usuario. Mínima, segura.",
};
