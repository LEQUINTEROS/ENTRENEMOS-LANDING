import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { VozBanner } from "@/components/ui/VozBanner";
import { DSSection } from "@/components/ds/Section";
import { Swatch } from "@/components/ds/Swatch";
import { TypeSpec } from "@/components/ds/TypeSpec";
import { Preview } from "@/components/ds/Preview";

export const metadata: Metadata = {
  title: "Sistema de diseño — Entrenemos",
  description:
    "Tokens, componentes y reglas de uso de la marca Entrenemos. Paleta, tipografía, movimiento, voz y accesibilidad.",
};

const toc = [
  { id: "principios", label: "Principios" },
  { id: "color", label: "Color" },
  { id: "tipografia", label: "Tipografía" },
  { id: "espaciado", label: "Espaciado" },
  { id: "radios", label: "Radios y sombras" },
  { id: "movimiento", label: "Movimiento" },
  { id: "componentes", label: "Componentes" },
  { id: "voz", label: "Voz y tono" },
  { id: "a11y", label: "Accesibilidad" },
  { id: "checklist", label: "QA checklist" },
];

export default function DesignSystemPage() {
  return (
    <main className="bg-crema text-tinta">
      {/* HEADER */}
      <header className="border-b border-borde bg-papel">
        <Container size="wide" className="py-5">
          <nav className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo-mark.png" alt="" width={36} height={36} className="h-9 w-9" />
              <span className="font-display font-black text-xl">entrenemos</span>
              <span className="mx-2 text-tinta-tenue">/</span>
              <span className="font-display font-bold text-tinta-suave">
                Sistema
              </span>
            </Link>
            <Link
              href="/"
              className="text-sm font-semibold text-tinta-suave hover:text-tinta"
            >
              ← Volver al inicio
            </Link>
          </nav>
        </Container>
      </header>

      <Container size="wide" className="py-16 md:py-24">
        <div className="grid md:grid-cols-12 gap-12">
          {/* TOC */}
          <aside className="md:col-span-3">
            <div className="md:sticky md:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-coral-ink">
                Guía v1.0
              </p>
              <h1 className="mt-3 font-display font-black text-3xl md:text-4xl text-tinta">
                Sistema de diseño
              </h1>
              <ol className="mt-8 space-y-1.5 text-sm">
                {toc.map((t, i) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="group flex items-center gap-3 py-1 text-tinta-suave hover:text-tinta"
                    >
                      <span className="font-mono text-xs text-tinta-tenue group-hover:text-coral-ink">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* CONTENT */}
          <div className="md:col-span-9">
            {/* Intro */}
            <section className="pb-10 border-b border-borde">
              <h2 className="font-display font-black text-d1 text-tinta balanced">
                Tokens, componentes y reglas para construir Entrenemos sin
                romperlo.
              </h2>
              <p className="mt-6 text-lg text-tinta-suave max-w-3xl pretty">
                Cada color, tipografía y motivo de movimiento documentado aquí
                existe por una razón: ayudar a que alguien que nunca se sintió
                de gimnasio se sienta acompañado. Si una decisión de diseño no
                pasa el <strong className="text-tinta">filtro triple</strong>, no entra al sistema.
              </p>

              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                {[
                  "¿Le habla a alguien que nunca se sintió parte del fitness?",
                  "¿Alimenta autonomía, competencia o conexión?",
                  "¿Después del peor día, hace sentir mejor o peor?",
                ].map((q, i) => (
                  <div
                    key={q}
                    className="rounded-lg bg-papel border border-borde p-5"
                  >
                    <span className="font-display font-black text-2xl text-coral-ink">
                      0{i + 1}
                    </span>
                    <p className="mt-3 text-sm text-tinta pretty">{q}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Principios */}
            <DSSection
              id="principios"
              eyebrow="01 — Principios"
              title="Cinco reglas que sostienen todo lo demás."
              description="Si una pantalla o pieza de marca rompe alguno de estos principios, rediseñar — no excepcionar."
            >
              <ul className="grid sm:grid-cols-2 gap-4">
                {[
                  ["Simple", "Una decisión por pantalla. Un botón principal. Sin opciones que paralicen."],
                  ["Guiado", "El usuario nunca se pregunta '¿y ahora qué?'. La app siempre tiene una respuesta clara."],
                  ["Dinámico", "La experiencia cambia según la etapa, el contexto y el estado emocional del usuario."],
                  ["Cálido", "Cada interacción se siente como una conversación con alguien que te conoce, no como una interfaz."],
                  ["Sin culpa", "Ninguna pantalla, notificación o métrica hace sentir mal al usuario por lo que no hizo."],
                ].map(([k, v]) => (
                  <li key={k} className="rounded-lg bg-papel border border-borde p-6">
                    <h3 className="font-display font-black text-xl text-tinta">{k}</h3>
                    <p className="mt-2 text-base text-tinta-suave pretty">{v}</p>
                  </li>
                ))}
              </ul>
            </DSSection>

            {/* Color */}
            <DSSection
              id="color"
              eyebrow="02 — Color"
              title="Una paleta cálida, terrosa y humana."
              description="Inspirada en los materiales reales de un salón donde alguien se mueve: tela de lino, cerámica, madera, salvia. Nunca neón, nunca gradientes estridentes."
            >
              <h3 className="font-display font-bold text-xl text-tinta mb-5">Superficies e ink</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Swatch name="Crema" token="color.crema" hex="#F4EDE4" role="Fondo principal de la app." />
                <Swatch name="Papel" token="color.papel" hex="#FAF6F0" role="Superficies elevadas (cards)." />
                <Swatch name="Lino" token="color.lino" hex="#E8DDD4" role="Neutro suave, chips inactivos." />
                <Swatch name="Blanco" token="color.blanco" hex="#FFFFFF" role="Solo para reproductor y fondos de video." />
                <Swatch name="Borde" token="color.borde" hex="#E0D4C8" role="Stroke sutil 1px." />
                <Swatch name="Tinta" token="color.tinta" hex="#2A241F" role="Texto principal. Warm near-black." onDark />
              </div>

              <h3 className="mt-12 font-display font-bold text-xl text-tinta mb-5">Marca</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Swatch name="Coral" token="color.coral" hex="#E2734A" role="Acento primario. Activo, actual, CTA display." onDark />
                <Swatch name="Coral ink" token="color.coralInk" hex="#B5542F" role="Versión AA-safe para texto pequeño y enlaces." onDark />
                <Swatch name="Coral soft" token="color.coralSoft" hex="#F6D2BF" role="Tint: fondos de chip, hover states, highlight." />
                <Swatch name="Salvia" token="color.salvia" hex="#7BAE8E" role="Éxito, completado. Balancea al coral (split-complementary)." onDark />
                <Swatch name="Salvia soft" token="color.salviaSoft" hex="#D3E4D9" role="Tint: fondos de confirmación." />
                <Swatch name="Arena" token="color.arena" hex="#E8C468" role="Hitos, acentos cálidos. Marker underline." />
                <Swatch name="Arena soft" token="color.arenaSoft" hex="#F4E3AE" role="Marker underline para palabras destacadas." />
              </div>

              <h3 className="mt-12 font-display font-bold text-xl text-tinta mb-5">
                Estados emocionales <span className="text-tinta-tenue font-normal text-base">— uso exclusivo en check-in</span>
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <Swatch name="Bien" token="estado.salvia" hex="#7BAE8E" role='Chip "Bien".' onDark />
                <Swatch name="Tranqui" token="estado.lino" hex="#E8DDD4" role='Chip "Tranqui".' />
                <Swatch name="Meh" token="estado.arena" hex="#E8C468" role='Chip "Meh".' />
                <Swatch name="Cansada" token="estado.tierra" hex="#C17E54" role='Chip "Cansada". Jamás como UI accent.' onDark />
                <Swatch name="Mal día" token="estado.gris" hex="#5F5F5F" role='Chip "Mal día". Único uso de gris frío.' onDark />
              </div>

              <div className="mt-10 rounded-lg border border-coral-soft bg-coral-soft/40 p-6">
                <p className="font-display font-bold text-base text-tinta">Reglas de color</p>
                <ul className="mt-3 space-y-2 text-base text-tinta-suave list-disc pl-5 pretty">
                  <li>El <strong>coral</strong> solo se usa para lo que está activo ahora o para CTAs. No decora.</li>
                  <li>La <strong>salvia</strong> solo aparece en estados completados o de éxito.</li>
                  <li>El <strong>arena</strong> es para hitos y marker underline — no para botones.</li>
                  <li>Los colores de estado emocional <strong>nunca</strong> se reutilizan como accents de UI.</li>
                  <li>Contraste mínimo AA (4.5:1) para texto normal; usa <code className="font-mono text-sm">coral.ink</code> cuando la tipografía sea menor de 18px.</li>
                </ul>
              </div>
            </DSSection>

            {/* Tipografía */}
            <DSSection
              id="tipografia"
              eyebrow="03 — Tipografía"
              title="Nunito en dos pesos: cálida pero con autoridad."
              description="Display: Nunito — la misma del logo, humanista y redondeada. UI/body: Nunito Sans — mismas curvas, mejor legibilidad a tamaños pequeños. Ninguna otra familia."
            >
              <TypeSpec
                rows={[
                  {
                    name: "Display 3",
                    token: "text-d3",
                    size: "clamp(4rem, 3rem + 5vw, 7rem)",
                    weight: "900",
                    usage: "Hero principal. Uno por página.",
                    sample: "Moverte cuenta.",
                    family: "display",
                    tight: true,
                  },
                  {
                    name: "Display 2",
                    token: "text-d2",
                    size: "clamp(3.25rem, 2.6rem + 3.3vw, 5rem)",
                    weight: "900",
                    usage: "Hero secundario, CTA final.",
                    sample: "Empieza donde estás.",
                    family: "display",
                    tight: true,
                  },
                  {
                    name: "Display 1",
                    token: "text-d1",
                    size: "clamp(2.5rem, 2.1rem + 2vw, 3.5rem)",
                    weight: "800",
                    usage: "Títulos de sección.",
                    sample: "Las cuatro etapas.",
                    family: "display",
                    tight: true,
                  },
                  {
                    name: "Heading 3",
                    token: "text-3xl",
                    size: "clamp(1.875rem, 1.7rem + 0.9vw, 2.25rem)",
                    weight: "800",
                    usage: "Títulos de card grande.",
                    sample: "Identidad emergente",
                    family: "display",
                  },
                  {
                    name: "Heading 2",
                    token: "text-2xl",
                    size: "clamp(1.5rem, 1.4rem + 0.6vw, 1.75rem)",
                    weight: "700",
                    usage: "Subsección, card media.",
                    sample: "Decidimos por ti",
                    family: "display",
                  },
                  {
                    name: "Lead",
                    token: "text-xl",
                    size: "1.25rem",
                    weight: "400",
                    usage: "Párrafo de introducción tras H1.",
                    sample: "El fitness que no te pide ser otra persona.",
                    family: "sans",
                  },
                  {
                    name: "Body",
                    token: "text-base",
                    size: "1rem",
                    weight: "400",
                    usage: "Párrafos en body, descripciones, FAQs.",
                    sample:
                      "No hay rachas que se rompan. Tu constancia se acumula por semanas — nunca por días en rojo.",
                    family: "sans",
                  },
                  {
                    name: "Label / eyebrow",
                    token: "text-xs · tracking-[0.14em]",
                    size: "0.75rem",
                    weight: "600",
                    usage: "Etiquetas uppercase arriba de secciones.",
                    sample: "TU NUEVA IDENTIDAD",
                    family: "sans",
                  },
                ]}
              />
            </DSSection>

            {/* Espaciado */}
            <DSSection
              id="espaciado"
              eyebrow="04 — Espaciado"
              title="Escala cuadrada 4. Sin medias medidas."
              description="Base 4px. Toda distancia en la interfaz es múltiplo. Cualquier excepción debe justificarse."
            >
              <div className="rounded-lg border border-borde overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-lino/60 text-tinta">
                    <tr className="border-b border-borde">
                      <th className="px-5 py-3 text-sm font-semibold">Token</th>
                      <th className="px-5 py-3 text-sm font-semibold">px</th>
                      <th className="px-5 py-3 text-sm font-semibold">Uso típico</th>
                      <th className="px-5 py-3 text-sm font-semibold">Muestra</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["space.1", "4", "Gap entre icono y label"],
                      ["space.2", "8", "Padding interno chip"],
                      ["space.3", "12", "Padding card compacto"],
                      ["space.4", "16", "Padding card estándar"],
                      ["space.5", "20", "Margen entre elementos"],
                      ["space.6", "24", "Padding card grande"],
                      ["space.7", "32", "Gap entre cards"],
                      ["space.8", "40", "Padding de sección compacta"],
                      ["space.9", "48", "Padding de sección estándar"],
                      ["space.10", "64", "Padding de sección amplia"],
                      ["space.11", "80", "Padding hero móvil"],
                      ["space.12", "96", "Padding hero desktop"],
                    ].map(([t, px, u]) => (
                      <tr key={t} className="border-b last:border-0 border-borde">
                        <td className="px-5 py-3 font-mono text-sm text-tinta-suave">{t}</td>
                        <td className="px-5 py-3 text-sm">{px}</td>
                        <td className="px-5 py-3 text-sm text-tinta-suave">{u}</td>
                        <td className="px-5 py-3">
                          <span
                            className="block bg-coral h-2 rounded-pill"
                            style={{ width: `${Number(px)}px` }}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DSSection>

            {/* Radios / sombras */}
            <DSSection
              id="radios"
              eyebrow="05 — Radios y sombras"
              title="Todo se redondea. Nada grita."
              description="Entrenemos no tiene esquinas agudas — la marca habla con voz suave, la UI también. Sombras bajas, con tinte cálido."
            >
              <div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { name: "sm", px: 8 },
                  { name: "md", px: 12 },
                  { name: "lg", px: 20 },
                  { name: "xl", px: 28 },
                  { name: "2xl", px: 40 },
                  { name: "pill", px: 999 },
                ].map((r) => (
                  <div
                    key={r.name}
                    className="rounded-lg border border-borde bg-papel p-5 text-center"
                  >
                    <div
                      className="mx-auto w-full aspect-square bg-coral-soft border border-coral/30"
                      style={{ borderRadius: r.px === 999 ? "999px" : `${r.px}px` }}
                    />
                    <p className="mt-4 font-display font-bold text-sm text-tinta">
                      radius.{r.name}
                    </p>
                    <p className="font-mono text-xs text-tinta-tenue">
                      {r.px === 999 ? "pill" : `${r.px}px`}
                    </p>
                  </div>
                ))}
              </div>

              <h3 className="mt-12 font-display font-bold text-xl text-tinta mb-5">
                Elevación
              </h3>
              <div className="grid sm:grid-cols-4 gap-4">
                {[
                  { n: "xs", cls: "shadow-xs" },
                  { n: "sm", cls: "shadow-sm" },
                  { n: "md", cls: "shadow-md" },
                  { n: "lg", cls: "shadow-lg" },
                ].map((s) => (
                  <div
                    key={s.n}
                    className={`rounded-lg bg-papel p-6 ${s.cls}`}
                  >
                    <p className="font-display font-bold text-tinta">shadow.{s.n}</p>
                    <p className="mt-1 text-xs text-tinta-tenue">
                      Para {s.n === "xs" ? "banners inline" : s.n === "sm" ? "cards pasivos" : s.n === "md" ? "hover/selected" : "modal / sticky CTA"}
                    </p>
                  </div>
                ))}
              </div>
            </DSSection>

            {/* Movimiento */}
            <DSSection
              id="movimiento"
              eyebrow="06 — Movimiento"
              title="Respirar, no sacudir."
              description="El movimiento de Entrenemos es como la voz: pausado, seguro, nunca estridente. Duraciones tirando a largas y easing suave."
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-lg border border-borde bg-papel p-6">
                  <h3 className="font-display font-bold text-lg text-tinta">Duraciones</h3>
                  <ul className="mt-4 space-y-2 font-mono text-sm text-tinta-suave">
                    <li><strong className="text-tinta">instant</strong> 120ms — estado hover/focus</li>
                    <li><strong className="text-tinta">fast</strong> 200ms — toggles, tabs</li>
                    <li><strong className="text-tinta">base</strong> 320ms — transiciones estándar</li>
                    <li><strong className="text-tinta">slow</strong> 520ms — reveal de scroll</li>
                    <li><strong className="text-tinta">crawl</strong> 1200ms — dibujo del camino</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-borde bg-papel p-6">
                  <h3 className="font-display font-bold text-lg text-tinta">Curvas de easing</h3>
                  <ul className="mt-4 space-y-2 font-mono text-sm text-tinta-suave">
                    <li><strong className="text-tinta">soft</strong> cubic-bezier(.22,.61,.36,1) — default</li>
                    <li><strong className="text-tinta">out</strong> cubic-bezier(.16,1,.3,1) — entradas</li>
                    <li><strong className="text-tinta">in</strong> cubic-bezier(.4,0,.6,1) — salidas</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 rounded-lg border border-borde bg-papel p-6">
                <p className="font-display font-bold text-tinta">Regla madre</p>
                <p className="mt-2 text-base text-tinta-suave pretty">
                  Si un usuario con <code className="font-mono text-sm">prefers-reduced-motion</code> activado usa la app tras un mal día,
                  la experiencia debe seguir siendo cálida — no abrupta. Toda animación tiene fallback.
                </p>
              </div>
            </DSSection>

            {/* Componentes */}
            <DSSection
              id="componentes"
              eyebrow="07 — Componentes"
              title="Piezas vivas, no dogma."
              description="Las variantes existen por necesidad, no por decoración. Si una variante no se usa en 2+ lugares, se quita del sistema."
            >
              <div className="space-y-10">
                {/* Buttons */}
                <Preview label="button · primary / secondary / ghost / link">
                  <div className="flex flex-wrap gap-4 items-center">
                    <Button variant="primary" size="lg">Empezar gratis</Button>
                    <Button variant="secondary" size="lg">Cómo funciona</Button>
                    <Button variant="ghost" size="md">Iniciar sesión</Button>
                    <Button variant="link">Leer el manifiesto</Button>
                  </div>
                  <div className="mt-8 text-sm text-tinta-suave space-y-1 pretty">
                    <p><strong className="text-tinta">Estados obligatorios:</strong> default, hover, focus-visible, active, disabled, loading.</p>
                    <p><strong className="text-tinta">Radio:</strong> pill. <strong className="text-tinta">Peso de etiqueta:</strong> 700–800 (display). <strong className="text-tinta">Touch target:</strong> ≥44px alto.</p>
                  </div>
                </Preview>

                {/* Voz banner */}
                <Preview label="voz-banner · la pieza firma de Entrenemos" bg="crema">
                  <div className="grid md:grid-cols-2 gap-5">
                    <VozBanner stage={1}>Hoy viniste. Eso ya es algo.</VozBanner>
                    <VozBanner stage={2}>Dos semanas. Mira tú.</VozBanner>
                    <VozBanner stage={3}>Ya sabes que puedes. Hoy toca.</VozBanner>
                    <VozBanner stage={4}>Vamos.</VozBanner>
                  </div>
                  <div className="mt-8 text-sm text-tinta-suave space-y-1 pretty">
                    <p><strong className="text-tinta">Anatomía:</strong> border-left 3px + label uppercase + frase en Nunito bold.</p>
                    <p><strong className="text-tinta">Prohibido:</strong> usarlo como chat bubble, ponerlo sobre imagen, añadirle emojis.</p>
                  </div>
                </Preview>

                {/* Chips */}
                <Preview label="chip · estado emocional">
                  <div className="flex flex-wrap gap-2.5">
                    <Chip className="bg-salvia text-crema">Bien</Chip>
                    <Chip className="bg-lino border border-borde text-tinta">Tranqui</Chip>
                    <Chip className="bg-arena text-tinta">Meh</Chip>
                    <Chip className="bg-tierra text-crema">Cansada</Chip>
                    <Chip className="bg-gris text-crema">Mal día</Chip>
                  </div>
                  <p className="mt-6 text-sm text-tinta-suave pretty">
                    Los colores de estado emocional <strong className="text-tinta">solo</strong> aparecen en el check-in. No son accents reutilizables.
                  </p>
                </Preview>

                {/* Weekly dots */}
                <Preview label="semana · acumulación sin castigo">
                  <div className="grid grid-cols-7 gap-3 max-w-md">
                    {["L","M","X","J","V","S","D"].map((d, i) => (
                      <div key={d} className="flex flex-col items-center gap-2">
                        <span className="text-xs text-tinta-tenue">{d}</span>
                        <span
                          className={`block h-10 w-10 rounded-pill ${
                            i === 0 || i === 2
                              ? "bg-coral"
                              : i === 4
                              ? "border-2 border-coral bg-transparent"
                              : "bg-lino"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-6 text-sm text-tinta-suave">
                    <Legend color="bg-coral" label="Entrenado" />
                    <Legend color="border-2 border-coral bg-transparent" label="Hoy" />
                    <Legend color="bg-lino" label="Sin entrenar (nunca rojo)" />
                  </div>
                </Preview>

                {/* Session card */}
                <Preview label="card · sesión del día">
                  <div className="max-w-md rounded-xl bg-tinta text-crema p-6 shadow-md">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-crema/60 font-semibold">Rutina 3 de 6 · Cuerpo despierto</p>
                        <h3 className="mt-2 font-display font-black text-2xl">15 minutos, movilidad suave</h3>
                        <p className="mt-2 text-sm text-crema/70">Sin equipo. En tu salón.</p>
                      </div>
                      <span className="mt-1 shrink-0 rounded-pill bg-coral px-4 py-3 text-crema">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                      </span>
                    </div>
                  </div>
                </Preview>
              </div>
            </DSSection>

            {/* Voz */}
            <DSSection
              id="voz"
              eyebrow="08 — Voz y tono"
              title="El copy es diseño. Cada palabra tiene criterio."
              description="La voz cambia con la etapa, pero la personalidad es constante: cálida, honesta, sin prisa, sin sentencia."
            >
              <div className="grid md:grid-cols-2 gap-5">
                <div className="rounded-lg border border-salvia/40 bg-salvia-soft/30 p-6">
                  <h3 className="font-display font-bold text-lg text-tinta">Hacemos</h3>
                  <ul className="mt-3 space-y-2 text-base text-tinta-suave list-disc pl-5 pretty">
                    <li>Hablar de sensaciones: liviana, tranqui, cansada.</li>
                    <li>Celebrar la aparición, no la intensidad: «Hoy viniste».</li>
                    <li>Ofrecer permiso para parar: «Cuando quieras, empezamos».</li>
                    <li>Adaptar conjugación por mercado (ES/AR/MX).</li>
                    <li>Usar punto final. Frases breves. Calmadas.</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-coral/40 bg-coral-soft/40 p-6">
                  <h3 className="font-display font-bold text-lg text-tinta">No hacemos</h3>
                  <ul className="mt-3 space-y-2 text-base text-tinta-suave list-disc pl-5 pretty">
                    <li>Signos de exclamación acumulados, emojis 💪🔥.</li>
                    <li>Presión: «¡No pierdas tu racha!», «¿Solo 10 min?».</li>
                    <li>Comparación con otros usuarios.</li>
                    <li>Métricas de calorías o rendimiento en pantalla.</li>
                    <li>Lenguaje aspiracional: «tu mejor versión».</li>
                  </ul>
                </div>
              </div>

              <div className="mt-10 rounded-lg border border-borde bg-papel p-6 md:p-8">
                <h3 className="font-display font-bold text-lg text-tinta">Ejemplos por etapa</h3>
                <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Quote stage="Empezando" voz="Hoy viniste. Eso ya es algo." tono="Tímida, cautelosa, esperanzada." />
                  <Quote stage="Moviéndome" voz="Dos semanas. Mira tú." tono="Gana confianza, se sorprende." />
                  <Quote stage="Constante" voz="Ya sabes que puedes. Hoy toca." tono="Firme, cálida, acompaña." />
                  <Quote stage="Parte de mí" voz="Vamos." tono="Mínima. Eres tú." />
                </div>
              </div>
            </DSSection>

            {/* A11y */}
            <DSSection
              id="a11y"
              eyebrow="09 — Accesibilidad"
              title="WCAG 2.2 AA como suelo, no como techo."
              description="Si un criterio no es testeable, no es un criterio — es una opinión."
            >
              <ul className="space-y-4">
                {[
                  ["Contraste", "Texto normal ≥ 4.5:1 (AA). Usa coral.ink cuando coral se aplique a tipografía menor de 18px o <14px bold."],
                  ["Foco visible", "Todos los elementos interactivos deben mostrar un ring de 4px (rgba(226,115,74,0.35)) al :focus-visible."],
                  ["Tamaño de toque", "Área táctil mínima de 44×44px en botones y chips."],
                  ["Motion reduction", "prefers-reduced-motion: reduce desactiva entradas, draw-line y breathe. El contenido permanece accesible."],
                  ["Semántica", "Headings jerárquicos (h1 → h2 → h3 sin saltos). Landmarks: header, main, footer."],
                  ["Estados anunciados", "aria-expanded en acordeones (FAQ), aria-pressed en chips seleccionables, aria-label en íconos solos."],
                ].map(([k, v]) => (
                  <li key={k} className="rounded-lg border border-borde bg-papel p-5">
                    <h4 className="font-display font-bold text-base text-tinta">{k}</h4>
                    <p className="mt-1 text-base text-tinta-suave pretty">{v}</p>
                  </li>
                ))}
              </ul>
            </DSSection>

            {/* Checklist */}
            <DSSection
              id="checklist"
              eyebrow="10 — QA checklist"
              title="Antes de que un diseño entre en producción."
              description="Si alguna casilla queda sin marcar, no se despliega."
            >
              <ul className="space-y-2.5">
                {[
                  "¿La jerarquía tipográfica respeta la escala (d1 → d2 → h3...)?",
                  "¿Cada color de marca cumple su rol semántico y no decora?",
                  "¿El contraste de texto es ≥ 4.5:1 (o ≥ 3:1 si ≥ 18px)?",
                  "¿Cada botón tiene default, hover, focus-visible, active, disabled y loading?",
                  "¿El componente funciona con teclado y con reduced-motion?",
                  "¿El copy pasa el filtro triple (identidad + autonomía/competencia/conexión + mal día)?",
                  "¿No hay signos de exclamación, emojis de fitness ni racha que se rompe?",
                  "¿La voz está conjugada al mercado correcto (ES/AR/MX)?",
                ].map((c, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-md bg-papel border border-borde px-4 py-3">
                    <span className="mt-0.5 inline-flex w-5 h-5 rounded-sm border-2 border-borde" />
                    <span className="text-base text-tinta">{c}</span>
                  </li>
                ))}
              </ul>
            </DSSection>

            {/* Outro */}
            <section className="pt-16 border-t border-borde">
              <p className="font-display font-black text-2xl md:text-3xl text-tinta balanced">
                Este sistema no es un dogma. Es un acuerdo.
              </p>
              <p className="mt-4 text-lg text-tinta-suave max-w-2xl pretty">
                Si un token, componente o regla deja de servir al usuario —
                alguien que nunca se sintió parte del fitness — se rediseña.
                Entrenemos evoluciona con la gente que la usa.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </main>
  );
}

function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-pill px-5 py-2.5 font-display font-bold text-base ${className}`}>
      {children}
    </span>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={`inline-block h-4 w-4 rounded-pill ${color}`} />
      {label}
    </span>
  );
}

function Quote({ stage, voz, tono }: { stage: string; voz: string; tono: string }) {
  return (
    <div className="rounded-md bg-crema border border-borde p-4">
      <p className="text-xs uppercase tracking-[0.14em] text-coral-ink font-semibold">
        {stage}
      </p>
      <p className="mt-2 font-display font-bold text-lg text-tinta pretty">
        {voz}
      </p>
      <p className="mt-2 text-sm text-tinta-tenue italic">{tono}</p>
    </div>
  );
}
