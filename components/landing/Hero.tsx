import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { VozBanner } from "@/components/ui/VozBanner";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 md:pt-16 pb-20 md:pb-28">
      {/* Ambient warm shapes */}
      <div
        aria-hidden
        className="absolute -top-20 -left-32 w-[520px] h-[520px] rounded-pill bg-coral-soft blur-3xl opacity-50"
      />
      <div
        aria-hidden
        className="absolute top-40 -right-40 w-[560px] h-[560px] rounded-pill bg-salvia-soft blur-3xl opacity-55"
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-pill bg-arena-soft blur-3xl opacity-40"
      />

      <Container size="wide" className="relative">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8 items-center">
          <div className="md:col-span-7 lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-pill bg-papel border border-borde px-4 py-1.5 text-sm font-semibold text-tinta-suave">
                <span className="inline-block w-2 h-2 rounded-pill bg-salvia" />
                Disponible en España · Argentina · México
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-display font-black text-d2 md:text-d3 text-tinta balanced">
                Moverte cuenta.
                <br />
                <span className="mark-coral">Aunque sea poco.</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-7 max-w-xl text-xl md:text-2xl text-tinta-suave pretty font-sans">
                El fitness que no te pide ser otra persona. Trayectos guiados de
                10 a 20 minutos, en tu salón, sin gimnasio y sin culpa.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <Button href="#empezar" variant="primary" size="lg">
                  Empezar gratis
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="M13 6l6 6-6 6" />
                  </svg>
                </Button>
                <Button href="#como-funciona" variant="secondary" size="lg">
                  Cómo funciona
                </Button>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <p className="mt-6 text-sm text-tinta-tenue">
                Gratis para siempre. Sin tarjeta. 3 sesiones por semana sin
                límite de tiempo.
              </p>
            </Reveal>
          </div>

          {/* Phone mockup */}
          <div className="md:col-span-5 lg:col-span-5">
            <Reveal delay={120}>
              <HeroPhone />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function HeroPhone() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] aspect-[9/19.5]">
      {/* halo */}
      <div
        aria-hidden
        className="absolute -inset-8 rounded-pill bg-gradient-to-br from-coral-soft via-arena-soft to-salvia-soft blur-2xl opacity-70"
      />

      {/* phone frame */}
      <div className="relative h-full w-full rounded-[44px] bg-tinta p-2.5 shadow-lg">
        <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-crema">
          {/* notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 h-5 w-24 rounded-pill bg-tinta" />

          {/* screen */}
          <div className="flex h-full w-full flex-col px-5 pt-12 pb-6">
            {/* greeting */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-tinta-tenue">Martes, 18 abril</p>
                <h3 className="font-display font-black text-xl text-tinta">
                  Hola, María
                </h3>
              </div>
              <span className="inline-flex items-center rounded-pill bg-coral-soft px-3 py-1 text-xs font-semibold text-coral-ink">
                Empezando
              </span>
            </div>

            {/* weekly dots */}
            <div className="mt-5 grid grid-cols-7 gap-1.5">
              {["L", "M", "X", "J", "V", "S", "D"].map((d, i) => (
                <div key={d} className="flex flex-col items-center gap-1.5">
                  <span className="text-[10px] text-tinta-tenue">{d}</span>
                  <span
                    className={`block h-7 w-7 rounded-pill border-2 ${
                      i === 0 || i === 2
                        ? "bg-coral border-coral"
                        : i === 1
                        ? "border-coral bg-transparent"
                        : "border-lino bg-lino"
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* voice banner */}
            <div className="mt-5">
              <div className="rounded-lg bg-papel px-4 py-3 border-l-[3px] border-coral">
                <p className="text-[10px] uppercase tracking-[0.14em] text-tinta-tenue mb-0.5 font-semibold">
                  tu nueva identidad
                </p>
                <p className="font-display text-sm text-tinta">
                  Dos días. Mira tú.
                </p>
              </div>
            </div>

            {/* session card */}
            <div className="mt-4 rounded-xl bg-tinta text-crema p-4 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-crema/60 font-semibold">
                    Rutina 3 de 6
                  </p>
                  <p className="font-display font-bold text-base mt-1">
                    Cuerpo despierto
                  </p>
                  <p className="text-xs text-crema/70 mt-0.5">15 min · movilidad</p>
                </div>
                <span className="rounded-pill bg-coral px-3 py-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>
            </div>

            {/* progress */}
            <div className="mt-4">
              <div className="flex justify-between text-[10px] text-tinta-tenue mb-1.5">
                <span>Progreso</span>
                <span>62 / 100 pts</span>
              </div>
              <div className="h-2 rounded-pill bg-lino overflow-hidden">
                <div
                  className="h-full bg-salvia rounded-pill"
                  style={{ width: "62%" }}
                />
              </div>
            </div>

            {/* bottom tabs */}
            <div className="mt-auto flex justify-around pt-4 border-t border-borde">
              {["home", "camino", "progreso", "perfil"].map((k, i) => (
                <span
                  key={k}
                  className={`text-[10px] font-semibold ${
                    i === 0 ? "text-coral-ink" : "text-tinta-tenue"
                  }`}
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
