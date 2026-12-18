import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ScrollReveal from "@/components/ui/scroll-reveal";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  MonitorCheck,
} from "lucide-react";

import fatureaquiImg from "@/assets/portfolio/fatureaqui.jpg";
import bochelImg from "@/assets/portfolio/bochel-microcredito.jpg";
import enkoImg from "@/assets/portfolio/enko-sekeleka.jpg";
import paaecmImg from "@/assets/portfolio/paaecm-oficial.jpg";

export interface PortfolioProject {
  id: string;
  name: string;
  domain: string;
  url: string;
  category: string;
  sector: string;
  image: string;
  description: string;
  features: string[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "fatureaqui",
    name: "FatureAqui",
    domain: "www.fatureaqui.com",
    url: "https://www.fatureaqui.com",
    category: "Sistema Empresarial SaaS",
    sector: "Facturação & Gestão Fiscal",
    image: fatureaquiImg,
    description:
      "Plataforma empresarial de facturação 100% online desenvolvida para o mercado moçambicano, preparada para emissão rápida de documentos fiscais com conformidade AT.",
    features: [
      "Emissão de Faturas, VDs, Recibos e Guias de Remessa em segundos",
      "Conformidade fiscal certificada para Moçambique (AT)",
      "Área de cliente com criação de conta e gestão em nuvem",
      "Documentação técnica e integração via API",
    ],
  },
  {
    id: "bochel",
    name: "Bochel Microcrédito",
    domain: "www.bochelmicrocredito.com",
    url: "https://www.bochelmicrocredito.com",
    category: "Plataforma Financeira Digital",
    sector: "Serviços Financeiros",
    image: bochelImg,
    description:
      "Website corporativo e plataforma digital focada em conversão, oferecendo experiência moderna para simulação e solicitação de serviços financeiros.",
    features: [
      "Simulador interactivo de crédito integrado",
      "Área de acesso e criação de conta digital",
      "Apresentação estruturada de vantagens e FAQ",
      "Design corporativo orientado à credibilidade e conversão",
    ],
  },
  {
    id: "enko-sekeleka",
    name: "Colégio Enko Sekeleka",
    domain: "www.enkosekeleka.com",
    url: "https://www.enkosekeleka.com",
    category: "Website Institucional",
    sector: "Educação Internacional",
    image: enkoImg,
    description:
      "Portal institucional bilingue para instituição de ensino de padrão internacional em Vilankulo, concebido para fortalecer a reputação académica e captar novas inscrições.",
    features: [
      "Suporte bilingue completo (Português e Inglês)",
      "Fluxo digital de admissões e pré-inscrição online",
      "Agendamento de visitas e galeria institucional",
      "Arquitectura responsiva optimizada para dispositivos móveis",
    ],
  },
  {
    id: "paaecm",
    name: "PAAECM Oficial",
    domain: "www.paaecmoficial.org",
    url: "https://www.paaecmoficial.org",
    category: "Portal Institucional Pan-Africano",
    sector: "Organização Internacional",
    image: paaecmImg,
    description:
      "Portal institucional de alcance pan-africano (10 países) que centraliza publicações, directório de parceiros, eventos e mecanismos de contacto seguro.",
    features: [
      "Biblioteca digital de recursos e publicações",
      "Directório estruturado de organizações e eventos",
      "Canal dedicado e seguro para submissão de denúncias",
      "Estrutura escalável multi-idioma para audiência internacional",
    ],
  },
];

interface WebPortfolioSectionProps {
  onRequestProposal?: () => void;
}

const WebPortfolioSection = ({ onRequestProposal }: WebPortfolioSectionProps) => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  return (
    <section id="portfolio" className="py-20 md:py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(212_70%_55%_/_0.14),transparent_45%),radial-gradient(circle_at_bottom_left,hsl(18_100%_60%_/_0.08),transparent_45%)] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-5">
              <MonitorCheck className="w-4 h-4" />
              Portfólio e Projectos Reais
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
              Projectos Desenvolvidos pela{" "}
              <span className="bg-gradient-to-r from-blue-400 to-orange-400 bg-clip-text text-transparent">
                LG TecServ
              </span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Não basta dizer que sabemos desenvolver — demonstramos com plataformas, sistemas e
              websites reais em operação para empresas e instituições.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {portfolioProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 100}>
              <Card className="group h-full flex flex-col bg-slate-900/90 border border-slate-800 hover:border-primary/50 shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Project Mockup Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950 border-b border-slate-800">
                  <img
                    src={project.image}
                    alt={`Projecto ${project.name} desenvolvido pela LG TecServ`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <Badge className="bg-slate-950/85 text-blue-300 border border-blue-400/30 backdrop-blur-sm hover:bg-slate-950">
                      {project.category}
                    </Badge>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Ampliar imagem do projecto ${project.name}`}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-950/85 hover:bg-primary text-white text-xs font-medium border border-white/15 backdrop-blur-sm transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Ampliar
                  </button>
                </div>

                {/* Project Content */}
                <CardContent className="p-6 sm:p-7 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                      {project.name}
                    </h3>
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                      {project.sector}
                    </span>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="mb-6 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                      Funcionalidades implementadas
                    </p>
                    <ul className="space-y-2">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
                    >
                      Visitar {project.domain}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    {onRequestProposal && (
                      <button
                        type="button"
                        onClick={onRequestProposal}
                        className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors py-2"
                      >
                        Quero um projecto semelhante
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        {/* Lightbox Dialog */}
        <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
          <DialogContent className="max-w-4xl bg-slate-950 border-slate-800 text-white p-4 sm:p-6">
            {selectedProject && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
                    {selectedProject.name}
                    <Badge className="bg-primary/20 text-blue-300 border-primary/30">
                      {selectedProject.category}
                    </Badge>
                  </DialogTitle>
                  <DialogDescription className="text-slate-300">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-2 rounded-lg overflow-hidden border border-slate-800 bg-slate-900">
                  <img
                    src={selectedProject.image}
                    alt={`Demonstração do projecto ${selectedProject.name}`}
                    className="w-full h-auto max-h-[65vh] object-contain"
                  />
                </div>
                <div className="flex justify-end mt-2">
                  <Button asChild className="bg-primary hover:bg-primary-dark text-white">
                    <a
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Abrir {selectedProject.domain}
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default WebPortfolioSection;
