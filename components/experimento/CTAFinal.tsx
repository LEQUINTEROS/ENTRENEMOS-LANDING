"use client";

import { motion } from "framer-motion";

export default function CTAFinal() {
  return (
    <section className="relative overflow-hidden bg-papel py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 140, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -right-24 h-[320px] w-[320px] rounded-full border border-borde"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
          className="absolute -top-12 -right-12 h-[220px] w-[220px] rounded-full border border-borde"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-2">
            <div className="sticky top-32 space-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-tinta-tenue">
              <div>Coda</div>
              <div className="mt-3 text-coral-ink">— fin del manifiesto</div>
            </div>
          </aside>

          <div className="col-span-12 md:col-span-10">
            <div className="max-w-2xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
                className="font-editorial text-[clamp(1.5rem,2.8vw,2.25rem)] font-medium leading-[1.2] tracking-tight text-tinta"
              >
                Leíste seis actos. Te quedaste.{" "}
                <span className="italic text-tinta-suave">
                  Esa ya es una señal.
                </span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="mt-6 font-sans text-base leading-relaxed text-tinta-suave"
              >
                Cuando Entrenemos abra, la primera semana va a ser suave.
                La siguiente también. Vas a notar algo distinto antes
                del primer mes — no en el espejo, en la voz con la que
                te nombrás. Ese es el único prometido de esta landing.
              </motion.p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              <Nota big="10" unit="min" small="es todo lo que pedimos un día de pereza" />
              <Nota big="0" unit="€" small="cuesta entrar a la lista de espera" />
              <Nota big="1" unit="correo" small="el día que abramos — nada más" />
            </div>

            <div className="mt-16 flex flex-wrap items-baseline justify-between gap-6 border-t border-borde pt-8">
              <p className="font-editorial text-sm italic text-tinta-suave">
                ¿Preferís la versión más seria?{" "}
                <a
                  href="/"
                  className="cursor-pointer underline decoration-coral decoration-2 underline-offset-4 transition-colors hover:text-tinta"
                >
                  volver al inicio formal
                </a>
                .
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-tinta-tenue">
                Entrenemos · Spring 2026 · N.º 01 — 06
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Nota({ big, unit, small }: { big: string; unit: string; small: string }) {
  return (
    <div className="border-t border-borde pt-4">
      <div className="flex items-baseline gap-1.5">
        <span className="font-editorial text-4xl font-medium text-tinta">{big}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-tinta-tenue">
          {unit}
        </span>
      </div>
      <p className="mt-2 font-sans text-xs leading-relaxed text-tinta-suave">{small}</p>
    </div>
  );
}
