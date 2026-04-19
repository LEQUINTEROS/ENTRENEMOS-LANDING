"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const items = [
  "Antes y después",
  "No pain, no gain",
  "Transformaciones de 90 días",
  "Culpa por saltarte un día",
  "Rachas que se rompen",
  "Calorías como moneda moral",
  "«Bikini body» en ningún idioma",
  "Motivación gritada a las seis",
  "Métricas que te reducen a un número",
  "Playlists de trap motivacional",
];

export default function NoEncontrar() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section id="fuera" ref={ref} className="relative overflow-hidden bg-crema py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-2">
            <div className="sticky top-32 space-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-tinta-tenue">
              <div>N.º 04</div>
              <div className="mt-3 text-coral-ink">— fuera</div>
            </div>
          </aside>

          <div className="col-span-12 md:col-span-10">
            <h2 className="font-editorial text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-tight text-tinta">
              Lo que <span className="italic text-coral-ink">no</span> vas a
              <br />
              <span className="italic text-tinta-suave">encontrar acá.</span>
            </h2>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-tinta-suave">
              Cada ítem se tacha a medida que pasa el scroll. Un inventario
              honesto de lo que elegimos dejar fuera.
            </p>

            <ul className="mt-14 divide-y divide-borde border-y border-borde">
              {items.map((label, i) => (
                <Row key={i} label={label} index={i} progress={scrollYProgress} total={items.length} />
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7 }}
              className="mt-14 max-w-2xl font-editorial text-xl font-medium italic leading-snug text-tinta md:text-2xl"
            >
              ¿Qué queda entonces?{" "}
              <span className="not-italic">Vos, moviéndote un poco, hoy.</span>{" "}
              Eso ya es la cosa.
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  label,
  index,
  progress,
  total,
}: {
  label: string;
  index: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  total: number;
}) {
  const start = 0.15 + (index / total) * 0.55;
  const end = start + 0.05;
  const lineScale = useTransform(progress, [start, end], [0, 1]);
  const textOpacity = useTransform(progress, [start, end], [1, 0.35]);
  const translateX = useTransform(progress, [start, end], [0, -6]);

  return (
    <motion.li
      style={{ opacity: textOpacity, x: translateX }}
      className="group relative flex items-center justify-between py-5"
    >
      <div className="flex items-baseline gap-5">
        <span className="w-8 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-tinta-tenue">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="relative font-editorial text-xl leading-snug text-tinta md:text-2xl">
          {label}
          <motion.span
            style={{ scaleX: lineScale, originX: 0 }}
            className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-coral"
          />
        </span>
      </div>
      <motion.span
        style={{ opacity: lineScale }}
        className="hidden font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-coral-ink md:inline"
      >
        fuera
      </motion.span>
    </motion.li>
  );
}
