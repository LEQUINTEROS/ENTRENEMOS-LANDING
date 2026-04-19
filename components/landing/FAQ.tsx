"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const faqs = [
  {
    q: "¿Necesito equipo o gimnasio?",
    a: "No. Todas las rutinas están diseñadas para hacerse en tu salón, sin material. Si en algún momento pedimos algo, es una silla o una toalla. Lo básico.",
  },
  {
    q: "¿Cuánto tiempo tengo que dedicarle?",
    a: "Eliges entre 10, 15 o 20 minutos por sesión, y entre 2 y 5 días a la semana. Si un día no llegas, no pasa nada — tu constancia se acumula por semanas, no por días.",
  },
  {
    q: "¿Y si ya intenté entrenar y lo dejé?",
    a: "Perfecto. Entrenemos está pensado para ti. Hay un perfil específico «Quiero volver a empezar» que ajusta la intensidad y el tono para los primeros días. Nada de promesas de transformación.",
  },
  {
    q: "¿Qué pasa si me salto una semana?",
    a: "Nada malo. No hay rachas que se rompan ni días en rojo. Tu etapa nunca baja, tus puntos no se pierden, tu identidad no desaparece — se pone en pausa. Cuando vuelves, seguimos.",
  },
  {
    q: "¿Puedo cancelar Premium cuando quiera?",
    a: "Sí, con un clic. Sin preguntas ni formularios de salida. Volverás a la versión gratis y conservarás todo tu progreso.",
  },
  {
    q: "¿Funciona en España / Argentina / México?",
    a: "Sí. La voz de la app se adapta a la conjugación y vocabulario de tu país. Lanzamos primero en España, con expansión simultánea a Argentina y México.",
  },
  {
    q: "¿Entrenas en vivo o en vídeo?",
    a: "Vídeos pregrabados por nuestro entrenador, con indicaciones claras y sin tecnicismos. Haces la sesión cuando te viene bien.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32 bg-papel border-y border-borde">
      <Container size="narrow">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
            Preguntas honestas
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
            Lo que probablemente estés pensando.
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-borde border-y border-borde">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-start gap-5 py-6 text-left group"
                aria-expanded={open === i}
              >
                <span className="font-display font-black text-tinta-tenue text-base pt-0.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="flex-1 font-display font-bold text-xl md:text-2xl text-tinta pretty">
                  {f.q}
                </h3>
                <span
                  className={`mt-1 shrink-0 w-8 h-8 rounded-pill border border-borde grid place-items-center text-tinta transition-transform duration-base ease-soft ${
                    open === i ? "rotate-45 bg-coral border-coral text-crema" : ""
                  }`}
                  aria-hidden
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
                </span>
              </button>
              <div
                className={`grid transition-all duration-base ease-soft ${
                  open === i
                    ? "grid-rows-[1fr] opacity-100 pb-6"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden pl-11 pr-14">
                  <p className="text-base md:text-lg text-tinta-suave pretty">{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
