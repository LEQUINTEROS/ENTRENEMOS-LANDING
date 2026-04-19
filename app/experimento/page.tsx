import Cursor from "@/components/experimento/Cursor";
import NavMini from "@/components/experimento/NavMini";
import ScrollNav from "@/components/experimento/ScrollNav";
import HeroTachado from "@/components/experimento/HeroTachado";
import Marquee from "@/components/experimento/Marquee";
import VocesIdentidad from "@/components/experimento/VocesIdentidad";
import RuedaExcusas from "@/components/experimento/RuedaExcusas";
import NoEncontrar from "@/components/experimento/NoEncontrar";
import TimelineReal from "@/components/experimento/TimelineReal";
import LeadForm from "@/components/experimento/LeadForm";
import CTAFinal from "@/components/experimento/CTAFinal";

export default function ExperimentoPage() {
  return (
    <main className="relative bg-crema text-tinta">
      <Cursor />
      <NavMini />
      <ScrollNav />
      <HeroTachado />
      <Marquee />
      <VocesIdentidad />
      <RuedaExcusas />
      <NoEncontrar />
      <TimelineReal />
      <LeadForm />
      <CTAFinal />
    </main>
  );
}
