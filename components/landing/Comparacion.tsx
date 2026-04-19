import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const rows = [
  { us: "Reconexión con tu cuerpo", them: "Rendimiento físico" },
  { us: "Proceso y constancia", them: "Resultados y transformación" },
  { us: "«Soy alguien que se mueve»", them: "«Quiero ese cuerpo»" },
  { us: "Sesiones de 10 a 20 minutos", them: "Entrenamientos de 30 a 60 min" },
  { us: "Seguimiento emocional", them: "Calorías y peso" },
  { us: "Lenguaje honesto y cálido", them: "Lenguaje de alto rendimiento" },
  { us: "Celebra la acumulación", them: "Rachas que se rompen" },
];

export function Comparacion() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="grid md:grid-cols-12 gap-10 items-end mb-14">
          <div className="md:col-span-6">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
                Qué hacemos distinto
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
                No competimos con Nike. Competimos con su narrativa.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-6">
            <Reveal delay={160}>
              <p className="text-lg text-tinta-suave pretty">
                Las grandes apps del fitness hablan un idioma que excluye a la
                mayoría. Entrenemos ocupa el espacio vacío: lenguaje real aplicado
                al movimiento cotidiano.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="overflow-hidden rounded-xl border border-borde bg-papel">
            <div className="grid grid-cols-2 bg-crema border-b border-borde">
              <div className="px-6 py-5 font-display font-black text-lg text-tinta flex items-center gap-3">
                <span className="inline-block w-2 h-2 rounded-pill bg-coral" />
                Entrenemos
              </div>
              <div className="px-6 py-5 font-display font-black text-lg text-tinta-tenue flex items-center gap-3 border-l border-borde">
                <span className="inline-block w-2 h-2 rounded-pill bg-borde" />
                Apps convencionales
              </div>
            </div>
            {rows.map((r, i) => (
              <div
                key={r.us}
                className={`grid grid-cols-2 ${
                  i % 2 === 0 ? "bg-papel" : "bg-crema/60"
                }`}
              >
                <div className="px-6 py-5 text-tinta font-semibold pretty">
                  {r.us}
                </div>
                <div className="px-6 py-5 text-tinta-tenue line-through decoration-borde decoration-2 pretty border-l border-borde">
                  {r.them}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
