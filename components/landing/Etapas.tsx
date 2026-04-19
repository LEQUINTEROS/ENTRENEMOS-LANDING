import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const etapas = [
  {
    n: "01",
    titulo: "Empezando",
    sub: "Acabas de llegar",
    voz: "Hoy viniste. Eso ya es algo.",
    tono: "Tímida, cautelosa, esperanzada.",
    color: "bg-coral",
    textColor: "text-crema",
    pill: "bg-coral-soft text-coral-ink",
  },
  {
    n: "02",
    titulo: "Moviéndome",
    sub: "Hay algo de regularidad",
    voz: "Dos semanas. Mira tú.",
    tono: "Gana confianza, se sorprende.",
    color: "bg-arena",
    textColor: "text-tinta",
    pill: "bg-arena-soft text-tinta",
  },
  {
    n: "03",
    titulo: "Constante",
    sub: "Hay un hábito formado",
    voz: "Ya sabes que puedes. Hoy toca.",
    tono: "Firme, cálida, acompaña.",
    color: "bg-salvia",
    textColor: "text-crema",
    pill: "bg-salvia-soft text-tinta",
  },
  {
    n: "04",
    titulo: "Parte de mí",
    sub: "La identidad está formada",
    voz: "Vamos.",
    tono: "Mínima. Eres tú.",
    color: "bg-tinta",
    textColor: "text-crema",
    pill: "bg-lino text-tinta",
  },
];

export function Etapas() {
  return (
    <section id="identidad" className="py-24 md:py-32 bg-lino/40 border-y border-borde">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
              Las cuatro etapas
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
              La voz de tu nueva identidad <em className="text-coral-ink not-italic">evoluciona contigo</em>.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-lg text-tinta-suave pretty max-w-2xl">
              No es una mascota ni un coach. Es la proyección de quién estás
              empezando a ser. Al principio casi no se nota. Al final, ya eres tú.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20 relative">
          {/* connecting line */}
          <div
            aria-hidden
            className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-borde"
          />

          <ol className="grid md:grid-cols-4 gap-6 md:gap-4 relative">
            {etapas.map((e, i) => (
              <Reveal key={e.n} delay={i * 140} as="li" className="h-full">
                <div className="h-full rounded-xl bg-papel border border-borde p-6 md:p-7 transition-all duration-base ease-soft hover:shadow-md hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-14 h-14 rounded-pill ${e.color} ${e.textColor} font-display font-black text-xl grid place-items-center shadow-sm`}
                    >
                      {e.n}
                    </span>
                    <span className={`rounded-pill px-3 py-1 text-xs font-semibold ${e.pill}`}>
                      {e.sub}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display font-black text-2xl text-tinta">
                    {e.titulo}
                  </h3>
                  <div className="mt-4 rounded-md bg-crema px-4 py-3 border-l-[3px] border-coral">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-tinta-tenue font-semibold mb-0.5">
                      tu nueva identidad
                    </p>
                    <p className="font-display font-bold text-base text-tinta pretty">
                      {e.voz}
                    </p>
                  </div>
                  <p className="mt-4 text-sm text-tinta-suave italic pretty">
                    {e.tono}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
