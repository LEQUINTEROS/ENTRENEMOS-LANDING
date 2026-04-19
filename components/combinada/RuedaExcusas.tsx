"use client";

import { motion, AnimatePresence, useAnimationControls } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const excusas = [
  { e: "Estoy cansada.", r: "Vale. Diez minutos de movilidad. Eso no agota — descarga." },
  { e: "Hoy llueve.", r: "La app está en tu salón. No necesita que salgas." },
  { e: "Mañana empiezo.", r: "Mañana va a decir lo mismo. Arrancá ahora, ocho minutos." },
  { e: "No tengo tiempo.", r: "Tenés diez. Los usaste leyendo esto." },
  { e: "No me veo haciendo esto.", r: "Perfecto. No tenés que verte. Solo hacer un día." },
  { e: "Me da vergüenza.", r: "Pantalla apagada. Voz baja. Nadie ve nada." },
  { e: "Ya probé de todo.", r: "Entonces esto va a ser distinto. Acá no hay «todo», hay un día." },
  { e: "No tengo equipo.", r: "No vas a necesitar. Tu cuerpo alcanza. Una esterilla si querés." },
  { e: "No soy deportista.", r: "Mejor. Esto no es para deportistas." },
];

const ITEM_H = 72; // px per row
const REPEATS = 6;
const L = excusas.length;
// strip = excusas repeated REPEATS times → seamless scroll
const strip = Array.from({ length: REPEATS }).flatMap(() => excusas);

export function RuedaExcusas() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const controls = useAnimationControls();
  const abortRef = useRef(false);

  // Seed the reel origin: y = -ITEM_H shows row 1 in the center slot with
  // row 0 above and row 2 below. From there, cycling [-ITEM_H, -(L+1)*ITEM_H]
  // is seamless because both extremes display the same three rows.
  useEffect(() => {
    controls.set({ y: -ITEM_H });
  }, [controls]);

  const spin = async () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    abortRef.current = false;

    // reset to origin
    controls.set({ y: -ITEM_H });

    // Kick off seamless infinite roll (no await — it runs in the background).
    controls.start({
      y: -(L + 1) * ITEM_H,
      transition: { duration: 0.45, ease: "linear", repeat: Infinity, repeatType: "loop" },
    });

    // Let it spin a bit
    await new Promise((r) => setTimeout(r, 1100 + Math.random() * 400));
    if (abortRef.current) return;

    // Pick a final excusa distinct from the last one
    const last = history[0];
    let final = Math.floor(Math.random() * L);
    if (last !== undefined && final === last) final = (final + 1) % L;

    // Land: animate to the final row in the last repeat, slowing down.
    const targetRow = (REPEATS - 1) * L + final; // absolute index in strip
    await controls.start({
      y: -targetRow * ITEM_H,
      transition: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    });

    setResult(final);
    setHistory((h) => [final, ...h.filter((x) => x !== final)].slice(0, 4));
    setSpinning(false);
  };

  useEffect(() => () => { abortRef.current = true; }, []);

  const current = result !== null ? excusas[result] : null;

  return (
    <section id="excusas" className="relative overflow-hidden py-16 md:py-20 bg-crema">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle, #2A241F 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <Container className="relative">
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
              Girá la ruleta
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
              Contanos tu excusa.
              <br />
              <span className="text-tinta-suave">Tenemos respuesta para todas.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg text-tinta-suave pretty">
              Nueve excusas, barajadas. Cada tirada te da una — y una respuesta
              que no sermonea. Seguí hasta que se te acaben.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-stretch gap-6 md:mt-14 md:grid-cols-[1.05fr_1fr]">
          {/* Reel */}
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-borde bg-papel shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-borde px-5 py-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-coral-ink">
                  <motion.span
                    aria-hidden
                    animate={spinning ? { rotate: 360 } : { rotate: 0 }}
                    transition={{
                      duration: 0.9,
                      repeat: spinning ? Infinity : 0,
                      ease: "linear",
                    }}
                    className="inline-block text-coral"
                  >
                    ✦
                  </motion.span>
                  la excusa del momento
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-tinta-tenue">
                  {history.length}/{L}
                </span>
              </div>

              {/* Reel window: 3 rows visible */}
              <div
                className="relative overflow-hidden bg-papel"
                style={{ height: ITEM_H * 3 }}
              >
                {/* Top fade */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-papel to-transparent"
                />
                {/* Bottom fade */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-papel to-transparent"
                />
                {/* Center highlight band */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 border-y border-coral/35 bg-coral-soft/40"
                  style={{ height: ITEM_H }}
                />
                {/* Left/right tick indicators */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-3 top-1/2 z-20 h-0 w-0 -translate-y-1/2 border-y-[6px] border-l-[8px] border-y-transparent border-l-coral"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-1/2 z-20 h-0 w-0 -translate-y-1/2 border-y-[6px] border-r-[8px] border-y-transparent border-r-coral"
                />

                <motion.div animate={controls} initial={false}>
                  {strip.map((item, i) => (
                    <div
                      key={i}
                      style={{ height: ITEM_H }}
                      className="flex items-center justify-center px-8 text-center font-display text-lg font-black leading-tight text-tinta sm:text-xl"
                    >
                      «{item.e}»
                    </div>
                  ))}
                </motion.div>
              </div>

              {/* Action */}
              <div className="mt-auto border-t border-borde p-5">
                <button
                  onClick={spin}
                  disabled={spinning}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-tinta px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.18em] text-crema transition-all duration-200 hover:bg-coral-ink hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {spinning ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-spin" aria-hidden>
                        <path d="M21 12a9 9 0 1 1-6.2-8.55" strokeLinecap="round" />
                      </svg>
                      girando…
                    </>
                  ) : result === null ? (
                    <>
                      girá la ruleta
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M5 12h14" />
                        <path d="M13 6l6 6-6 6" />
                      </svg>
                    </>
                  ) : (
                    <>
                      otra excusa
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M21 12a9 9 0 1 1-3-7" />
                        <path d="M21 3v6h-6" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Response */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col rounded-xl border border-borde bg-papel shadow-sm">
              <div className="border-b border-borde px-5 py-3">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-salvia">
                  <span className="h-1.5 w-1.5 rounded-pill bg-salvia" />
                  respuesta de entrenemos
                </p>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {current ? (
                    <motion.p
                      key={`r-${result}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35 }}
                      className="font-display text-2xl font-black leading-snug text-tinta md:text-[1.65rem]"
                    >
                      {current.r}
                    </motion.p>
                  ) : (
                    <motion.p
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="font-display text-xl text-tinta-tenue md:text-2xl"
                    >
                      (acá aparece una respuesta honesta, sin sermón)
                    </motion.p>
                  )}
                </AnimatePresence>

                {history.length > 1 && (
                  <div className="mt-6 border-t border-borde pt-4 text-sm text-tinta-tenue">
                    <span className="font-semibold text-tinta-suave">Ya salieron: </span>
                    {history.slice(1).map((h, i) => (
                      <span key={i}>
                        {i > 0 && " · "}
                        <span className="italic">{excusas[h].e.replace(".", "")}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
