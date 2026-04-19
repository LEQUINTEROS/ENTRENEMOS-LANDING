"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

type Etapa = "empezando" | "intentandolo" | "volviendo" | "curioso";

const opciones: { id: Etapa; label: string; blurb: string }[] = [
  { id: "empezando", label: "Nunca empecé", blurb: "El fitness y yo no nos hablamos." },
  { id: "intentandolo", label: "Lo intento a veces", blurb: "Arrancar y parar, arrancar y parar." },
  { id: "volviendo", label: "Vuelvo tras una pausa", blurb: "Me alejé. Vuelvo con otra idea." },
  { id: "curioso", label: "Curioso, nada más", blurb: "Quiero ver qué es esto." },
];

export function LeadFormCombina() {
  const [etapa, setEtapa] = useState<Etapa | null>(null);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const valid = etapa !== null && /.+@.+\..+/.test(email);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || state === "sending") return;
    setState("sending");
    await new Promise((r) => setTimeout(r, 900));
    setState("done");
  };

  return (
    <section id="entrar" className="relative overflow-hidden py-16 md:py-20 bg-papel">
      <div aria-hidden className="absolute -bottom-40 -right-32 w-[460px] h-[460px] rounded-pill bg-coral-soft blur-3xl opacity-40" />
      <div aria-hidden className="absolute -top-20 -left-32 w-[380px] h-[380px] rounded-pill bg-salvia-soft blur-3xl opacity-45" />

      <Container className="relative">
        <div className="grid items-start gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
                Entrar a la lista
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 font-display font-black text-d2 md:text-d1 text-tinta balanced">
                Entrenemos abre pronto.
                <br />
                <span className="text-tinta-suave">Un correo el día que abramos.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-lg text-tinta-suave pretty">
                No prometemos transformación. Prometemos avisarte con calma,
                una sola vez, y preguntarte lo mínimo. Nada más.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <ul className="mt-8 space-y-3">
                {[
                  "Un correo. El día que abramos.",
                  "Sin spam. Sin cuenta regresiva.",
                  "Sin letra chica, sin culpa, sin «última oportunidad».",
                ].map((l) => (
                  <li key={l} className="flex items-start gap-3 text-sm text-tinta-suave">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-pill bg-coral" />
                    {l}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={120}>
              {state === "done" ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-xl border-l-[4px] border-salvia bg-crema p-8 shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-salvia">
                    anotado
                  </p>
                  <p className="mt-3 font-display text-2xl font-black leading-snug text-tinta md:text-3xl">
                    Gracias. Te escribimos una sola vez.
                  </p>
                  <p className="mt-3 text-base text-tinta-suave pretty">
                    El día que abramos. Sin recordatorios, sin cuenta regresiva,
                    sin «última oportunidad». Un correo. Y listo.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={submit}
                  className="rounded-xl border border-borde bg-crema p-6 shadow-sm md:p-8"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-coral-ink">
                      01 · ¿dónde estás hoy?
                    </p>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      {opciones.map((op) => {
                        const active = etapa === op.id;
                        return (
                          <button
                            type="button"
                            key={op.id}
                            onClick={() => setEtapa(op.id)}
                            className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 text-left transition-colors duration-200 ${
                              active
                                ? "border-tinta bg-papel"
                                : "border-borde bg-papel/60 hover:border-tinta"
                            }`}
                          >
                            <span
                              className={`mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-pill border transition-colors ${
                                active ? "border-tinta bg-tinta" : "border-tinta-tenue"
                              }`}
                            >
                              {active && <span className="h-1.5 w-1.5 rounded-pill bg-crema" />}
                            </span>
                            <div>
                              <p className={`font-display font-bold ${active ? "text-tinta" : "text-tinta-suave"}`}>
                                {op.label}
                              </p>
                              <p className="mt-0.5 text-xs text-tinta-tenue">{op.blurb}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-8">
                    <label
                      htmlFor="cmb-email"
                      className="text-xs font-bold uppercase tracking-[0.2em] text-coral-ink"
                    >
                      02 · tu correo
                    </label>
                    <input
                      id="cmb-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="maria@ejemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-3 block w-full rounded-lg border border-borde bg-papel px-4 py-3 font-display text-lg text-tinta placeholder:text-tinta-tenue focus:border-tinta focus:outline-none focus:ring-0"
                    />
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className={!valid || state === "sending" ? "pointer-events-none opacity-50" : ""}
                    >
                      {state === "sending" ? "enviando…" : "Dejar mi correo"}
                      {state !== "sending" && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14" />
                          <path d="M13 6l6 6-6 6" />
                        </svg>
                      )}
                    </Button>
                    <p className="text-xs text-tinta-tenue">
                      Un correo. El día que abramos. Nada más.
                    </p>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
