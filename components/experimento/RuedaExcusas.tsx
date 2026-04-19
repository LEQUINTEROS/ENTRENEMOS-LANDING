"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";

type Excusa = { e: string; r: string; tono: string };

const excusas: Excusa[] = [
  { e: "Estoy cansada.", r: "Vale. Diez minutos de movilidad. No agota — descarga.", tono: "cansancio" },
  { e: "Hoy llueve.", r: "La app está en tu salón. No necesita que salgas.", tono: "pretexto" },
  { e: "Mañana empiezo.", r: "Mañana va a decir lo mismo. Arrancá ahora, ocho minutos.", tono: "dilación" },
  { e: "No tengo tiempo.", r: "Tenés diez. Los usaste leyendo esto.", tono: "tiempo" },
  { e: "No me veo haciendo esto.", r: "No tenés que verte. Solo hacer un día.", tono: "identidad" },
  { e: "Me da vergüenza.", r: "Pantalla apagada. Voz baja. Nadie ve nada.", tono: "mirada" },
  { e: "Ya probé de todo.", r: "Entonces esto va a ser distinto. Acá no hay «todo», hay un día.", tono: "cinismo" },
  { e: "No tengo equipo.", r: "No vas a necesitar. Tu cuerpo alcanza. Una esterilla si querés.", tono: "fricción" },
  { e: "No soy deportista.", r: "Mejor. Esto no es para deportistas.", tono: "identidad" },
];

export default function RuedaExcusas() {
  const reduce = useReducedMotion();
  const [drawn, setDrawn] = useState<number | null>(null);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const [shuffling, setShuffling] = useState(false);

  const deck = useMemo(() => [...Array(9).keys()], []);

  const pick = () => {
    if (shuffling) return;
    setShuffling(true);
    setDrawn(null);
    const delay = reduce ? 0 : 520;
    setTimeout(() => {
      const pool = deck.filter((i) => !seen.has(i));
      const next = (pool.length ? pool : deck)[
        Math.floor(Math.random() * (pool.length || deck.length))
      ];
      setDrawn(next);
      setSeen((s) => new Set(s).add(next));
      setShuffling(false);
    }, delay);
  };

  const reset = () => {
    setSeen(new Set());
    setDrawn(null);
  };

  const current = drawn !== null ? excusas[drawn] : null;

  return (
    <section id="excusas" className="relative overflow-hidden bg-papel py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-2">
            <div className="sticky top-32 space-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-tinta-tenue">
              <div>N.º 03</div>
              <div className="mt-3 text-coral-ink">— excusas</div>
            </div>
          </aside>

          <div className="col-span-12 md:col-span-10">
            <h2 className="font-editorial text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-tight text-tinta">
              Nueve excusas.
              <br />
              <span className="italic text-tinta-suave">Una respuesta cada vez.</span>
            </h2>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-tinta-suave">
              Levantá una carta. Todas las que te decís ya están acá.
              La honestidad es que ninguna te impide empezar hoy.
            </p>

            <div className="mt-14 grid items-start gap-12 md:grid-cols-[1fr_1.15fr]">
              {/* Deck */}
              <div className="relative">
                <div className="relative mx-auto h-[320px] w-full max-w-[340px]">
                  {deck.map((i) => {
                    const isDrawn = drawn === i;
                    const pulled = seen.has(i) && !isDrawn;
                    const offset = (i - 4) * 2;
                    const rot = (i - 4) * 1.4;
                    return (
                      <motion.button
                        key={i}
                        onClick={() => { if (!shuffling && drawn === null) pick(); }}
                        aria-label={`Carta ${i + 1}`}
                        initial={false}
                        animate={
                          isDrawn
                            ? { x: 0, y: -24, rotate: 0, scale: 1.04, opacity: 1, zIndex: 20 }
                            : shuffling
                            ? { x: offset * 6, y: 0, rotate: rot * 3, scale: 0.98, opacity: 0.85, zIndex: i }
                            : pulled
                            ? { x: offset, y: 4, rotate: rot, scale: 0.97, opacity: 0.35, zIndex: i }
                            : { x: offset, y: 0, rotate: rot, scale: 1, opacity: 1, zIndex: i }
                        }
                        transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
                        className="absolute left-1/2 top-4 h-[260px] w-[170px] -translate-x-1/2 cursor-pointer focus:outline-none"
                        style={{ transformOrigin: "50% 100%" }}
                      >
                        <Card index={i} flipped={isDrawn} excusa={excusas[i]} />
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-tinta-tenue">
                  <button
                    onClick={pick}
                    disabled={shuffling}
                    className="cursor-pointer underline decoration-coral decoration-2 underline-offset-[6px] transition-colors hover:text-tinta disabled:opacity-40"
                  >
                    {drawn === null ? "tocá una carta" : "levantar otra"}
                  </button>
                  <span>
                    {seen.size}/9 vistas
                  </span>
                  {seen.size > 0 && (
                    <button
                      onClick={reset}
                      className="cursor-pointer text-tinta-tenue hover:text-tinta"
                    >
                      barajar
                    </button>
                  )}
                </div>
              </div>

              {/* Response */}
              <div className="min-h-[260px]">
                {current ? (
                  <motion.div
                    key={`resp-${drawn}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-5"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-coral-ink">
                      carta {String((drawn ?? 0) + 1).padStart(2, "0")} · {current.tono}
                    </div>
                    <p className="font-editorial text-xl italic text-tinta-suave md:text-2xl">
                      «{current.e}»
                    </p>
                    <div className="rounded-2xl border-l-[3px] border-salvia bg-crema p-5">
                      <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-salvia">
                        respuesta de entrenemos
                      </div>
                      <p className="mt-2 font-editorial text-lg font-medium leading-snug text-tinta md:text-xl">
                        {current.r}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="space-y-4 text-tinta-tenue">
                    <div className="text-[10px] font-bold uppercase tracking-[0.3em]">
                      la carta aún boca abajo
                    </div>
                    <p className="font-editorial text-lg italic md:text-xl">
                      Las nueve excusas son tuyas. También la respuesta.
                      Pulsá una.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({ index, flipped, excusa }: { index: number; flipped: boolean; excusa: Excusa }) {
  return (
    <motion.div
      className="relative h-full w-full [transform-style:preserve-3d]"
      animate={{ rotateY: flipped ? 180 : 0 }}
      transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {/* Back */}
      <div className="absolute inset-0 flex flex-col justify-between rounded-[14px] border border-borde bg-crema p-4 shadow-[0_18px_40px_-22px_rgba(42,36,31,0.5)] [backface-visibility:hidden]">
        <div className="flex items-start justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-tinta-tenue">
          <span>e{String(index + 1).padStart(2, "0")}</span>
          <span>·</span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-coral-ink/40">
            <span className="font-editorial text-2xl italic text-coral-ink">❊</span>
          </div>
        </div>
        <div className="text-center font-mono text-[9px] uppercase tracking-[0.25em] text-tinta-tenue">
          entrenemos
        </div>
      </div>
      {/* Front */}
      <div
        className="absolute inset-0 flex flex-col justify-between rounded-[14px] border border-tinta bg-papel p-4 shadow-[0_22px_50px_-18px_rgba(42,36,31,0.55)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
      >
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-coral-ink">
          excusa
        </div>
        <div className="font-editorial text-base italic leading-snug text-tinta">
          «{excusa.e}»
        </div>
        <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-tinta-tenue">
          {excusa.tono}
        </div>
      </div>
    </motion.div>
  );
}
