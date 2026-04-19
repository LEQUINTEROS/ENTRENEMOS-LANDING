"use client";

import Image from "next/image";
import Link from "next/link";

export default function NavMini() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 mix-blend-multiply">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo-mark.png" alt="Entrenemos" width={32} height={32} />
          <span className="font-display text-base font-bold text-tinta">entrenemos</span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-full border border-borde bg-papel/80 px-4 py-2 text-xs font-semibold text-tinta-suave backdrop-blur transition hover:text-tinta"
          >
            ← landing formal
          </Link>
          <Link
            href="#final"
            className="rounded-full bg-tinta px-4 py-2 text-xs font-semibold text-crema transition hover:bg-coral-ink"
          >
            empezar gratis
          </Link>
        </div>
      </div>
    </header>
  );
}
