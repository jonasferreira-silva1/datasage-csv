import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { UploadSection } from "@/components/upload-section";
import { ResumoInicial } from "@/components/resumo-inicial";
import { InsightsAutomaticos } from "@/components/insights-automaticos";
import { RankingsSection } from "@/components/rankings-section";
import { MereceAtencao } from "@/components/merece-atencao";
import { DynamicCharts } from "@/components/dynamic-charts";
import { VerDetalhesSection } from "@/components/ver-detalhes-section";
import { ExplorarMaisSection } from "@/components/explorar-mais-section";
import { ProjectSection } from "@/components/project-section";
import { SkillsSection } from "@/components/skills-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <UploadSection />
      {/* Primeira leitura e insights em destaque */}
      <ResumoInicial />
      <InsightsAutomaticos />
      <RankingsSection />
      <MereceAtencao />
      {/* Gráficos gerados */}
      <DynamicCharts />
      {/* Detalhes sob demanda */}
      <VerDetalhesSection />
      <ExplorarMaisSection />
      <ProjectSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
