import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const estados = [
  { label: "Bien", color: "bg-salvia", text: "text-crema" },
  { label: "Tranqui", color: "bg-lino border border-borde", text: "text-tinta" },
  { label: "Meh", color: "bg-arena", text: "text-tinta" },
  { label: "Cansada", color: "bg-tierra", text: "text-crema" },
  { label: "Mal día", color: "bg-gris", text: "text-crema" },
];

export function CheckIn() {
  return (
    <section className="py-24 md:py-32 bg-papel border-y border-borde">
      <Container>
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
                Check-in emocional
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
                No medimos calorías.
                <br />
                <span className="text-coral-ink">Medimos bienestar.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 text-lg text-tinta-suave pretty max-w-lg">
                Antes y después de cada sesión te preguntamos cómo te sientes.
                Con el tiempo ves la relación entre movimiento y estado de
                ánimo. Tu propio gráfico de cuidado.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-4 text-base text-tinta-tenue italic">
                «Ayer fue un día difícil. Hoy estás aquí. Eso cuenta.»
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-6">
            <Reveal delay={140}>
              <div className="relative rounded-xl bg-crema border border-borde p-7 md:p-9 shadow-md">
                <p className="text-xs uppercase tracking-[0.14em] text-tinta-tenue font-semibold">
                  ¿Cómo te has sentido hoy?
                </p>
                <h3 className="mt-3 font-display font-black text-2xl text-tinta">
                  15 minutos de movilidad suave
                </h3>

                <div className="mt-7 flex flex-wrap gap-2.5">
                  {estados.map((e, i) => (
                    <button
                      key={e.label}
                      className={`group rounded-pill ${e.color} ${e.text} px-5 py-3 font-display font-bold text-base transition-all duration-base ease-soft hover:-translate-y-0.5 hover:shadow-sm ${
                        i === 0 ? "ring-2 ring-coral ring-offset-2 ring-offset-crema" : ""
                      }`}
                      type="button"
                      aria-pressed={i === 0}
                    >
                      {e.label}
                    </button>
                  ))}
                </div>

                <div className="mt-8 rounded-lg bg-papel px-4 py-3 border-l-[3px] border-salvia">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-tinta-tenue font-semibold mb-0.5">
                    tu nueva identidad
                  </p>
                  <p className="font-display font-bold text-tinta">
                    Otro día que elegiste cuidarte.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-sm">
                  <span className="text-tinta-tenue">Puntos de hoy</span>
                  <span className="font-display font-black text-2xl text-coral-ink">
                    +30
                  </span>
                </div>

                {/* decorative corner */}
                <div
                  aria-hidden
                  className="absolute -top-6 -right-6 w-20 h-20 rounded-pill bg-arena-soft blur-xl"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
