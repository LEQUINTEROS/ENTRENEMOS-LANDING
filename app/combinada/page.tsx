import { Nav } from "@/components/landing/Nav";
import { Footer } from "@/components/landing/Footer";
import { Pilares } from "@/components/landing/Pilares";
import { HeroCombina } from "@/components/combinada/HeroCombina";
import { ComparacionCards } from "@/components/combinada/ComparacionCards";
import { RuedaExcusas } from "@/components/combinada/RuedaExcusas";
import { EvidenciaCiencia } from "@/components/combinada/EvidenciaCiencia";
import { IdentidadShift } from "@/components/combinada/IdentidadShift";
import { EvidenciaSlider } from "@/components/combinada/EvidenciaSlider";
import { LeadFormCombina } from "@/components/combinada/LeadFormCombina";

export const metadata = {
  title: "Entrenemos · Moverte cuenta",
  description:
    "El fitness que no te pide ser otra persona. Trayectos guiados de 10 a 20 minutos, en tu salón, sin gimnasio y sin culpa.",
};

export default function CombinadaPage() {
  return (
    <main>
      <Nav />
      <HeroCombina />
      <Pilares />
      <EvidenciaCiencia />
      <IdentidadShift />
      <RuedaExcusas />
      <ComparacionCards />
      <EvidenciaSlider />
      <LeadFormCombina />
      <Footer />
    </main>
  );
}
