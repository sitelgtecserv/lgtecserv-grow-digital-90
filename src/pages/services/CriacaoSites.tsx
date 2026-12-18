import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollReveal from "@/components/ui/scroll-reveal";
import SEOHead from "@/components/seo/SEOHead";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import WebPortfolioSection from "@/components/services/WebPortfolioSection";
import ProposalQualificationForm from "@/components/services/ProposalQualificationForm";
import { generateServiceData, organizationData } from "@/utils/seoData";
import webSystemsHeroBg from "@/assets/web-systems-hero-bg.jpg";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Code2,
  Cog,
  Cpu,
  FileSpreadsheet,
  Globe,
  Headphones,
  Landmark,
  Layers,
  LayoutGrid,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Sliders,
  Workflow,
  Wrench,
} from "lucide-react";

const CriacaoSites = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const websiteServices = [
    {
      icon: Globe,
      title: "Websites institucionais",
      description:
        "Estruturas profissionais que apresentam a identidade, serviços e credenciais da sua empresa com clareza e autoridade.",
    },
    {
      icon: Building2,
      title: "Websites corporativos",
      description:
        "Plataformas empresariais robustas desenhadas para fortalecer o posicionamento de marca e gerar novas oportunidades B2B.",
    },
    {
      icon: ShoppingCart,
      title: "Lojas virtuais",
      description:
        "Soluções de comércio electrónico preparadas para gestão de catálogo, encomendas e vendas online com segurança.",
    },
    {
      icon: LayoutGrid,
      title: "Portais empresariais",
      description:
        "Ambientes digitais completos para centralizar conteúdos, áreas reservadas, documentos e serviços para clientes ou parceiros.",
    },
    {
      icon: Landmark,
      title: "Websites para organizações e instituições",
      description:
        "Portais estruturados para instituições de ensino, ONGs, associações e entidades públicas com foco em transparência e alcance.",
    },
    {
      icon: RefreshCw,
      title: "Modernização de websites existentes",
      description:
        "Actualização tecnológica, visual e de performance para transformar websites antigos em ferramentas comerciais eficazes.",
    },
  ];

  const systemServices = [
    {
      icon: Layers,
      title: "Sistemas de gestão empresarial",
      description:
        "Controlo integrado de operações, clientes, inventário, equipas e indicadores de desempenho num só ambiente.",
    },
    {
      icon: FileSpreadsheet,
      title: "Sistemas de facturação",
      description:
        "Emissão organizada de faturas, recibos, vendas a dinheiro e relatórios financeiros com rigor e rapidez.",
    },
    {
      icon: Sliders,
      title: "Plataformas de gestão",
      description:
        "Painéis administrativos e operacionais feitos à medida para centralizar dados e apoiar decisões estratégicas.",
    },
    {
      icon: Code2,
      title: "Sistemas personalizados",
      description:
        "Desenvolvimento de software exclusivo adaptado às regras de negócio e particularidades da sua operação.",
    },
    {
      icon: Workflow,
      title: "Automatização de processos",
      description:
        "Redução de tarefas manuais e erros operacionais através de fluxos digitais automatizados e integrações.",
    },
    {
      icon: Cpu,
      title: "Plataformas digitais",
      description:
        "Aplicações web escaláveis, portais de clientes e soluções digitais prontas para acompanhar o crescimento da empresa.",
    },
  ];

  const differentials = [
    {
      icon: Building2,
      title: "Soluções adaptadas às necessidades empresariais",
      description:
        "Cada projecto nasce do entendimento real do modelo de negócio, do sector e das metas comerciais da sua empresa.",
    },
    {
      icon: Code2,
      title: "Desenvolvimento personalizado",
      description:
        "Construímos websites e sistemas sob medida, evitando soluções genéricas que limitam o crescimento operacional.",
    },
    {
      icon: Wrench,
      title: "Acompanhamento técnico",
      description:
        "Orientação clara em todas as fases do projecto, desde a definição de requisitos até à colocação em produção.",
    },
    {
      icon: Headphones,
      title: "Suporte e assistência",
      description:
        "Proximidade após a entrega para garantir estabilidade, actualizações e continuidade da sua operação digital.",
    },
    {
      icon: Award,
      title: "Compromisso com qualidade e funcionalidade",
      description:
        "Foco em desempenho, segurança, usabilidade e resultados concretos que geram retorno para o seu investimento.",
    },
  ];

  const hiringProcess = [
    {
      step: "01",
      title: "Apresentação das necessidades da empresa",
      description:
        "Recolhemos informações sobre o seu negócio, objectivos e desafios através do formulário de solicitação.",
    },
    {
      step: "02",
      title: "Análise técnica do projecto",
      description:
        "A nossa equipa avalia os requisitos funcionais, integrações necessárias e a arquitectura mais adequada.",
    },
    {
      step: "03",
      title: "Elaboração da proposta comercial",
      description:
        "Apresentamos uma proposta estruturada com escopo detalhado, prazos, entregáveis e condições de investimento.",
    },
    {
      step: "04",
      title: "Aprovação e contratação",
      description:
        "Formalizamos o acordo, definimos o cronograma oficial e iniciamos o planeamento técnico do projecto.",
    },
    {
      step: "05",
      title: "Desenvolvimento e implementação",
      description:
        "Executamos o design, a programação e os testes de qualidade com pontos de validação ao longo do processo.",
    },
    {
      step: "06",
      title: "Entrega e acompanhamento",
      description:
        "Publicamos a solução, orientamos a sua equipa e asseguramos suporte técnico para uma operação tranquila.",
    },
  ];

  const serviceStructuredData = generateServiceData({
    name: "Desenvolvimento de Websites Profissionais e Sistemas Empresariais",
    description:
      "Desenvolvimento de websites profissionais, portais institucionais, lojas virtuais e sistemas empresariais personalizados para empresas em Moçambique.",
    url: "https://www.lgtecserv.com/servicos/criacao-desenvolvimento-sites-profissionais-mocambique",
    price: "Sob proposta comercial",
  });

  return (
    <>
      <SEOHead
        title="Websites Profissionais e Sistemas Empresariais | LG TecServ Moçambique"
        description="Desenvolvemos websites profissionais e sistemas personalizados para empresas que procuram fortalecer a sua presença digital, modernizar processos e melhorar a gestão dos seus negócios."
        keywords="desenvolvimento de websites moçambique, sistemas empresariais maputo, sistemas de facturação moçambique, criação de sites empresariais, software personalizado, portais institucionais, LG TecServ"
        image="https://www.lgtecserv.com/lovable-uploads/criacao-sites-banner.webp"
        url="https://www.lgtecserv.com/servicos/criacao-desenvolvimento-sites-profissionais-mocambique"
        type="service"
        structuredData={[organizationData, serviceStructuredData]}
      />

      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header />
        <Breadcrumbs />

        <main className="flex-1">
          {/* SECÇÃO 1 — APRESENTAÇÃO PRINCIPAL */}
          <section className="relative py-16 md:py-24 lg:py-28 overflow-hidden bg-slate-100 border-b border-border/60">
            <div
              className="absolute inset-0 bg-cover bg-right-bottom md:bg-center"
              style={{ backgroundImage: `url(${webSystemsHeroBg})` }}
            />
            {/* Directional light scrim: keeps the skyline, globe & laptop clearly visible while guaranteeing crisp dark text contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/78 to-white/45 lg:bg-gradient-to-r lg:from-white/95 lg:via-white/82 lg:to-white/15" />

            <div className="container mx-auto px-4 relative z-10">
              <ScrollReveal>
                <div className="max-w-3xl text-left">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-primary/25 text-primary text-xs sm:text-sm font-bold uppercase tracking-wider mb-5 shadow-sm backdrop-blur-sm">
                    <Code2 className="w-4 h-4 text-primary" />
                    LG TecServ — Websites e Sistemas Empresariais
                  </div>

                  <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.12] mb-5 text-slate-950 drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
                    LEVAMOS A SUA EMPRESA PARA O PRÓXIMO NÍVEL COM TECNOLOGIA.
                  </h1>

                  <p className="text-base sm:text-xl text-slate-800 font-medium leading-relaxed max-w-2xl mb-8 bg-white/55 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none rounded-lg p-3 sm:p-0">
                    Desenvolvemos websites profissionais e sistemas personalizados para empresas que
                    procuram fortalecer a sua presença digital, modernizar processos e melhorar a
                    gestão dos seus negócios.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                    <Button
                      size="lg"
                      onClick={() => scrollToSection("solicitar-proposta")}
                      className="w-full sm:w-auto bg-gradient-primary hover:opacity-95 text-white font-bold tracking-wide px-8 py-6 text-base shadow-primary hover:scale-[1.02] transition-all duration-300"
                    >
                      SOLICITAR PROPOSTA COMERCIAL
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>

                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => scrollToSection("portfolio")}
                      className="w-full sm:w-auto border-slate-900/20 bg-white/90 text-slate-900 hover:bg-slate-900 hover:text-white px-7 py-6 text-base font-semibold shadow-sm backdrop-blur-sm"
                    >
                      Ver Projectos Desenvolvidos
                    </Button>
                  </div>

                  {/* Trust indicators */}
                  <div className="mt-10 pt-6 border-t border-slate-900/10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-800">
                    <div className="inline-flex items-center gap-2 bg-white/75 px-3 py-1.5 rounded-full backdrop-blur-sm border border-slate-200/80">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Websites & Sistemas Sob Medida</span>
                    </div>
                    <div className="inline-flex items-center gap-2 bg-white/75 px-3 py-1.5 rounded-full backdrop-blur-sm border border-slate-200/80">
                      <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                      <span>Foco em Empresas e Instituições</span>
                    </div>
                    <div className="inline-flex items-center gap-2 bg-white/75 px-3 py-1.5 rounded-full backdrop-blur-sm border border-slate-200/80">
                      <Cog className="w-4 h-4 text-secondary shrink-0" />
                      <span>Acompanhamento Técnico Dedicado</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* SECÇÃO DE CONVERSÃO — MINI-PORTFÓLIO + FORMULÁRIO DE QUALIFICAÇÃO LOGO APÓS O HERO */}
          <ProposalQualificationForm />

          {/* SECÇÃO 2 — DESENVOLVIMENTO DE WEBSITES */}
          <section id="websites" className="py-20 md:py-24 bg-background">
            <div className="container mx-auto px-4">
              <ScrollReveal>
                <div className="max-w-3xl mx-auto text-center mb-14">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                    <Globe className="w-4 h-4" />
                    Desenvolvimento de Websites
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                    Presença Digital que Gera{" "}
                    <span className="gradient-text">Credibilidade e Negócios</span>
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    Um website profissional é o principal ponto de validação da sua empresa no
                    mercado. Ele transmite confiança imediata, apresenta os seus serviços com
                    clareza e transforma pesquisas de potenciais clientes em novas oportunidades
                    comerciais.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {websiteServices.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <ScrollReveal key={service.title} delay={index * 75}>
                      <Card className="group h-full border border-border/70 hover:border-primary/40 hover:shadow-elegant transition-all duration-300 bg-card">
                        <CardContent className="p-7 flex flex-col h-full">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                            <Icon className="w-6 h-6" />
                          </div>
                          <h3 className="text-xl font-bold mb-2.5 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                            {service.description}
                          </p>
                        </CardContent>
                      </Card>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECÇÃO 3 — DESENVOLVIMENTO DE SISTEMAS */}
          <section
            id="sistemas"
            className="py-20 md:py-24 bg-muted/40 border-y border-border/60"
          >
            <div className="container mx-auto px-4">
              <ScrollReveal>
                <div className="max-w-3xl mx-auto text-center mb-14">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/15 text-secondary-dark dark:text-secondary text-xs font-semibold uppercase tracking-wider mb-4">
                    <Cpu className="w-4 h-4" />
                    Desenvolvimento de Sistemas Empresariais
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                    Sistemas Desenvolvidos à Medida da{" "}
                    <span className="gradient-text">Sua Operação</span>
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    Cada empresa tem fluxos de trabalho próprios. Desenvolvemos cada solução de
                    acordo com as necessidades operacionais específicas da sua organização,
                    trazendo maior controlo, produtividade e eficiência de gestão.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {systemServices.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <ScrollReveal key={service.title} delay={index * 75}>
                      <Card className="group h-full border border-border/70 hover:border-secondary/50 hover:shadow-elegant transition-all duration-300 bg-card">
                        <CardContent className="p-7 flex flex-col h-full">
                          <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-5 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                            <Icon className="w-6 h-6" />
                          </div>
                          <h3 className="text-xl font-bold mb-2.5 group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                            {service.description}
                          </p>
                        </CardContent>
                      </Card>
                    </ScrollReveal>
                  );
                })}
              </div>

              <div className="mt-12 text-center">
                <Button
                  size="lg"
                  onClick={() => scrollToSection("solicitar-proposta")}
                  className="bg-primary hover:bg-primary-dark text-white font-semibold px-7"
                >
                  Solicitar Análise Técnica do Meu Projecto
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </section>

          {/* SECÇÃO 4 — PORTFÓLIO E PROJECTOS */}
          <WebPortfolioSection
            onRequestProposal={() => scrollToSection("solicitar-proposta")}
          />

          {/* SECÇÃO 5 — PORQUÊ ESCOLHER A LG TECSERV? */}
          <section className="py-20 md:py-24 bg-background">
            <div className="container mx-auto px-4">
              <ScrollReveal>
                <div className="max-w-3xl mx-auto text-center mb-14">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                    <ShieldCheck className="w-4 h-4" />
                    Diferenciais LG TecServ
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                    Porquê Escolher a{" "}
                    <span className="gradient-text">LG TecServ?</span>
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    Unimos visão de negócio e capacidade técnica para entregar plataformas sólidas,
                    seguras e preparadas para sustentar o crescimento da sua empresa.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {differentials.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <ScrollReveal key={item.title} delay={index * 75}>
                      <Card className="h-full border border-border/70 bg-gradient-card hover:shadow-elegant transition-all duration-300">
                        <CardContent className="p-7 flex flex-col h-full">
                          <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                            <Icon className="w-5 h-5" />
                          </div>
                          <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                            {item.description}
                          </p>
                        </CardContent>
                      </Card>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </section>

          {/* SECÇÃO 6 — PROCESSO DE CONTRATAÇÃO */}
          <section className="py-20 md:py-24 bg-muted/40 border-t border-border/60">
            <div className="container mx-auto px-4">
              <ScrollReveal>
                <div className="max-w-3xl mx-auto text-center mb-14">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                    <Workflow className="w-4 h-4" />
                    Como Trabalhamos
                  </div>
                  <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                    Processo de{" "}
                    <span className="gradient-text">Contratação</span>
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    Um fluxo transparente e organizado do primeiro contacto até à entrega e
                    acompanhamento contínuo da sua solução.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {hiringProcess.map((item, index) => (
                  <ScrollReveal key={item.step} delay={index * 75}>
                    <Card className="relative h-full border border-border/70 bg-card hover:border-primary/40 hover:shadow-md transition-all duration-300">
                      <CardContent className="p-7">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="w-10 h-10 rounded-full bg-gradient-primary text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-sm">
                            {item.step}
                          </span>
                          <div className="h-px flex-1 bg-border" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </ScrollReveal>
                ))}
              </div>
              <div className="mt-12 text-center">
                <Button
                  size="lg"
                  onClick={() => scrollToSection("solicitar-proposta")}
                  className="bg-gradient-primary hover:opacity-95 text-white font-bold tracking-wide px-8 py-6 text-base shadow-primary"
                >
                  SOLICITAR PROPOSTA COMERCIAL
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default CriacaoSites;
