"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Etapa = {
  n: number;
  name: string;
  subtitle: string;
  thought: string;
  voz: string;
  otra: string;
  tono: string;
  color: "coral" | "arena" | "salvia" | "tinta";
  days: number;
};

const etapas: Etapa[] = [
  {
    n: 1,
    name: "Empezando",
    subtitle: "Día uno.",
    thought: "«esto no va a durar».",
    voz: "Hoy viniste. Eso ya es algo.",
    otra: "¡VAMOS CAMPEÓN! RUMBO A LOS 30 DÍAS 💪🔥",
    tono: "Tímida, cautelosa. Casi no se nota.",
    color: "coral",
    days: 1,
  },
  {
    n: 2,
    name: "Moviéndome",
    subtitle: "Primera quincena.",
    thought: "«un poco menos raro que la semana pasada».",
    voz: "Dos semanas. Mira tú.",
    otra: "TU STREAK DE 14 DÍAS ESTÁ EN RIESGO. NO LA PIERDAS.",
    tono: "Empieza a confiar. Sin exagerar.",
    color: "arena",
    days: 14,
  },
  {
    n: 3,
    name: "Constante",
    subtitle: "Uno o dos meses dentro.",
    thought: "«quizá sí soy alguien que se mueve».",
    voz: "Ya sabes que podés. Hoy toca.",
    otra: "NIVEL INTERMEDIO DESBLOQUEADO. SUBÍ LA INTENSIDAD.",
    tono: "Firme, cálida. Te acompaña, no te empuja.",
    color: "salvia",
    days: 60,
  },
  {
    n: 4,
    name: "Parte de mí",
    subtitle: "Tres meses, seis, un año.",
    thought: "«moverme ya no es algo que hago. Es algo que soy».",
    voz: "Vamos.",
    otra: "¡CAMPEÓN! LLEVAS +120 DÍAS EN RACHA 🏆",
    tono: "Mínima. Es tu voz ya.",
    color: "tinta",
    days: 180,
  },
];

const colorMap = {
  coral: "bg-coral",
  arena: "bg-arena",
  salvia: "bg-salvia",
  tinta: "bg-tinta",
};

const softMap = {
  coral: "bg-coral-soft",
  arena: "bg-arena-soft",
  salvia: "bg-salvia-soft",
  tinta: "bg-lino",
};

export default function VocesIdentidad() {
  const [active, setActive] = useState(0);
  const e = etapas[active];

  return (
    <section id="voces" className="relative overflow-hidden bg-crema py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-2">
            <div className="sticky top-32 space-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-tinta-tenue">
              <div>N.º 02</div>
              <div className="mt-3 text-coral-ink">— identidad</div>
            </div>
          </aside>

          <div className="col-span-12 md:col-span-10">
            <h2 className="font-editorial text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-tight text-tinta">
              Cuatro voces.
              <br />
              <span className="italic text-tinta-suave">La misma persona.</span>
            </h2>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-tinta-suave">
              La voz de la app cambia conforme cambiás vos. No porque estés más
              fuerte. Porque sos <em className="font-editorial italic">un poco más</em> alguien
              que se mueve. Pulsá cada etapa para escucharla.
            </p>

            {/* Stage selector */}
            <div className="mt-14">
              <div className="relative">
                <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-borde" />
                <div className="relative grid grid-cols-4 gap-2">
                  {etapas.map((et, i) => {
                    const isActive = i === active;
                    const isPast = i < active;
                    return (
                      <button
                        key={et.n}
                        onClick={() => setActive(i)}
                        className="group flex cursor-pointer flex-col items-start gap-2 text-left focus:outline-none"
                        aria-label={`Etapa ${et.n}: ${et.name}`}
                      >
                        <span
                          className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                            isActive
                              ? `${colorMap[et.color]} border-tinta text-crema`
                              : isPast
                              ? `${colorMap[et.color]} border-transparent text-crema`
                              : "border-borde bg-papel text-tinta-tenue group-hover:border-tinta"
                          }`}
                        >
                          <span className="font-mono text-[11px] font-bold">
                            0{et.n}
                          </span>
                        </span>
                        <div className="min-h-[3em]">
                          <div
                            className={`font-editorial text-base font-medium transition-colors duration-200 ${
                              isActive ? "text-tinta italic" : "text-tinta-suave group-hover:text-tinta"
                            }`}
                          >
                            {et.name}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-tinta-tenue">
                            {et.subtitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Active panel */}
            <div className="mt-14 grid gap-10 md:grid-cols-[1.3fr_1fr]">
              <motion.div
                key={`panel-${e.n}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 0.61, 0.36, 1] }}
                className="space-y-6"
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-coral-ink">
                    qué piensa quien está aquí
                  </div>
                  <p className="mt-2 font-editorial text-xl italic text-tinta-suave md:text-2xl">
                    {e.thought}
                  </p>
                </div>

                <div className={`rounded-2xl border-l-[3px] ${borderColor(e.color)} bg-papel p-5`}>
                  <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-coral-ink">
                    lo que entrenemos dice
                  </div>
                  <p className="mt-2 font-editorial text-2xl font-medium leading-snug text-tinta md:text-3xl">
                    {e.voz}
                  </p>
                  <p className="mt-3 font-sans text-sm text-tinta-suave">
                    <em className="font-editorial italic">Tono:</em> {e.tono}
                  </p>
                </div>

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.25em] text-tinta-tenue">
                    lo que otra app diría
                  </div>
                  <p className="mt-2 font-sans text-sm text-tinta-tenue line-through decoration-coral decoration-2">
                    {e.otra}
                  </p>
                </div>
              </motion.div>

              {/* Mini mockup */}
              <div className="md:pl-6">
                <div className="relative mx-auto aspect-[9/16] w-full max-w-[240px] overflow-hidden rounded-[32px] border-[8px] border-tinta bg-papel shadow-[0_20px_60px_-30px_rgba(42,36,31,0.4)]">
                    <motion.div
                      key={`phone-${e.n}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="flex h-full w-full flex-col p-4"
                    >
                      <div className="text-[9px] uppercase tracking-[0.15em] text-tinta-tenue">
                        día {e.days}
                      </div>
                      <div className="mt-1 font-editorial text-lg font-semibold text-tinta">
                        Hola, María
                      </div>
                      <Dots active={Math.min(7, Math.ceil((e.days / 180) * 7))} color={e.color} />
                      <div
                        className={`mt-4 rounded-xl border-l-[2px] ${borderColor(e.color)} ${softMap[e.color]} p-2.5`}
                      >
                        <div className="text-[8px] font-bold uppercase tracking-widest text-coral-ink">
                          tu nueva identidad
                        </div>
                        <div className="mt-0.5 font-editorial text-xs font-semibold text-tinta">
                          {e.voz}
                        </div>
                      </div>
                      <div className="mt-auto space-y-1.5">
                        <div className="text-[8px] uppercase tracking-widest text-tinta-tenue">
                          acumulación total
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-lino">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(100, (e.days / 180) * 100)}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className={`h-full ${colorMap[e.color]}`}
                          />
                        </div>
                        <div className="flex items-baseline justify-between pt-1">
                          <span className="font-mono text-[10px] text-tinta">
                            {e.days} día{e.days === 1 ? "" : "s"}
                          </span>
                          <span className="font-mono text-[10px] text-tinta-tenue">
                            ∞ posibles
                          </span>
                        </div>
                      </div>
                    </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function borderColor(c: Etapa["color"]) {
  return c === "coral"
    ? "border-coral"
    : c === "arena"
    ? "border-arena"
    : c === "salvia"
    ? "border-salvia"
    : "border-tinta";
}

function Dots({ active, color }: { active: number; color: Etapa["color"] }) {
  return (
    <div className="mt-3 flex items-center justify-between">
      {Array.from({ length: 7 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, delay: i * 0.04 }}
          className={`h-4 w-4 rounded-full ${
            i < active ? colorMap[color] : "border border-borde bg-papel"
          }`}
        />
      ))}
    </div>
  );
}
