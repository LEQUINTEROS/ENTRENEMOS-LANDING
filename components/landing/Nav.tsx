"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const links = [
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#identidad", label: "Identidad" },
  { href: "#precios", label: "Precios" },
  { href: "#faq", label: "Preguntas" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-base ${
        scrolled ? "bg-crema/85 backdrop-blur-md border-b border-borde" : "bg-transparent"
      }`}
    >
      <Container size="wide">
        <nav className="flex items-center justify-between py-4">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label="Entrenemos · Inicio"
          >
            <Image
              src="/logo-mark.png"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 md:h-10 md:w-10 object-contain"
              priority
            />
            <span className="font-display font-black text-xl md:text-2xl tracking-tight">
              entrenemos
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-7 text-base font-semibold">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-tinta/85 hover:text-tinta transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/design-system"
                className="text-tinta-tenue hover:text-tinta text-sm"
              >
                Sistema
              </Link>
            </li>
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <Button href="#" variant="ghost" size="sm">
              Iniciar sesión
            </Button>
            <Button href="#empezar" variant="primary" size="sm">
              Empezar gratis
            </Button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden rounded-md p-2 text-tinta hover:bg-lino"
            aria-label="Menú"
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {open ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6l-12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </nav>

        {open && (
          <div className="md:hidden pb-5 animate-fade-up">
            <ul className="flex flex-col gap-1 text-lg font-semibold">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    onClick={() => setOpen(false)}
                    href={l.href}
                    className="block rounded-md px-3 py-2.5 hover:bg-lino"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex gap-3 mt-4 px-3">
              <Button href="#" variant="secondary" size="md" className="flex-1">
                Iniciar sesión
              </Button>
              <Button href="#empezar" variant="primary" size="md" className="flex-1">
                Empezar gratis
              </Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
