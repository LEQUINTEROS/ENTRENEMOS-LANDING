import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Problema() {
  return (
    <section className="py-20 md:py-28 border-y border-borde bg-papel">
      <Container>
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-5">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral-ink">
                El problema
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 font-display font-black text-d1 text-tinta balanced">
                No lo dejas
                <br />
                por pereza.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={120}>
              <p className="text-2xl md:text-3xl text-tinta font-display font-bold pretty balanced">
                Lo dejas porque{" "}
                <span className="mark">
                  nunca llegó a formar parte de quien crees que eres
                </span>
                .
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 text-lg text-tinta-suave pretty">
                Cada gimnasio pagado y no usado. Cada app abandonada en la
                semana dos. Cada 1 de enero. Cada intento refuerza la misma
                idea: <em>«el fitness no es para mí»</em>.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <p className="mt-4 text-lg text-tinta-suave pretty">
                Entrenemos no te pide disciplina. No te pide motivación. Te
                ayuda a construir una relación distinta con tu cuerpo —{" "}
                <strong className="text-tinta">de a poco, sin prisa, sin comparación</strong>.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
