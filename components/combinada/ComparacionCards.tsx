"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type Card = {
  n: string;
  eje: string;
  nosotros: string;
  nosotrosDetalle: string;
  ellos: string;
  ellosDetalle: string;
};

const cards: Card[] = [
  {
    n: "01",
    eje: "La voz que te habla",
    nosotros: "«Hoy viniste. Eso ya es algo.»",
    nosotrosDetalle:
      "Una voz que empieza tímida y evoluciona contigo. Sabe dónde estás.",
    ellos: "¡VAMOS CAMPEÓN! RUMBO A LOS 30 DÍAS 💪🔥",
    ellosDetalle:
      "La misma voz gritona para todos, todos los días. Fuegos y músculos.",
  },
  {
    n: "02",
    eje: "Qué pasa si faltás un día",
    nosotros: "Nada. La racha sigue.",
    nosotrosDetalle:
      "Acumulación, nunca castigo. La ciencia dice que saltar un día no rompe el hábito.",
    ellos: "«Tu racha de 14 días está en riesgo.»",
    ellosDetalle:
      "Castigo moral disfrazado de gamification. Fabrica ansiedad para retenerte.",
  },
  {
    n: "03",
    eje: "Duración mínima aceptable",
    nosotros: "10 minutos. O menos.",
    nosotrosDetalle:
      "La OMS eliminó el mínimo de 10 min en 2020: cualquier movimiento cuenta.",
    ellos: "45 minutos de HIIT 5 veces por semana",
    ellosDetalle:
      "Protocolos pensados para gente que ya se define como deportista.",
  },
  {
    n: "04",
    eje: "A qué te llevan",
    nosotros: "A ser alguien que se mueve",
    nosotrosDetalle:
      "Identidad antes que resultado. La habilidad se sigue. El cuerpo también.",
    ellos: "A transformar tu cuerpo en 30 días",
    ellosDetalle:
      "Promesa imposible. Si no la cumplen, se evaporan. La mayoría no vuelve.",
  },
  {
    n: "05",
    eje: "Lo que miden",
    nosotros: "Días que se acumulan",
    nosotrosDetalle:
      "Unidad = presencia. Cada día que apareciste cuenta para siempre.",
    ellos: "Calorías, peso, porcentaje graso",
    ellosDetalle:
      "Métricas corporales convertidas en moneda moral. Volvés a tu balanza.",
  },
  {
    n: "06",
    eje: "La promesa de fondo",
    nosotros: "No prometemos transformación",
    nosotrosDetalle:
      "Prometemos que vas a notar algo raro antes del mes. No en el espejo — en la voz con la que te nombrás.",
    ellos: "«Cambiá tu vida en 8 semanas»",
    ellosDetalle:
      "La misma promesa que llevás escuchando 20 años. La creés cada enero.",
  },
];

export function ComparacionCards() {
  return (
    <section id="comparacion" className="py-16 md:py-20 bg-papel">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
              Nosotros vs. las otras apps
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
              Seis diferencias que se notan en la primera semana.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg text-tinta-suave pretty">
              Pasá el mouse por cada carta. De un lado lo que vas a leer en
              Entrenemos. Del otro, lo que vienen diciéndote hace veinte años.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.n} delay={i * 80}>
              <FlipCard card={c} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FlipCard({ card }: { card: Card }) {
  return (
    <div className="group relative h-[340px] w-full cursor-pointer [perspective:1400px]">
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        initial={false}
        whileHover={{ rotateY: 180 }}
        transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
      >
        {/* Front — nosotros */}
        <article className="absolute inset-0 flex flex-col justify-between rounded-xl border border-borde bg-crema p-7 shadow-sm [backface-visibility:hidden] md:p-8">
          <div className="flex items-start justify-between">
            <span className="inline-flex items-center gap-2 rounded-pill bg-coral-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-coral-ink">
              <span className="h-1.5 w-1.5 rounded-pill bg-coral" />
              Entrenemos
            </span>
            <span className="font-display text-xl font-black text-tinta-tenue/50">
              {card.n}
            </span>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tinta-tenue">
              {card.eje}
            </p>
            <p className="mt-3 font-display text-2xl font-black leading-[1.1] text-tinta md:text-[1.65rem]">
              {card.nosotros}
            </p>
            <p className="mt-3 text-sm text-tinta-suave pretty">
              {card.nosotrosDetalle}
            </p>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-tinta-tenue">
            ↔ pasá el mouse
          </p>
        </article>

        {/* Back — ellos */}
        <article className="absolute inset-0 flex flex-col justify-between rounded-xl border border-borde bg-tinta p-7 text-crema shadow-sm [backface-visibility:hidden] [transform:rotateY(180deg)] md:p-8">
          <div className="flex items-start justify-between">
            <span className="inline-flex items-center gap-2 rounded-pill bg-crema/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-crema/70">
              <span className="h-1.5 w-1.5 rounded-pill bg-crema/50" />
              Otras apps
            </span>
            <span className="font-display text-xl font-black text-crema/30">
              {card.n}
            </span>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-crema/50">
              {card.eje}
            </p>
            <p className="mt-3 font-display text-2xl font-black leading-[1.1] text-crema line-through decoration-coral decoration-[3px] md:text-[1.65rem]">
              {card.ellos}
            </p>
            <p className="mt-3 text-sm text-crema/70 pretty">{card.ellosDetalle}</p>
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-crema/40">
            ← volvé al lado bueno
          </p>
        </article>
      </motion.div>
    </div>
  );
}
