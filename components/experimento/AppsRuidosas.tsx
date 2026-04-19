"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const notifs = [
  { t: "FITMAX PRO", m: "¡ROMPISTE TU RACHA DE 47 DÍAS! 🔥", tone: "red" },
  { t: "CALORIE KING", m: "Te faltan 680 kcal por quemar hoy", tone: "orange" },
  { t: "SHRED NOW", m: "Tu ‘antes y después’ empieza YA", tone: "red" },
  { t: "BURN LEGEND", m: "Sofia (+47kg) lo logró. ¿y tú?", tone: "orange" },
  { t: "APEX FIT", m: "Has perdido 0,00% de grasa esta semana", tone: "red" },
  { t: "GLUTE MAX 9000", m: "El verano llega en 93 días 👙", tone: "orange" },
  { t: "PUSH HARDER", m: "No puedes parar ahora. Lo sabes.", tone: "red" },
  { t: "GAINS TRACKER", m: "Tu streak está en peligro. QUEMA ALGO.", tone: "red" },
];

export default function AppsRuidosas() {
  const [hovering, setHovering] = useState<"ruido" | "calma" | null>(null);
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="ruido" ref={sectionRef} className="relative overflow-hidden bg-tinta py-32 text-crema">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-coral">
          un experimento
        </div>
        <h2 className="font-display text-4xl font-black leading-tight sm:text-6xl">
          Pasá el cursor por cada teléfono.
        </h2>
        <p className="mt-4 max-w-2xl font-display text-xl text-crema/60">
          Uno grita. El otro respira. Los dos son apps de entrenamiento.
        </p>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {/* Ruidoso */}
          <div
            onMouseEnter={() => setHovering("ruido")}
            onMouseLeave={() => setHovering(null)}
            className="group relative"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-crema/40">
                otras apps
              </span>
              <span className="rounded-full bg-red-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-red-400">
                alto volumen
              </span>
            </div>
            <PhoneShell tone="ruido" hovering={hovering === "ruido" || reduce === true}>
              <div className="relative h-full w-full bg-gradient-to-br from-red-950 via-red-900 to-orange-950">
                <motion.div
                  animate={hovering === "ruido" ? { opacity: [1, 0.85, 1] } : { opacity: 1 }}
                  transition={{ duration: 0.4, repeat: Infinity }}
                  className="px-5 pt-10 text-center text-xs font-bold uppercase tracking-widest text-red-300"
                >
                  ⚡ modo warrior ⚡
                </motion.div>
                <div className="mt-4 px-5">
                  <div className="font-display text-3xl font-black text-white">DÍA 47</div>
                  <div className="text-[11px] font-bold uppercase tracking-wide text-red-400">
                    racha activa · NO PARES
                  </div>
                </div>
                <div className="mt-4 flex gap-2 px-5">
                  <div className="flex-1 rounded-lg bg-red-500/30 p-2 text-center text-[10px] font-bold uppercase text-red-200">
                    680 kcal restantes
                  </div>
                  <div className="flex-1 rounded-lg bg-orange-500/30 p-2 text-center text-[10px] font-bold uppercase text-orange-200">
                    meta: -12kg
                  </div>
                </div>
                <div className="absolute inset-x-3 bottom-3 space-y-2">
                  {notifs.slice(0, 6).map((n, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: 300, opacity: 0 }}
                      animate={
                        hovering === "ruido"
                          ? { x: [300, 0, 0, -300], opacity: [0, 1, 1, 0] }
                          : { x: 300, opacity: 0 }
                      }
                      transition={{
                        duration: 2.2,
                        times: [0, 0.15, 0.75, 1],
                        delay: i * 0.25,
                        repeat: hovering === "ruido" ? Infinity : 0,
                        repeatDelay: 0.5,
                      }}
                      className={`rounded-lg p-2 text-[10px] backdrop-blur-md ${
                        n.tone === "red"
                          ? "bg-red-500/90 text-white"
                          : "bg-orange-500/90 text-white"
                      }`}
                    >
                      <div className="font-bold uppercase tracking-wider">{n.t}</div>
                      <div className="leading-tight">{n.m}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </PhoneShell>
            <ul className="mt-6 space-y-2 text-sm text-crema/60">
              <li className="flex items-start gap-2">
                <span className="text-red-400">✕</span> Rachas que castigan un día malo
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400">✕</span> Antes/después que miden el cuerpo
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400">✕</span> Notificaciones con emojis de fuego
              </li>
            </ul>
          </div>

          {/* Calmado */}
          <div
            onMouseEnter={() => setHovering("calma")}
            onMouseLeave={() => setHovering(null)}
            className="group relative"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-salvia">
                entrenemos
              </span>
              <span className="rounded-full bg-salvia/20 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-salvia">
                respira
              </span>
            </div>
            <PhoneShell tone="calma" hovering={hovering === "calma"}>
              <div className="relative h-full w-full bg-papel">
                <div className="px-5 pt-10">
                  <div className="text-[10px] uppercase tracking-widest text-tinta-tenue">
                    martes, 18 abril
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-tinta">
                    Hola, María
                  </div>
                </div>
                <div className="mt-6 px-5">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-tinta-tenue">
                    <span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    {[1,1,1,0,0,0,0].map((v, i) => (
                      <motion.div
                        key={i}
                        animate={
                          hovering === "calma"
                            ? { scale: [1, 1.15, 1] }
                            : { scale: 1 }
                        }
                        transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
                        className={`h-6 w-6 rounded-full ${
                          v ? "bg-coral" : "border-2 border-borde"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-6 mx-5 rounded-2xl border border-borde bg-crema/50 p-3">
                  <div className="text-[9px] font-bold uppercase tracking-widest text-coral-ink">
                    tu nueva identidad
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-tinta">
                    Dos días. Mira tú.
                  </div>
                </div>
                <motion.div
                  animate={
                    hovering === "calma"
                      ? { y: [0, -2, 0] }
                      : { y: 0 }
                  }
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="mt-4 mx-5 rounded-2xl bg-tinta p-3 text-crema"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[9px] uppercase tracking-widest text-crema/50">
                        rutina 3 de 6
                      </div>
                      <div className="mt-0.5 font-display text-sm font-bold">Cuerpo despierto</div>
                      <div className="mt-0.5 text-[10px] text-crema/60">15 min · movilidad</div>
                    </div>
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-coral text-[10px]">
                      ▶
                    </div>
                  </div>
                </motion.div>
                <div className="absolute inset-x-5 bottom-16">
                  <div className="text-[9px] uppercase tracking-widest text-tinta-tenue">
                    progreso
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-lino">
                    <motion.div
                      animate={hovering === "calma" ? { width: ["58%", "62%", "58%"] } : { width: "62%" }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full rounded-full bg-salvia"
                    />
                  </div>
                </div>
              </div>
            </PhoneShell>
            <ul className="mt-6 space-y-2 text-sm text-crema/80">
              <li className="flex items-start gap-2">
                <span className="text-salvia">✓</span> Acumulación: lo que ganás, tuyo para siempre
              </li>
              <li className="flex items-start gap-2">
                <span className="text-salvia">✓</span> Voz que evoluciona contigo
              </li>
              <li className="flex items-start gap-2">
                <span className="text-salvia">✓</span> Silencio cuando toca silencio
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Shake keyframes */}
      <style jsx>{`
        @keyframes shake-hard {
          0%, 100% { transform: translate(0, 0) rotate(0); }
          10% { transform: translate(-3px, 2px) rotate(-1deg); }
          20% { transform: translate(3px, -2px) rotate(1deg); }
          30% { transform: translate(-3px, -2px) rotate(-1deg); }
          40% { transform: translate(3px, 2px) rotate(1deg); }
          50% { transform: translate(-3px, 2px) rotate(-0.5deg); }
          60% { transform: translate(3px, -2px) rotate(0.5deg); }
          70% { transform: translate(-2px, 1px) rotate(-1deg); }
          80% { transform: translate(2px, -1px) rotate(1deg); }
          90% { transform: translate(-1px, 1px) rotate(0); }
        }
      `}</style>
    </section>
  );
}

function PhoneShell({
  children,
  tone,
  hovering,
}: {
  children: React.ReactNode;
  tone: "ruido" | "calma";
  hovering: boolean;
}) {
  return (
    <motion.div
      animate={
        tone === "ruido" && hovering
          ? { rotate: [0, -0.8, 0.8, -0.8, 0], x: [0, -2, 2, -2, 0] }
          : { rotate: 0, x: 0 }
      }
      transition={{ duration: 0.25, repeat: tone === "ruido" && hovering ? Infinity : 0 }}
      whileHover={{ y: -4 }}
      className="relative mx-auto aspect-[9/19.5] w-full max-w-[280px] rounded-[42px] border-[10px] border-neutral-900 bg-neutral-900 shadow-2xl"
    >
      <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-neutral-900" />
      <div className="h-full w-full overflow-hidden rounded-[32px]">{children}</div>
    </motion.div>
  );
}
