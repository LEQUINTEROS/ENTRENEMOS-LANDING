"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const frases = [
  "moverse 10 minutos cuenta",
  "sin culpa",
  "acumulación, nunca castigo",
  "una voz que evoluciona contigo",
  "rachas de semanas, no de días",
  "ya sos esto",
  "empezás moviéndote",
  "terminás siendo otra cosa",
];

export default function Marquee() {
  const [paused, setPaused] = useState(false);
  const doble = [...frases, ...frases];
  return (
    <section
      aria-hidden
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden border-y border-borde bg-papel py-4 text-tinta"
    >
      <motion.div
        animate={paused ? { x: "-25%" } : { x: ["0%", "-50%"] }}
        transition={paused ? { duration: 0 } : { duration: 45, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap"
      >
        {doble.map((f, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-6 font-editorial text-base italic text-tinta-suave sm:text-lg">
            {f}
            <span className="text-coral-ink/60">❊</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
