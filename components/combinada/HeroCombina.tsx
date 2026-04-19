"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const voces = [
  { dia: "Día 1", frase: "Hoy viniste. Eso ya es algo.", etapa: "Empezando", color: "coral" as const },
  { dia: "Semana 2", frase: "Dos semanas. Mira tú.", etapa: "Moviéndome", color: "arena" as const },
  { dia: "Mes 2", frase: "Ya sabés que podés. Hoy toca.", etapa: "Constante", color: "salvia" as const },
  { dia: "Mes 6", frase: "Vamos.", etapa: "Parte de mí", color: "tinta" as const },
];

const chipColor = {
  coral: "bg-coral-soft text-coral-ink",
  arena: "bg-arena-soft text-tinta",
  salvia: "bg-salvia-soft text-salvia",
  tinta: "bg-tinta text-crema",
};

const borderColor = {
  coral: "border-coral",
  arena: "border-arena",
  salvia: "border-salvia",
  tinta: "border-tinta",
};

const mentiras = [
  "Transformá tu cuerpo en 30 días.",
  "Convertite en tu mejor versión.",
  "Cambiá tu vida en 8 semanas.",
];

export function HeroCombina() {
  const [voz, setVoz] = useState(0);
  const reduce = useReducedMotion();

  // Typewriter + strikethrough for anti-promises
  const [mIdx, setMIdx] = useState(0);
  const [mPhase, setMPhase] = useState<"typing" | "crossing" | "done">("typing");
  const [mTyped, setMTyped] = useState("");

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setVoz((v) => (v + 1) % voces.length), 3400);
    return () => clearInterval(t);
  }, [reduce]);

  useEffect(() => {
    if (reduce) { setMPhase("done"); return; }
    if (mPhase !== "typing") return;
    if (mIdx >= mentiras.length) { setMPhase("done"); return; }
    const full = mentiras[mIdx];
    if (mTyped.length < full.length) {
      const t = setTimeout(() => setMTyped(full.slice(0, mTyped.length + 1)), 28);
      return () => clearTimeout(t);
    }
    const cross = setTimeout(() => setMPhase("crossing"), 550);
    return () => clearTimeout(cross);
  }, [mPhase, mTyped, mIdx, reduce]);

  useEffect(() => {
    if (mPhase !== "crossing") return;
    const t = setTimeout(() => {
      setMTyped("");
      setMIdx((i) => i + 1);
      setMPhase("typing");
    }, 780);
    return () => clearTimeout(t);
  }, [mPhase]);

  const actual = voces[voz];
  const mDone = mPhase === "done" && mIdx >= mentiras.length;

  return (
    <section className="relative overflow-hidden pt-2 md:pt-4 pb-10 md:pb-14">
      {/* Ambient warm shapes - heredadas del formal */}
      <div aria-hidden className="absolute -top-20 -left-32 w-[520px] h-[520px] rounded-pill bg-coral-soft blur-3xl opacity-50" />
      <div aria-hidden className="absolute top-40 -right-40 w-[560px] h-[560px] rounded-pill bg-salvia-soft blur-3xl opacity-55" />
      <div aria-hidden className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-pill bg-arena-soft blur-3xl opacity-40" />

      <Container size="wide" className="relative">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8 items-center">
          <div className="md:col-span-7 lg:col-span-7">
            <Reveal>
              <div className="flex flex-col gap-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-tinta-tenue">
                  No te vamos a decir:
                </p>
                <p className="font-display text-lg md:text-xl font-bold leading-snug text-tinta-suave min-h-[1.8em]">
                  <span className="relative inline-block">
                    <span className={mDone ? "italic text-tinta-tenue/60" : "italic"}>
                      {mDone ? "(ya te lo dijeron bastante)" : (
                        <>
                          «{mTyped}
                          <span className="ml-0.5 inline-block h-[0.85em] w-[2px] -translate-y-0.5 bg-coral align-middle animate-blink" />
                          »
                        </>
                      )}
                    </span>
                    {mPhase === "crossing" && (
                      <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
                        style={{ originX: 0 }}
                        className="absolute left-0 top-1/2 h-[2.5px] w-full -translate-y-1/2 bg-coral"
                      />
                    )}
                  </span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-5 font-display font-black text-d1 md:text-d2 text-tinta balanced">
                Moverte cuenta.
                <br />
                <span className="mark-coral">Aunque sean diez minutos.</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-5 max-w-xl text-base md:text-lg text-tinta-suave pretty font-sans">
                El fitness que no te pide ser otra persona. Trayectos guiados
                de 10 a 20 minutos, en tu salón, sin gimnasio y sin culpa.
                Con una voz que evoluciona a medida que vos sí.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Button href="#entrar" variant="primary" size="lg">
                  Dejar mi correo
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </Button>
                <Button href="#ciencia" variant="secondary" size="lg">
                  Ver la evidencia
                </Button>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <p className="mt-4 text-sm text-tinta-tenue">
                Gratis al abrir. Sin tarjeta. Sin letra chica. Sin culpa.
              </p>
            </Reveal>
          </div>

          {/* Phone mockup que cambia de voz */}
          <div className="md:col-span-5 lg:col-span-5">
            <Reveal delay={120}>
              <div className="relative mx-auto w-full max-w-[340px] aspect-[9/19.5]">
                <div aria-hidden className="absolute -inset-8 rounded-pill bg-gradient-to-br from-coral-soft via-arena-soft to-salvia-soft blur-2xl opacity-70" />

                <div className="relative h-full w-full rounded-[44px] bg-tinta p-2.5 shadow-lg">
                  <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-crema">
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 h-5 w-24 rounded-pill bg-tinta" />

                    <div className="flex h-full w-full flex-col px-5 pt-12 pb-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-tinta-tenue">{actual.dia}</p>
                          <h3 className="font-display font-black text-xl text-tinta">Hola, María</h3>
                        </div>
                        <motion.span
                          key={`chip-${voz}`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.35 }}
                          className={`inline-flex items-center rounded-pill px-3 py-1 text-xs font-semibold ${chipColor[actual.color]}`}
                        >
                          {actual.etapa}
                        </motion.span>
                      </div>

                      {/* Progress dots que crecen con la etapa */}
                      <div className="mt-5 grid grid-cols-7 gap-1.5">
                        {Array.from({ length: 7 }).map((_, i) => {
                          const fill = Math.ceil(((voz + 1) / voces.length) * 7);
                          const filled = i < fill;
                          return (
                            <div key={i} className="flex flex-col items-center gap-1.5">
                              <span className="text-[10px] text-tinta-tenue">·</span>
                              <motion.span
                                animate={{
                                  backgroundColor: filled
                                    ? actual.color === "coral"
                                      ? "#E87354"
                                      : actual.color === "arena"
                                      ? "#D9B890"
                                      : actual.color === "salvia"
                                      ? "#8FA682"
                                      : "#2A241F"
                                    : "#EFE5D3",
                                }}
                                transition={{ duration: 0.4 }}
                                className="block h-7 w-7 rounded-pill border-2 border-transparent"
                              />
                            </div>
                          );
                        })}
                      </div>

                      <motion.div
                        key={`voz-${voz}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-5"
                      >
                        <div className={`rounded-lg bg-papel px-4 py-3 border-l-[3px] ${borderColor[actual.color]}`}>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-tinta-tenue mb-0.5 font-semibold">
                            tu nueva identidad
                          </p>
                          <p className="font-display text-sm font-bold text-tinta">{actual.frase}</p>
                        </div>
                      </motion.div>

                      <div className="mt-4 rounded-xl bg-tinta text-crema p-4 shadow-sm">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.14em] text-crema/60 font-semibold">
                              Rutina 3 de 6
                            </p>
                            <p className="font-display font-bold text-base mt-1">Cuerpo despierto</p>
                            <p className="text-xs text-crema/70 mt-0.5">15 min · movilidad</p>
                          </div>
                          <span className="rounded-pill bg-coral px-3 py-2">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        </div>
                      </div>

                      <div className="mt-auto flex justify-around pt-4 border-t border-borde">
                        {["home", "camino", "progreso", "perfil"].map((k, i) => (
                          <span key={k} className={`text-[10px] font-semibold ${i === 0 ? "text-coral-ink" : "text-tinta-tenue"}`}>
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tiny dot indicator */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {voces.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setVoz(i)}
                      aria-label={`Etapa ${i + 1}`}
                      className={`h-1.5 cursor-pointer rounded-pill transition-all duration-300 ${
                        i === voz ? "w-6 bg-coral" : "w-1.5 bg-borde hover:bg-tinta-tenue"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
