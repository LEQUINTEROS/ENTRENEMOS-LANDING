import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const pilares = [
  {
    n: "01",
    titulo: "Decidimos por ti",
    desc:
      "No hay catálogo donde perderte. La app te asigna un trayecto personalizado según cómo te sientes y cuánto tiempo tienes. Solo aparece lo que toca hoy.",
    color: "bg-coral-soft",
    accent: "text-coral-ink",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 24h10l4-10 8 20 4-10h10" />
      </svg>
    ),
  },
  {
    n: "02",
    titulo: "Identidad emergente",
    desc:
      "Una voz interna que evoluciona contigo. Empieza tímida («Hoy viniste. Eso ya es algo.»), gana confianza y termina siendo tuya. No un antes/después físico — un antes/después de quién crees que eres.",
    color: "bg-salvia-soft",
    accent: "text-salvia",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 34c0-9 6-16 14-16s14 7 14 16" />
        <circle cx="24" cy="14" r="4" />
        <path d="M16 42h16" />
      </svg>
    ),
  },
  {
    n: "03",
    titulo: "Acumulación, nunca castigo",
    desc:
      "Todo lo que ganas es tuyo para siempre. Rachas de semanas, no de días. Sin puntos que se pierden. Sin días en rojo. Solo constancia que suma y nunca resta.",
    color: "bg-arena-soft",
    accent: "text-tinta",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 40V16" />
        <path d="M18 40V24" />
        <path d="M28 40V12" />
        <path d="M38 40V20" />
        <path d="M6 40h38" />
      </svg>
    ),
  },
];

export function Pilares() {
  return (
    <section id="como-funciona" className="py-24 md:py-32">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
              Cómo funciona
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
              Tres cosas que ninguna otra app hace.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-5 md:gap-6">
          {pilares.map((p, i) => (
            <Reveal key={p.n} delay={i * 120} className="h-full">
              <Card {...p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Card({
  n,
  titulo,
  desc,
  color,
  accent,
  icon,
}: {
  n: string;
  titulo: string;
  desc: string;
  color: string;
  accent: string;
  icon: ReactNode;
}) {
  return (
    <article className="group relative h-full rounded-xl bg-papel border border-borde p-7 md:p-8 transition-all duration-base ease-soft hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className={`w-14 h-14 rounded-lg ${color} flex items-center justify-center ${accent}`}>
          <div className="w-7 h-7">{icon}</div>
        </div>
        <span className="font-display font-black text-xl text-tinta-tenue/60">
          {n}
        </span>
      </div>
      <h3 className="mt-7 font-display font-black text-2xl md:text-3xl text-tinta balanced">
        {titulo}
      </h3>
      <p className="mt-3 text-base text-tinta-suave pretty">{desc}</p>
    </article>
  );
}
