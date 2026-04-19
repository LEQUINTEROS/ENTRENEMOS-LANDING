import type { Config } from "tailwindcss";
import { color, fontSize, space, radius, shadow, motion } from "./lib/tokens";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1440px",
    },
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: "#000",
      white: "#fff",
      crema: color.crema,
      papel: color.papel,
      lino: color.lino,
      blanco: color.blanco,
      borde: color.borde,
      coral: {
        DEFAULT: color.coral,
        ink: color.coralInk,
        soft: color.coralSoft,
      },
      salvia: {
        DEFAULT: color.salvia,
        soft: color.salviaSoft,
      },
      arena: {
        DEFAULT: color.arena,
        soft: color.arenaSoft,
      },
      tierra: color.estadoTierra,
      gris: color.estadoGris,
      tinta: {
        DEFAULT: color.tinta,
        suave: color.tintaSuave,
        tenue: color.tintaTenue,
      },
    },
    fontFamily: {
      display: ["var(--font-display)", "system-ui", "sans-serif"],
      sans: ["var(--font-body)", "system-ui", "sans-serif"],
      editorial: ["var(--font-editorial)", "Georgia", "serif"],
    },
    fontSize: {
      xs:   [fontSize.xs,   { lineHeight: "1.5" }],
      sm:   [fontSize.sm,   { lineHeight: "1.5" }],
      base: [fontSize.base, { lineHeight: "1.6" }],
      lg:   [fontSize.lg,   { lineHeight: "1.55" }],
      xl:   [fontSize.xl,   { lineHeight: "1.4" }],
      "2xl":[fontSize["2xl"],{ lineHeight: "1.3" }],
      "3xl":[fontSize["3xl"],{ lineHeight: "1.2" }],
      "4xl":["clamp(2.25rem, 2rem + 1.2vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      "5xl":["clamp(2.75rem, 2.3rem + 2vw, 3.75rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      "6xl":["clamp(3.25rem, 2.7rem + 2.8vw, 4.75rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
      "7xl":["clamp(4rem, 3.2rem + 3.8vw, 6rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
      d1:   [fontSize.d1,   { lineHeight: "1.05", letterSpacing: "-0.02em" }],
      d2:   [fontSize.d2,   { lineHeight: "1.02", letterSpacing: "-0.025em" }],
      d3:   [fontSize.d3,   { lineHeight: "0.98", letterSpacing: "-0.03em" }],
    },
    extend: {
      spacing: space,
      borderRadius: radius,
      boxShadow: shadow,
      transitionTimingFunction: {
        soft: motion.easing.soft,
        in: motion.easing.in,
        out: motion.easing.out,
      },
      transitionDuration: {
        instant: "120ms",
        fast: "200ms",
        base: "320ms",
        slow: "520ms",
        crawl: "1200ms",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "draw-line": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        "breathe": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        drop: {
          "0%": { transform: "translateY(-30%)", opacity: "0" },
          "50%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(30%)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 520ms cubic-bezier(0.16, 1, 0.3, 1) both",
        "draw-line": "draw-line 1800ms cubic-bezier(0.22, 0.61, 0.36, 1) both",
        "breathe": "breathe 4.5s ease-in-out infinite",
        "slide-in-right": "slide-in-right 520ms cubic-bezier(0.16, 1, 0.3, 1) both",
        blink: "blink 1s steps(1) infinite",
        drop: "drop 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
