"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Etapa = "empezando" | "intentandolo" | "volviendo" | "curioso";

const etapaOptions: { id: Etapa; label: string; blurb: string }[] = [
  { id: "empezando", label: "Nunca empecé", blurb: "El fitness y yo no nos hablamos." },
  { id: "intentandolo", label: "Lo intento a veces", blurb: "Arrancar y parar, arrancar y parar." },
  { id: "volviendo", label: "Vuelvo tras una pausa", blurb: "Me alejé. Vuelvo con otra idea." },
  { id: "curioso", label: "Curioso, nada más", blurb: "Quiero ver qué es esto." },
];

export default function LeadForm() {
  const [etapa, setEtapa] = useState<Etapa | null>(null);
  const [email, setEmail] = useState("");
  const [alejo, setAlejo] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const valid = etapa !== null && /.+@.+\..+/.test(email);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid || state === "sending") return;
    setState("sending");
    await new Promise((r) => setTimeout(r, 900));
    setState("done");
  };

  return (
    <section id="entrar" className="relative overflow-hidden bg-crema py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle, #2A241F 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-2">
            <div className="sticky top-32 space-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-tinta-tenue">
              <div>N.º 06</div>
              <div className="mt-3 text-coral-ink">— entrar</div>
            </div>
          </aside>

          <div className="col-span-12 md:col-span-10">
            <h2 className="font-editorial text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-tight text-tinta">
              Entrenemos abre pronto.
              <br />
              <span className="italic text-tinta-suave">Dejá tu correo y una señal.</span>
            </h2>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-tinta-suave">
              No prometemos una transformación. Prometemos avisarte con calma
              el día que abramos, y preguntarte lo mínimo: dónde estás
              ahora mismo con tu cuerpo, para poder hablarte en tu voz.
            </p>

            {state === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-14 max-w-2xl rounded-2xl border-l-[3px] border-salvia bg-papel p-8"
              >
                  <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-salvia">
                    anotado
                  </div>
                  <p className="mt-3 font-editorial text-2xl font-medium italic leading-snug text-tinta md:text-3xl">
                    Gracias. Te escribimos solo una vez.
                  </p>
                  <p className="mt-3 font-sans text-sm text-tinta-suave">
                    El día que abramos. Sin recordatorios, sin cuenta regresiva
                    agresiva, sin «última oportunidad». Un correo. Y listo.
                  </p>
                </motion.div>
              ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-14 grid gap-10 md:grid-cols-[1.1fr_1fr]"
              >
                  {/* Left: etapa picker */}
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-coral-ink">
                      01 · ¿dónde estás hoy?
                    </div>
                    <div className="mt-4 grid gap-2">
                      {etapaOptions.map((op) => {
                        const active = etapa === op.id;
                        return (
                          <button
                            type="button"
                            key={op.id}
                            onClick={() => setEtapa(op.id)}
                            className={`group flex cursor-pointer items-start gap-4 rounded-xl border p-4 text-left transition-colors duration-200 ${
                              active
                                ? "border-tinta bg-papel"
                                : "border-borde bg-crema hover:border-tinta"
                            }`}
                          >
                            <span
                              className={`mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
                                active ? "border-tinta bg-tinta" : "border-tinta-tenue bg-transparent"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="h-1.5 w-1.5 rounded-full bg-crema"
                                />
                              )}
                            </span>
                            <div>
                              <div
                                className={`font-editorial text-base font-medium transition-colors ${
                                  active ? "italic text-tinta" : "text-tinta-suave group-hover:text-tinta"
                                }`}
                              >
                                {op.label}
                              </div>
                              <div className="mt-0.5 font-sans text-xs text-tinta-tenue">
                                {op.blurb}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: email + optional */}
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="lead-email"
                        className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-coral-ink"
                      >
                        02 · tu correo
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        inputMode="email"
                        required
                        autoComplete="email"
                        placeholder="maria@ejemplo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-3 block w-full border-0 border-b border-tinta bg-transparent px-0 py-3 font-editorial text-xl text-tinta placeholder:text-tinta-tenue focus:border-coral focus:outline-none focus:ring-0 md:text-2xl"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-alejo"
                        className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-tinta-tenue"
                      >
                        03 · opcional — ¿qué te alejó del fitness?
                      </label>
                      <textarea
                        id="lead-alejo"
                        rows={3}
                        maxLength={200}
                        placeholder="Un gimnasio horrible. Un entrenador que gritaba. La vergüenza. Otra cosa."
                        value={alejo}
                        onChange={(e) => setAlejo(e.target.value)}
                        className="mt-3 block w-full resize-none rounded-xl border border-borde bg-papel px-4 py-3 font-sans text-sm text-tinta placeholder:text-tinta-tenue focus:border-tinta focus:outline-none focus:ring-0"
                      />
                      <div className="mt-1 text-right font-mono text-[10px] text-tinta-tenue">
                        {alejo.length}/200
                      </div>
                    </div>

                    <div className="flex items-center gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={!valid || state === "sending"}
                        className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-tinta px-7 py-3 text-sm font-semibold text-crema transition-colors duration-200 hover:bg-coral-ink disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {state === "sending" ? (
                          <>
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                              className="block h-3 w-3 rounded-full border-[1.5px] border-crema/50 border-t-crema"
                            />
                            enviando
                          </>
                        ) : (
                          <>
                            Dejar mi correo
                            <ArrowRight />
                          </>
                        )}
                      </button>
                      <p className="font-sans text-xs text-tinta-tenue">
                        Un correo. El día que abramos. Nada más.
                      </p>
                    </div>
                  </div>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowRight() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="transition-transform duration-200 group-hover:translate-x-0.5"
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}
