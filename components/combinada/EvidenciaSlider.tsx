"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

// Curva aproximada basada en meta-análisis dose-response:
// Chastin et al., Sports Medicine (2019); Ekelund et al., BMJ (2019);
// Saint-Maurice et al., JAMA (2020). Reducción relativa de mortalidad
// por todas las causas según minutos/día de actividad moderada-vigorosa.
// Curva logarítmica con plateau; no es prescripción médica, sólo marco.
function riesgo(min: number) {
  if (min === 0) return 0;
  const max = 42; // plateau real ~35-45% según estudios
  const k = 0.055;
  return Math.round(max * (1 - Math.exp(-k * min)));
}

type Tier = { min: number; label: string; desc: string; color: string };
const tiers: Tier[] = [
  { min: 0, label: "Sedentario", desc: "Sin movimiento estructurado.", color: "text-tinta-tenue" },
  { min: 7, label: "Entrenemos mínimo", desc: "Un trayecto guiado. Ya sumás.", color: "text-coral-ink" },
  { min: 15, label: "Entrenemos habitual", desc: "Lo que la app te pide en un día tipo.", color: "text-coral-ink" },
  { min: 25, label: "Activo", desc: "Cerca del umbral de los grandes beneficios.", color: "text-salvia" },
  { min: 45, label: "Muy activo", desc: "Todo el beneficio posible. Sin obsesión.", color: "text-salvia" },
];

function currentTier(min: number): Tier {
  return [...tiers].reverse().find((t) => min >= t.min) ?? tiers[0];
}

export function EvidenciaSlider() {
  const [min, setMin] = useState(10);
  const red = useMemo(() => riesgo(min), [min]);
  const tier = useMemo(() => currentTier(min), [min]);

  return (
    <section id="dosis" className="py-16 md:py-20 bg-tinta text-crema">
      <Container>
        <div className="grid items-start gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-arena">
                La dosis justa
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 font-display font-black text-d2 md:text-d1 text-crema balanced">
                ¿Cuánto necesitás de verdad?
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-lg text-crema/70 pretty">
                Movelo. La curva no es lineal: el salto más grande en salud
                ocurre entre cero y los primeros diez minutos. Todo lo que
                venga después es bonificación.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 max-w-md text-sm text-crema/50 pretty">
                Curva aproximada basada en meta-análisis dose-response:
                <span className="italic">
                  {" "}Chastin et al., Sports Medicine (2019); Ekelund et al., BMJ (2019);
                  Saint-Maurice et al., JAMA (2020).
                </span>
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={100}>
              <div className="rounded-2xl border border-crema/10 bg-crema/[0.03] p-6 backdrop-blur md:p-10">
                {/* Big number */}
                <div className="flex items-baseline gap-3">
                  <motion.span
                    key={red}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-display font-black text-[clamp(4rem,12vw,8rem)] leading-none text-coral"
                  >
                    {red}
                    <span className="text-3xl md:text-5xl text-crema/40">%</span>
                  </motion.span>
                </div>
                <p className="mt-2 font-display text-lg text-crema/80 md:text-xl">
                  Reducción relativa del riesgo de mortalidad por todas las causas
                </p>
                <p className="mt-1 text-sm text-crema/40">
                  comparado con sedentarismo total · máximo realista ≈ 42%
                </p>

                {/* Slider */}
                <div className="mt-10">
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="dosis-slider"
                      className="font-display text-base font-bold text-crema"
                    >
                      {min} min/día
                    </label>
                    <span className={`font-display text-sm font-bold ${tier.color}`}>
                      {tier.label}
                    </span>
                  </div>

                  <input
                    id="dosis-slider"
                    type="range"
                    min={0}
                    max={60}
                    step={1}
                    value={min}
                    onChange={(e) => setMin(parseInt(e.target.value, 10))}
                    className="dosis-slider mt-3 w-full cursor-pointer"
                    aria-valuemin={0}
                    aria-valuemax={60}
                    aria-valuenow={min}
                  />

                  <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-crema/40">
                    <span>0</span>
                    <span>15</span>
                    <span>30</span>
                    <span>45</span>
                    <span>60</span>
                  </div>

                  <p className="mt-6 text-sm text-crema/70 pretty">{tier.desc}</p>
                </div>

                {/* Preset chips */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {tiers.map((t) => (
                    <button
                      key={t.min}
                      onClick={() => setMin(t.min)}
                      className={`cursor-pointer rounded-pill border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                        min === t.min
                          ? "border-coral bg-coral text-crema"
                          : "border-crema/20 bg-transparent text-crema/60 hover:border-crema/40 hover:text-crema"
                      }`}
                    >
                      {t.min} min · {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>

      <style jsx>{`
        .dosis-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          background: linear-gradient(
            to right,
            #E87354 0%,
            #E87354 ${((min - 0) / 60) * 100}%,
            rgba(248, 240, 227, 0.15) ${((min - 0) / 60) * 100}%,
            rgba(248, 240, 227, 0.15) 100%
          );
          border-radius: 9999px;
          outline: none;
        }
        .dosis-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 9999px;
          background: #F8F0E3;
          border: 3px solid #E87354;
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .dosis-slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        .dosis-slider::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 9999px;
          background: #F8F0E3;
          border: 3px solid #E87354;
          cursor: pointer;
        }
      `}</style>
    </section>
  );
}
