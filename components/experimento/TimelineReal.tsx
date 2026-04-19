"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const hitos = [
  {
    t: "Día 1",
    m: "Hacés diez minutos. Nada cambia por fuera.",
    sub: "Pero hay un archivo nuevo. Se llama «lo intenté».",
    tone: "coral",
  },
  {
    t: "Día 3",
    m: "Pensás: «esto es demasiado poco».",
    sub: "La app te dice que así se empieza. Le creés a medias.",
    tone: "coral",
  },
  {
    t: "Semana 2",
    m: "Un día tenés pereza. La app baja el volumen.",
    sub: "Hacés cuatro minutos. Cuenta igual. Primera grieta en la vieja lógica del todo-o-nada.",
    tone: "arena",
  },
  {
    t: "Semana 4",
    m: "Te descubrís pensando en moverte sin planearlo.",
    sub: "Raro. Es la primera vez que la idea aparece sin que la invoque una culpa.",
    tone: "arena",
  },
  {
    t: "Semana 6",
    m: "Un día malo. Lo saltás. La racha sigue.",
    sub: "Nada se perdió. Acumulación, no castigo. Entendés la diferencia por dentro.",
    tone: "salvia",
  },
  {
    t: "Mes 3",
    m: "Te movés porque querés. No porque deberías.",
    sub: "El verbo cambió sin que lo notaras. La obligación ya era otra cosa.",
    tone: "salvia",
  },
  {
    t: "Mes 6",
    m: "La voz de la app dice: «ya sos esto».",
    sub: "Y no lo cuestionás. Porque por dentro hace rato que lo sabías.",
    tone: "tinta",
  },
];

export default function TimelineReal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="tiempo" ref={ref} className="relative overflow-hidden bg-tinta py-24 text-crema md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-12 gap-6">
          <aside className="col-span-12 md:col-span-2">
            <div className="sticky top-32 space-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-crema/40">
              <div>N.º 05</div>
              <div className="mt-3 text-arena">— identidad en el tiempo</div>
            </div>
          </aside>

          <div className="col-span-12 md:col-span-10">
            <h2 className="font-editorial text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.05] tracking-tight">
              No transformación.
              <br />
              <span className="italic text-crema/55">Sólo días que se acumulan.</span>
            </h2>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-crema/60">
              Seis meses de la vida de alguien como vos.
              Sin montaje de antes/después — porque el cambio real
              no es en el espejo, es en cómo te nombrás.
            </p>

            <div className="relative mt-20 pl-8 md:pl-14">
              <div className="absolute left-[6px] top-0 bottom-0 w-px bg-crema/10 md:left-[22px]" />
              <motion.div
                style={{ scaleY: lineScale, originY: 0 }}
                className="absolute left-[6px] top-0 bottom-0 w-px bg-gradient-to-b from-coral via-arena to-salvia md:left-[22px]"
              />

              <ul className="space-y-14">
                {hitos.map((h, i) => (
                  <Hito key={i} {...h} index={i} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Hito({
  t,
  m,
  sub,
  tone,
  index,
}: {
  t: string;
  m: string;
  sub: string;
  tone: string;
  index: number;
}) {
  const dotColor =
    tone === "coral"
      ? "bg-coral"
      : tone === "arena"
      ? "bg-arena"
      : tone === "salvia"
      ? "bg-salvia"
      : "bg-crema";
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, delay: 0.04 * (index % 3) }}
      className="relative"
    >
      <div
        className={`absolute -left-[26px] top-2 h-2.5 w-2.5 rounded-full ${dotColor} ring-[3px] ring-tinta md:-left-[51px] md:h-3 md:w-3`}
      />
      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-crema/40">
        {t}
      </div>
      <p className="mt-2 font-editorial text-xl font-medium leading-snug text-crema md:text-2xl">
        {m}
      </p>
      <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-crema/55 md:text-base">
        {sub}
      </p>
    </motion.li>
  );
}
