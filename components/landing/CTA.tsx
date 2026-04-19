import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section id="empezar" className="relative py-24 md:py-36 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-coral/95 via-coral to-tierra"
      />
      <div
        aria-hidden
        className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-pill bg-arena/40 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-32 w-[520px] h-[520px] rounded-pill bg-salvia/40 blur-3xl"
      />

      <Container className="relative">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-crema/80">
              Empieza donde estás
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 font-display font-black text-d2 md:text-d3 text-crema balanced">
              Porque moverte 10 minutos
              <br />
              <span className="text-arena-soft">también cuenta.</span>
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-8 text-xl md:text-2xl text-crema/85 pretty max-w-2xl mx-auto">
              Descarga la app, responde seis preguntas y empieza tu primer
              trayecto. Lo que tarda prepararse un café.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                href="#"
                size="lg"
                className="!bg-crema !text-tinta hover:!bg-papel"
              >
                Descargar para iOS
              </Button>
              <Button
                href="#"
                size="lg"
                variant="ghost"
                className="!text-crema !border !border-crema/40 hover:!bg-crema/10"
              >
                Descargar para Android
              </Button>
            </div>
          </Reveal>
          <Reveal delay={340}>
            <p className="mt-6 text-sm text-crema/70">
              Gratis. Sin tarjeta. Cancelas con un clic si pagas Premium.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
