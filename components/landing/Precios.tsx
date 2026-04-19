import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const gratisFeat = [
  "3 sesiones por semana",
  "Primer programa del trayecto",
  "Check-in emocional básico",
  "Voz de identidad emergente",
  "Sistema de puntos y etapas",
];

const premiumFeat = [
  "Sesiones ilimitadas",
  "Todos los programas (desbloqueo por puntos)",
  "Check-in con historial y tendencias",
  "Voz personalizada con IA",
  "Chat y guía IA disponible 24/7",
  "Desafíos y contenido desbloqueado por etapa",
  "Biblioteca de técnica completa",
];

export function Precios() {
  return (
    <section id="precios" className="py-24 md:py-32">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
              Precios honestos
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
              Empieza gratis. Paga cuando lo sientas tuyo.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-lg text-tinta-suave pretty">
              Sin muros ni trampas. La versión gratuita es suficiente para
              validar si Entrenemos es para ti. El premium desbloquea el
              sistema completo cuando ya sabes que sí.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-6 items-stretch">
          {/* Gratis */}
          <Reveal delay={0}>
            <article className="h-full rounded-xl bg-papel border border-borde p-8 md:p-10 flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-2xl text-tinta">Gratis</h3>
                <span className="rounded-pill bg-lino px-3 py-1 text-xs font-semibold text-tinta">
                  Para empezar
                </span>
              </div>
              <p className="mt-2 text-sm text-tinta-suave">Para siempre. Sin tarjeta.</p>
              <p className="mt-6 font-display font-black text-d1 text-tinta">
                0 €<span className="text-lg text-tinta-tenue font-bold"> /mes</span>
              </p>
              <ul className="mt-8 space-y-3">
                {gratisFeat.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-base text-tinta">
                    <Tick />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Button href="#empezar" variant="secondary" size="lg" className="w-full">
                  Empezar gratis
                </Button>
              </div>
            </article>
          </Reveal>

          {/* Premium */}
          <Reveal delay={120}>
            <article className="relative h-full rounded-xl bg-tinta text-crema border border-tinta p-8 md:p-10 flex flex-col shadow-lg">
              <div
                aria-hidden
                className="absolute -top-3 right-8 rounded-pill bg-coral text-crema px-4 py-1.5 text-xs font-display font-black uppercase tracking-[0.14em] shadow-md"
              >
                Más elegido
              </div>

              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-2xl">Premium</h3>
                <span className="rounded-pill bg-crema/10 px-3 py-1 text-xs font-semibold">
                  Ahorra 20% anual
                </span>
              </div>
              <p className="mt-2 text-sm text-crema/70">
                Cancelas cuando quieras. En serio.
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <p className="font-display font-black text-d1">
                  9,99 €<span className="text-lg text-crema/70 font-bold"> /mes</span>
                </p>
              </div>
              <p className="text-sm text-crema/70 -mt-2">
                O 79,99 €/año · 6,66 €/mes
              </p>
              <ul className="mt-8 space-y-3">
                {premiumFeat.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-base">
                    <Tick light />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Button
                  href="#empezar"
                  variant="primary"
                  size="lg"
                  className="w-full !bg-coral !text-crema hover:!bg-coral-ink"
                >
                  Probar 7 días gratis
                </Button>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Tick({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`mt-1 inline-flex w-5 h-5 rounded-pill items-center justify-center shrink-0 ${
        light ? "bg-coral" : "bg-salvia"
      } text-crema`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12l5 5 9-11" />
      </svg>
    </span>
  );
}
