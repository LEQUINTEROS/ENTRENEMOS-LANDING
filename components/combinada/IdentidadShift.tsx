"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type Shift = {
  hacer: string;
  ser: string;
  nota: string;
};

const shifts: Shift[] = [
  {
    hacer: "Hago 10 minutos de ejercicio.",
    ser: "Soy alguien que se mueve.",
    nota: "La acción se olvida. La identidad se repite sola.",
  },
  {
    hacer: "Entreno porque toca.",
    ser: "Aparezco porque así soy.",
    nota: "Obligación vs. naturaleza. La segunda se sostiene sin disciplina.",
  },
  {
    hacer: "Falté dos días pero retomo.",
    ser: "Vuelvo. Eso también es parte.",
    nota: "Volver también es identidad. No caída ni reinicio.",
  },
  {
    hacer: "Cumplí la semana completa.",
    ser: "Soy constante, sin épica.",
    nota: "El logro se agota. El carácter no.",
  },
];

export function IdentidadShift() {
  const [mode, setMode] = useState<"hacer" | "ser">("hacer");
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="identidad" className="relative overflow-hidden py-16 md:py-20 bg-papel">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-32 h-[420px] w-[420px] rounded-pill bg-arena-soft blur-3xl opacity-40"
      />

      <Container className="relative">
        <div className="grid items-start gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
                Ser, no hacer
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
                La diferencia se nota
                <br />
                <span className="text-tinta-suave">en cómo te nombrás.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-lg text-tinta-suave pretty">
                La fuerza de voluntad se agota. La identidad no. Cuando pasás
                de <em className="font-semibold text-tinta">&laquo;estoy haciendo&raquo;</em> a{" "}
                <em className="font-semibold text-tinta">&laquo;así soy&raquo;</em>, dejás
                de empujar. Empezás a repetirte a vos misma.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 inline-flex items-center gap-2 rounded-pill border border-borde bg-crema p-1">
                {(["hacer", "ser"] as const).map((k) => {
                  const active = mode === k;
                  return (
                    <button
                      key={k}
                      onClick={() => setMode(k)}
                      className={`cursor-pointer rounded-pill px-5 py-2 font-display text-xs font-bold uppercase tracking-[0.18em] transition-colors duration-200 ${
                        active
                          ? "bg-tinta text-crema"
                          : "text-tinta-tenue hover:text-tinta"
                      }`}
                      aria-pressed={active}
                    >
                      {k === "hacer" ? "hacer" : "ser"}
                    </button>
                  );
                })}
              </div>
            </Reveal>
            <Reveal delay={320}>
              <p className="mt-5 max-w-md text-xs italic text-tinta-tenue pretty">
                Wood &amp; Rünger, Annual Review of Psychology, 2016. BJ Fogg,{" "}
                <span className="not-italic">Tiny Habits</span>, 2019.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={100}>
              <ul className="flex flex-col gap-3">
                {shifts.map((s, i) => {
                  const isOpen = open === i;
                  return (
                    <motion.li
                      key={i}
                      layout
                      transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
                      className="overflow-hidden rounded-xl border border-borde bg-crema shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex w-full cursor-pointer items-start gap-5 p-5 text-left transition-colors duration-200 hover:bg-papel md:p-6"
                        aria-expanded={isOpen}
                      >
                        <span className="mt-1 font-mono text-[11px] font-bold tracking-[0.18em] text-tinta-tenue">
                          0{i + 1}
                        </span>

                        <div className="relative min-h-[3rem] flex-1">
                          <AnimatePresence mode="wait">
                            {mode === "hacer" ? (
                              <motion.p
                                key={`h-${i}`}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.28 }}
                                className="font-display text-xl font-bold leading-tight text-tinta-tenue line-through decoration-tinta-tenue/50 decoration-[1.5px] md:text-2xl"
                              >
                                {s.hacer}
                              </motion.p>
                            ) : (
                              <motion.p
                                key={`s-${i}`}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.28 }}
                                className="font-display text-xl font-black leading-tight text-tinta md:text-[1.6rem]"
                              >
                                <span className="mark-coral">{s.ser}</span>
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>

                        <motion.span
                          aria-hidden
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-pill border border-borde text-tinta-tenue"
                        >
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="nota"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
                          >
                            <div className="border-t border-borde bg-papel px-5 py-4 md:px-6">
                              <p className="flex items-start gap-3 text-sm text-tinta-suave pretty">
                                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-pill bg-coral" />
                                {s.nota}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
