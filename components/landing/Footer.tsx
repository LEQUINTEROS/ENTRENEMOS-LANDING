import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const cols = [
  {
    title: "Producto",
    links: [
      { href: "#como-funciona", label: "Cómo funciona" },
      { href: "#identidad", label: "Identidad emergente" },
      { href: "#precios", label: "Precios" },
      { href: "#faq", label: "Preguntas" },
      { href: "/design-system", label: "Sistema de diseño" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { href: "#", label: "Sobre nosotros" },
      { href: "#", label: "Manifiesto" },
      { href: "#", label: "Blog" },
      { href: "#", label: "Prensa" },
      { href: "#", label: "Contacto" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "#", label: "Privacidad" },
      { href: "#", label: "Términos" },
      { href: "#", label: "Cookies" },
      { href: "#", label: "Accesibilidad" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-tinta text-crema">
      <Container size="wide" className="py-20 md:py-24">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="w-12 h-12 rounded-lg bg-crema/10 p-1.5">
                <Image
                  src="/logo-mark.png"
                  alt=""
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-display font-black text-2xl">
                entrenemos
              </span>
            </div>
            <p className="mt-8 font-display font-black text-d1 text-crema balanced">
              Moverte cuenta.
              <br />
              <span className="text-arena">Aunque sea poco.</span>
            </p>
            <p className="mt-6 text-lg text-crema/70 max-w-md pretty">
              La app de movimiento para gente que nunca se sintió de gimnasio.
              Disponible en España, Argentina y México.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-crema/60">
                  {c.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-base text-crema/90 hover:text-coral transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-crema/15 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-crema/60">
          <p>© {new Date().getFullYear()} Entrenemos. Todos los derechos acumulados.</p>
          <p className="italic">Porque moverse 10 minutos también cuenta.</p>
        </div>
      </Container>
    </footer>
  );
}
