import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Problema } from "@/components/landing/Problema";
import { Pilares } from "@/components/landing/Pilares";
import { Etapas } from "@/components/landing/Etapas";
import { CheckIn } from "@/components/landing/CheckIn";
import { Comparacion } from "@/components/landing/Comparacion";
import { Precios } from "@/components/landing/Precios";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Problema />
      <Pilares />
      <Etapas />
      <CheckIn />
      <Comparacion />
      <Precios />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
