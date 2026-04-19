"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "inicio", label: "Inicio" },
  { id: "voces", label: "Las voces" },
  { id: "excusas", label: "Excusas" },
  { id: "fuera", label: "Fuera" },
  { id: "tiempo", label: "Tiempo" },
  { id: "entrar", label: "Entrar" },
];

export default function ScrollNav() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-10% 0px -45% 0px" }
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      aria-label="Secciones de la página"
      className="pointer-events-none fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block mix-blend-multiply"
    >
      <ol className="pointer-events-auto space-y-3 font-editorial text-[11px] tracking-wide">
        {items.map((it, i) => {
          const isActive = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className="group flex items-center gap-3 text-tinta-tenue transition-colors hover:text-tinta"
              >
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    isActive ? "text-coral-ink" : ""
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`h-px transition-all ${
                    isActive ? "w-12 bg-tinta" : "w-6 bg-borde"
                  }`}
                />
                <span
                  className={`italic transition-opacity ${
                    isActive ? "text-tinta opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {it.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
