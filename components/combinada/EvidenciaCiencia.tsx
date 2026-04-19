"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type Evidencia = {
  n: string;
  titular: string;
  contra: string;
  dato: string;
  explicacion: string;
  cita: string;
  color: "coral" | "salvia" | "arena";
};

const evidencias: Evidencia[] = [
  {
    n: "01",
    titular: "Diez minutos cuentan",
    contra: "El mito del «si no son 30 minutos, no sirve»",
    dato: "≥ 0",
    explicacion:
      "En 2020 la Organización Mundial de la Salud eliminó el requisito de bouts mínimos de 10 minutos. Cualquier movimiento acumulado durante el día reduce mortalidad. «Every move counts» es literal.",
    cita: "Bull et al., British Journal of Sports Medicine, 2020.",
    color: "coral",
  },
  {
    n: "02",
    titular: "66 días, no 21",
    contra: "El mito de los 21 días para formar un hábito",
    dato: "18–254",
    explicacion:
      "El estudio más riguroso sobre formación de hábitos encontró una media de 66 días, con rango entre 18 y 254 según persona y conducta. Y lo más importante: saltarse un día no retrasa ni rompe el proceso.",
    cita: "Lally et al., European Journal of Social Psychology, 2010.",
    color: "salvia",
  },
  {
    n: "03",
    titular: "Identidad antes que fuerza de voluntad",
    contra: "El mito de la disciplina como motor",
    dato: "ser > hacer",
    explicacion:
      "Los hábitos no se forman por willpower — se forman por repetición en contexto. Quienes se identifican como «alguien que se mueve» sostienen la conducta mucho más que quienes persiguen un resultado corporal.",
    cita: "Wood & Rünger, Annual Review of Psychology, 2016. BJ Fogg, Tiny Habits, 2019.",
    color: "arena",
  },
];

const accent = {
  coral: { bg: "bg-coral-soft", text: "text-coral-ink", dot: "bg-coral" },
  salvia: { bg: "bg-salvia-soft", text: "text-salvia", dot: "bg-salvia" },
  arena: { bg: "bg-arena-soft", text: "text-tinta", dot: "bg-arena" },
};

export function EvidenciaCiencia() {
  return (
    <section id="ciencia" className="relative overflow-hidden py-16 md:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-0 h-[400px] w-[400px] rounded-pill bg-salvia-soft blur-3xl opacity-40"
      />

      <Container className="relative">
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
              La ciencia, sin marketing
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
              Tres cosas que la investigación sí sostiene.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg text-tinta-suave pretty">
              Nada de broscience. Nada de «un estudio reciente demostró».
              Solo tres hallazgos con papel, revista y año — que coinciden
              con lo que ya sabías por dentro.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3 md:gap-6">
          {evidencias.map((e, i) => (
            <Reveal key={e.n} delay={i * 120}>
              <Card e={e} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Card({ e }: { e: Evidencia }) {
  const a = accent[e.color];
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
      className="group relative flex h-full flex-col rounded-xl border border-borde bg-papel p-7 shadow-sm md:p-8"
    >
      <div className="flex items-start justify-between">
        <div
          className={`flex h-14 items-center rounded-lg ${a.bg} px-4 font-display text-2xl font-black ${a.text}`}
        >
          {e.dato}
        </div>
        <span className="font-display text-xl font-black text-tinta-tenue/50">
          {e.n}
        </span>
      </div>

      <h3 className="mt-6 font-display text-2xl font-black text-tinta md:text-[1.7rem] balanced">
        {e.titular}
      </h3>

      <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-tinta-tenue line-through decoration-coral decoration-2">
        {e.contra}
      </p>

      <p className="mt-4 flex-1 text-base text-tinta-suave pretty">
        {e.explicacion}
      </p>

      <div className="mt-6 flex items-start gap-2 border-t border-borde pt-4">
        <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-pill ${a.dot}`} />
        <p className="text-xs italic text-tinta-tenue pretty">{e.cita}</p>
      </div>
    </motion.article>
  );
}
