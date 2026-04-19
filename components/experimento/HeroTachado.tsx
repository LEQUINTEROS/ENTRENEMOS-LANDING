"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import MagneticButton from "./MagneticButton";

const promesas = [
  "Transforma tu cuerpo en 30 días.",
  "Conviértete en tu mejor versión.",
  "Cambia tu vida para siempre.",
  "No pain, no gain.",
];

export default function HeroTachado() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "crossing" | "done">("typing");
  const [typed, setTyped] = useState("");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) { setPhase("done"); return; }
    if (phase !== "typing") return;
    if (index >= promesas.length) { setPhase("done"); return; }
    const full = promesas[index];
    if (typed.length < full.length) {
      const t = setTimeout(() => setTyped(full.slice(0, typed.length + 1)), 26);
      return () => clearTimeout(t);
    }
    const cross = setTimeout(() => setPhase("crossing"), 450);
    return () => clearTimeout(cross);
  }, [phase, typed, index, reduce]);

  useEffect(() => {
    if (phase !== "crossing") return;
    const t = setTimeout(() => {
      setTyped("");
      setIndex((i) => i + 1);
      setPhase("typing");
    }, 780);
    return () => clearTimeout(t);
  }, [phase]);

  const done = phase === "done" && index >= promesas.length;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-28"
    >
      <BlobBG />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-12 gap-6 px-6">
        {/* Column marginalia */}
        <aside className="col-span-12 md:col-span-2">
          <div className="sticky top-32 space-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-tinta-tenue">
            <div>N.º 01</div>
            <div>Spring / 2026</div>
            <div className="mt-3 text-coral-ink">— un manifiesto</div>
          </div>
        </aside>

        <div className="col-span-12 md:col-span-10">
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-tinta-tenue"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            esto es una landing de fitness
          </motion.p>

          <h1 className="mt-6 font-editorial text-[clamp(2.5rem,6.5vw,5.25rem)] font-medium leading-[1.02] tracking-tight text-tinta">
            Te íbamos a decir
            <br />
            <span className="relative inline-block">
              <span className={done ? "italic text-tinta-tenue" : "italic text-coral-ink"}>
                {done ? "otra cosa." : (
                  <>
                    {typed}
                    <span className="ml-0.5 inline-block h-[0.85em] w-[2px] -translate-y-1 bg-coral align-middle animate-blink" />
                  </>
                )}
                {phase === "crossing" && (
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
                    style={{ originX: 0 }}
                    className="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 bg-coral"
                  />
                )}
              </span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: done ? 1 : 0.4, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-8 max-w-xl font-sans text-lg leading-relaxed text-tinta-suave"
          >
            Pero mentiríamos. Y ya te mintieron bastante. Esta es una app de
            entrenamiento para personas a las que <em className="font-editorial italic text-tinta">nunca</em> les interesó
            serlo. Empezás moviéndote. Terminás siendo otra cosa, sin darte cuenta.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: done ? 1 : 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href="#voces"
              className="inline-flex items-center gap-2 rounded-full bg-tinta px-6 py-3 text-sm font-semibold text-crema transition-colors duration-200 hover:bg-coral-ink cursor-pointer"
            >
              Ver cómo funciona
              <ArrowRight />
            </MagneticButton>
            <MagneticButton
              href="#entrar"
              className="inline-flex items-center gap-2 rounded-full border border-borde bg-papel/70 px-6 py-3 text-sm font-semibold text-tinta-suave backdrop-blur transition-colors duration-200 hover:border-tinta hover:text-tinta cursor-pointer"
              strength={0.12}
            >
              Avísame cuando abra
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="mt-16 flex items-center gap-6 text-[11px] uppercase tracking-[0.25em] text-tinta-tenue"
          >
            <span className="inline-block h-px w-10 bg-tinta-tenue/40" />
            <span>seguí bajando — 6 actos breves</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

function BlobBG() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        initial={{ scale: 0.9, x: -100, y: -50 }}
        animate={{ scale: [0.9, 1.05, 0.95], x: [-100, -60, -100], y: [-50, 20, -50] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-coral-soft blur-3xl opacity-70"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 -right-24 h-[360px] w-[360px] rounded-full bg-salvia-soft blur-3xl opacity-50"
      />
    </div>
  );
}
