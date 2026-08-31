import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollReveal from "@/components/ui/scroll-reveal";
import FloatingElements from "@/components/ui/floating-elements";
import SEOHead from "@/components/seo/SEOHead";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { toast } from "sonner";
import { 
  Globe, 
  Code, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink, 
  ShieldCheck, 
  MessageSquare, 
  Search, 
  Smartphone, 
  Sparkles, 
  Rocket, 
  Laptop, 
  Briefcase, 
  CheckCircle,
  Clock,
  Layers,
  Send,
  Building2,
  Users,
  Tag,
  Euro,
  Info,
  Sliders
} from "lucide-react";
import { organizationData, portugalProfessionalServiceData, faqData } from "@/utils/seoData";

const Internacional = () => {
  const [formState, setFormState] = useState({
    nome: "",
    empresa: "",
    email: "",
    telefone: "",
    servico: "Websites & Landing Pages",
    descricao: "",
    orcamento: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectService = (serviceName: string) => {
    setFormState((prev) => ({ ...prev, servico: serviceName }));
    document.getElementById("contacto-internacional")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.nome || !formState.email || !formState.descricao) {
      toast.error("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setIsSubmitting(true);

    // Enviar mensagem formatada para WhatsApp como canal de conversão instantânea
    const message = `*Novo Pedido de Orçamento (Portugal/Internacional)*\n\n` +
      `*Nome:* ${formState.nome}\n` +
      `*Empresa:* ${formState.empresa || "Não informada"}\n` +
      `*Email:* ${formState.email}\n` +
      `*Telefone/WhatsApp:* ${formState.telefone || "Não informado"}\n` +
      `*Serviço:* ${formState.servico}\n` +
      `*Orçamento Aprox.:* ${formState.orcamento || "A combinar"}\n\n` +
      `*Descrição:* ${formState.descricao}`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=258869100005&text=${encodeURIComponent(message)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Obrigado pelo seu contacto! A redirecionar para atendimento direto...");
      window.open(whatsappUrl, "_blank");
    }, 600);
  };

  const mainServices = [
    {
      id: "servico-websites",
      number: "Serviço 01",
      title: "Websites & Landing Pages",
      icon: <Globe className="w-8 h-8 text-primary" />,
      description: "Criamos websites profissionais, modernos, responsivos e orientados para apresentar empresas, serviços, produtos e gerar contactos no mercado português.",
      features: [
        "Websites empresariais",
        "Landing pages de alta conversão",
        "Websites institucionais",
        "Sites profissionais",
        "Otimização para dispositivos móveis",
        "Estrutura preparada para SEO em Portugal"
      ],
      ctaText: "Quero criar o meu website"
    },
    {
      id: "servico-sistemas",
      number: "Serviço 02",
      title: "Sistemas & Soluções Digitais",
      icon: <Code className="w-8 h-8 text-primary" />,
      description: "Desenvolvemos sistemas web, plataformas e soluções digitais personalizadas para otimizar os processos do seu negócio.",
      features: [
        "Sistemas de gestão web",
        "Plataformas web sob medida",
        "Aplicações SaaS",
        "Sistemas personalizados",
        "Automação de processos",
        "Soluções digitais para empresas"
      ],
      ctaText: "Falar sobre o meu projeto"
    },
    {
      id: "servico-marketing",
      number: "Serviço 03",
      title: "Marketing Digital",
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      description: "Ajudamos empresas a melhorar a sua presença digital e a alcançar potenciais clientes em Portugal através de estratégias orientadas a resultados.",
      features: [
        "Meta Ads (Facebook & Instagram Ads)",
        "Google Ads (Pesquisa & Display)",
        "Gestão estratégica de redes sociais",
        "Estratégia digital integrada",
        "Geração contínua de leads",
        "Otimização da presença online"
      ],
      ctaText: "Quero melhorar a minha presença digital"
    }
  ];

  // Estrutura de Preços Comerciais (Fácil Edição)
  const pricingData = [
    {
      serviceNumber: "Serviço 01",
      serviceTitle: "Websites & Landing Pages",
      formOption: "Websites & Landing Pages",
      icon: <Globe className="w-6 h-6 text-primary" />,
      items: [
        { label: "Landing Page", price: "Desde €250" },
        { label: "Website Profissional", price: "Desde €450" },
        { label: "Loja Online", price: "Desde €750" }
      ],
      supportText: "Desenvolvemos soluções profissionais, responsivas e preparadas para ajudar a sua empresa a apresentar os seus serviços, produtos e captar novos contactos.",
      ctaText: "Pedir orçamento"
    },
    {
      serviceNumber: "Serviço 02",
      serviceTitle: "Sistemas & Soluções Digitais",
      formOption: "Sistemas & Soluções Digitais",
      icon: <Code className="w-6 h-6 text-primary" />,
      items: [
        { label: "Sistemas Web", price: "Desde €1.200" },
        { label: "Plataformas Personalizadas", price: "Desde €1.500" },
        { label: "SaaS e soluções mais complexas", price: "Sob orçamento" }
      ],
      supportText: "Desenvolvemos sistemas e plataformas adaptadas aos processos e necessidades específicas de cada negócio.",
      ctaText: "Falar sobre o meu projeto"
    },
    {
      serviceNumber: "Serviço 03",
      serviceTitle: "Marketing Digital",
      formOption: "Marketing Digital",
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      items: [
        { label: "Gestão de Marketing Digital", price: "Desde €250/mês" },
        { label: "Gestão de Redes Sociais", price: "Desde €200/mês" },
        { label: "Meta Ads / Google Ads", price: "Desde €250/mês" }
      ],
      supportText: "O investimento em publicidade (valor pago ao Meta ou Google) não está incluído nos valores de gestão. O orçamento de anúncios é pago separadamente pelo cliente diretamente à plataforma ou de acordo com o modelo definido no contrato.",
      ctaText: "Quero melhorar a minha presença digital"
    }
  ];

  const clientProjects = [
    {
      title: "Colégio Enko Sêkeleka",
      category: "Website Institucional / Profissional",
      description: "Plataforma web institucional desenvolvida para apresentar a oferta educativa internacional, instalações e serviços do colégio.",
      url: "https://www.enkosekeleka.com",
      image: "/lovable-uploads/enko-sekeleka-preview.png"
    },
    {
      title: "Borges Comercial",
      category: "Loja Virtual / E-commerce",
      description: "Plataforma de comércio eletrónico completa para apresentação e venda online de catálogo de produtos empresariais.",
      url: "https://www.borgescomercial.com",
      image: "/lovable-uploads/borges-comercial-preview.png"
    },
    {
      title: "Bochele Microcrédito",
      category: "Sistema de Microcrédito",
      description: "Solução digital e sistema para gestão e simulação de serviços financeiros de microcrédito.",
      url: "https://bochelmicrocredito.com",
      image: "/lovable-uploads/bochele-microcredito-preview.png"
    },
    {
      title: "DC Service",
      category: "Website Empresarial Internacional",
      description: "Website profissional desenvolvido para uma empresa que atua com serviços dentro e fora de Moçambique.",
      url: "https://www.dcservice.co.mz",
      image: "/lovable-uploads/dc-service-preview.png"
    }
  ];

  const ownProducts = [
    {
      title: "Mozvita",
      category: "Plataforma SaaS / Criador de CVs",
      description: "Plataforma digital intuitiva desenvolvida para a criação, personalização e download de currículos profissionais.",
      url: "https://mozvita.online"
    },
    {
      title: "FatureAqui",
      category: "Sistema de Gestão & Faturação",
      description: "Sistema web desenvolvido para simplificar a gestão comercial, faturação e controlo financeiro de negócios.",
      url: "https://fatureaqui.com"
    },
    {
      title: "Imersão Completa",
      category: "Plataforma de Aprendizagem & Comunidade",
      description: "Ambiente digital interativo focado na disponibilização de conteúdos educativos e gestão de comunidade.",
      url: "https://imersaocompleta.info"
    }
  ];

  const processSteps = [
    { number: "01", title: "Conversamos", description: "Compreendemos o negócio, necessidades e objetivos." },
    { number: "02", title: "Analisamos", description: "Identificamos a melhor solução para o projeto." },
    { number: "03", title: "Apresentamos", description: "Enviamos proposta com solução, prazo e investimento." },
    { number: "04", title: "Desenvolvemos", description: "Executamos o projeto mantendo o cliente informado." },
    { number: "05", title: "Revemos", description: "O cliente analisa e solicita os ajustes necessários." },
    { number: "06", title: "Entregamos", description: "Publicamos ou entregamos a solução final." },
    { number: "07", title: "Acompanhamos", description: "Disponibilizamos suporte após a entrega, de acordo com o serviço contratado." }
  ];

  const whyChooseBenefits = [
    {
      title: "Atendimento Remoto",
      description: "Podemos trabalhar com empresas independentemente da sua localização, com reuniões virtuais e acompanhamento ágil."
    },
    {
      title: "Comunicação em Português",
      description: "Facilitamos a comunicação com empresas portuguesas e outros mercados lusófonos sem barreiras linguísticas."
    },
    {
      title: "Soluções Personalizadas",
      description: "Cada projeto é desenvolvido rigorosamente de acordo com as necessidades e metas reais do seu negócio."
    },
    {
      title: "Processo Transparente",
      description: "O cliente sabe exatamente o que será desenvolvido, quanto irá investir e quais são os prazos de cada etapa."
    },
    {
      title: "Experiência Prática",
      description: "Apresentamos projetos reais e plataformas em produção que podem ser visitadas e verificadas online."
    },
    {
      title: "Tecnologia Moderna",
      description: "Utilizamos ferramentas e tecnologias de ponta adequadas para garantir velocidade, segurança e escalabilidade."
    }
  ];

  const faqItems = [
    {
      question: "A LG TecServ trabalha com empresas em Portugal?",
      answer: "Sim. Estamos a expandir a nossa atuação internacional e disponibilizamos serviços digitais para empresas e profissionais em Portugal."
    },
    {
      question: "A LG TecServ está sediada em Portugal?",
      answer: "Não. A LG TecServ é uma empresa sediada em Moçambique e trabalha remotamente com clientes e parceiros."
    },
    {
      question: "Podem criar um website para uma empresa portuguesa?",
      answer: "Sim. Desenvolvemos websites empresariais, institucionais, landing pages e lojas online totalmente adaptados ao mercado português."
    },
    {
      question: "Desenvolvem sistemas personalizados?",
      answer: "Sim. Desenvolvemos sistemas web, plataformas e soluções digitais adaptadas às necessidades de cada projeto."
    },
    {
      question: "Trabalham remotamente?",
      answer: "Sim. O processo de comunicação, desenvolvimento, revisão e entrega pode ser realizado remotamente com total eficácia."
    },
    {
      question: "Como posso pedir um orçamento?",
      answer: "Através do formulário de contacto presente nesta página ou dos canais de comunicação disponibilizados (WhatsApp e E-mail)."
    }
  ];

  const faqStructuredData = faqData(faqItems);

  const pageServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Criação de Websites, Sistemas Web e Marketing Digital para Portugal",
    "provider": {
      "@type": "Organization",
      "name": "LG TecServ",
      "url": "https://www.lgtecserv.com"
    },
    "areaServed": {
      "@type": "Country",
      "name": "Portugal"
    },
    "description": "Desenvolvimento de websites profissionais, sistemas web e marketing digital para empresas em Portugal e mercados internacionais."
  };

  return (
    <>
      <SEOHead
        title="Criação de Websites, Sistemas e Marketing Digital | LG TecServ Portugal"
        description="Criação de websites profissionais, desenvolvimento de sistemas web e estratégias de marketing digital para empresas em Portugal. Soluções tecnológicas inovadoras desenvolvidas em Moçambique com atendimento remoto."
        keywords="criação de websites em Portugal, desenvolvimento de websites, criação de sites profissionais, desenvolvimento web, desenvolvimento de lojas online, criação de lojas virtuais, desenvolvimento de sistemas web, soluções digitais para empresas, marketing digital em Portugal, gestão de redes sociais, Google Ads, Meta Ads, agência digital, desenvolvimento de software, soluções digitais para empresas portuguesas"
        url="https://www.lgtecserv.com/internacional"
        type="website"
        locale="pt_PT"
        targetCountry="PT"
        structuredData={[organizationData, portugalProfessionalServiceData, pageServiceSchema, faqStructuredData]}
      />

      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <Breadcrumbs />

        {/* Hero Section */}
        <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background">
          <FloatingElements />
          <div className="container mx-auto px-4 relative z-10">
            <ScrollReveal>
              <div className="max-w-4xl mx-auto text-center">
                {/* Badges / Destaques de Expansão */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs sm:text-sm font-medium mb-6 animate-fade-in shadow-sm">
                  <span>🇲🇿 Baseados em Moçambique</span>
                  <span className="opacity-40">•</span>
                  <span>🌍 Atendimento internacional</span>
                  <span className="opacity-40">•</span>
                  <span>🇵🇹 Expansão para Portugal</span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
                  Soluções digitais para empresas que <span className="gradient-text">querem crescer</span>
                </h1>

                <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
                  Criamos websites, sistemas e estratégias digitais orientadas a resultados para empresas em Portugal e outros mercados internacionais.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto bg-gradient-primary shadow-primary hover:scale-105 transition-transform duration-300 text-base font-semibold px-8 py-6"
                    onClick={() => {
                      document.getElementById("contacto-internacional")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Pedir orçamento
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full sm:w-auto border-2 hover:bg-muted text-base font-semibold px-8 py-6"
                    onClick={() => {
                      document.getElementById("precos-transparentes")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Ver preços & serviços
                  </Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Posicionamento Transparente */}
        <section className="py-16 bg-muted/30 border-y border-border/50">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                  Quem Somos & O Nosso Posicionamento
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
                  A <strong>LG TecServ</strong> é uma empresa moçambicana especializada em soluções digitais e tecnológicas. 
                  Depois de desenvolvermos projetos para diferentes necessidades no mercado moçambicano, estamos a expandir a nossa atuação para mercados internacionais, começando por <strong>Portugal</strong>.
                </p>
                
                <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 border border-primary/20 shadow-sm max-w-2xl mx-auto">
                  <p className="text-xl sm:text-2xl font-bold text-primary">
                    "Tecnologia desenvolvida em África, preparada para negócios sem fronteiras."
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Os 3 Serviços Principais */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Serviços Focados</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4">
                  Soluções Digitais para o <span className="gradient-text">Seu Negócio</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Concentramos a nossa atuação internacional em 3 pilares tecnológicos fundamentais para acelerar empresas e marcas.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {mainServices.map((service, index) => (
                <ScrollReveal key={service.id} delay={index * 150}>
                  <Card className="h-full flex flex-col justify-between hover:shadow-2xl transition-all duration-300 border-border/60 bg-gradient-card">
                    <CardHeader className="p-8">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/10 text-primary">
                          {service.number}
                        </span>
                        <div className="p-3 rounded-xl bg-primary/10">
                          {service.icon}
                        </div>
                      </div>
                      <CardTitle className="text-2xl font-bold mb-3">{service.title}</CardTitle>
                      <CardDescription className="text-base text-muted-foreground leading-relaxed">
                        {service.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="px-8 pb-8 pt-0 flex-grow flex flex-col justify-between">
                      <ul className="space-y-3 mb-8">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-sm">
                            <CheckCircle2 className="w-4 h-4 text-primary mt-1 mr-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button 
                        className="w-full bg-primary hover:bg-primary-dark text-white font-medium"
                        onClick={() => handleSelectService(service.title)}
                      >
                        {service.ctaText}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* NOVA SEÇÃO: PREÇOS TRANSPARENTES PARA COMECAR */}
        <section id="precos-transparentes" className="py-16 md:py-24 bg-muted/20 border-t border-border/50">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Investimento Estimado</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4">
                  Preços Transparentes <span className="gradient-text">para Começar</span>
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                  Valores iniciais para os nossos principais serviços. Cada projeto é analisado individualmente para apresentar uma proposta adequada às necessidades do negócio.
                </p>
              </div>
            </ScrollReveal>

            {/* Cartões de Preços */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {pricingData.map((pkg, index) => (
                <ScrollReveal key={index} delay={index * 150}>
                  <Card className="h-full flex flex-col justify-between border-border/60 shadow-lg hover:shadow-xl transition-all duration-300 bg-card">
                    <CardHeader className="p-8 pb-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-primary/10 text-primary">
                          {pkg.serviceNumber}
                        </span>
                        <div className="p-2.5 rounded-lg bg-primary/10">
                          {pkg.icon}
                        </div>
                      </div>
                      <CardTitle className="text-2xl font-bold">{pkg.serviceTitle}</CardTitle>
                    </CardHeader>
                    
                    <CardContent className="px-8 pb-8 pt-2 flex-grow flex flex-col justify-between">
                      <div>
                        {/* Lista de Valores */}
                        <div className="space-y-4 my-6 p-4 rounded-xl bg-muted/40 border border-border/40">
                          {pkg.items.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between border-b border-border/30 last:border-0 pb-3 last:pb-0">
                              <span className="text-sm font-semibold text-foreground">{item.label}</span>
                              <span className="text-sm font-extrabold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                                {item.price}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Texto de Apoio */}
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">
                          {pkg.supportText}
                        </p>
                      </div>

                      {/* CTA do Bloco */}
                      <Button 
                        className="w-full bg-gradient-primary shadow-primary hover:scale-[1.02] transition-transform text-white font-semibold py-5"
                        onClick={() => handleSelectService(pkg.formOption)}
                      >
                        {pkg.ctaText}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>

            {/* Nota de Transparência */}
            <ScrollReveal delay={200}>
              <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border/60 shadow-sm max-w-4xl mx-auto text-center space-y-3">
                <div className="inline-flex items-center gap-2 text-primary font-bold text-sm">
                  <Info className="w-4 h-4" />
                  <span>Nota de Transparência Comercial</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Os valores apresentados são preços iniciais e podem variar de acordo com a complexidade, funcionalidades, número de páginas, integrações, volume de trabalho e necessidades específicas de cada projeto.
                </p>
                <p className="text-xs sm:text-sm font-semibold text-foreground leading-relaxed">
                  Após uma breve análise do projeto, apresentamos uma proposta personalizada com o âmbito, prazo e investimento.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SEÇÃO: PRECISA DE UMA SOLUÇÃO PERSONALIZADA? */}
        <section className="py-16 bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 border-y border-border/50">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <div className="p-3 rounded-full bg-primary/10 text-primary w-fit mx-auto mb-4">
                  <Sliders className="w-8 h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
                  Precisa de uma solução personalizada?
                </h3>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
                  Nem todos os projetos cabem num plano. Se a sua empresa precisa de uma solução específica, podemos analisar o projeto e apresentar uma proposta personalizada.
                </p>
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-6 shadow-md hover:scale-105 transition-transform"
                  onClick={() => handleSelectService("Solução Personalizada")}
                >
                  Solicitar proposta
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Projetos Realizados (Clientes em Moçambique) */}
        <section id="projetos-realizados" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Portfólio Real</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4">
                  Conheça Alguns dos <span className="gradient-text">Nossos Trabalhos</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Antes da nossa expansão internacional, já desenvolvemos diferentes soluções digitais para empresas e projetos em Moçambique. Conheça alguns dos trabalhos realizados pela LG TecServ.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {clientProjects.map((project, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <Card className="overflow-hidden h-full flex flex-col justify-between hover:shadow-xl transition-all duration-300 border-border/60 bg-card">
                    <div className="aspect-video w-full overflow-hidden relative group">
                      <img 
                        src={project.image} 
                        alt={`Projeto ${project.title}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <a 
                          href={project.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-4 py-2 rounded-lg bg-white text-black font-semibold text-sm shadow-lg hover:bg-gray-100 transition-colors"
                        >
                          Visitar projeto
                          <ExternalLink className="w-4 h-4 ml-2" />
                        </a>
                      </div>
                    </div>
                    <CardHeader className="p-6">
                      <span className="text-xs font-semibold text-primary tracking-wide uppercase mb-1">
                        {project.category}
                      </span>
                      <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                      <CardDescription className="text-sm text-muted-foreground mt-2 leading-relaxed">
                        {project.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="px-6 pb-6 pt-0">
                      <a 
                        href={project.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
                      >
                        Visitar projeto
                        <ExternalLink className="w-4 h-4 ml-1.5" />
                      </a>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>

            {/* Projetos e Sistemas Próprios */}
            <div className="pt-10 border-t border-border/60">
              <ScrollReveal>
                <div className="text-center mb-12 max-w-3xl mx-auto">
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                    Também desenvolvemos as <span className="gradient-text">nossas próprias soluções</span>
                  </h3>
                  <p className="text-muted-foreground text-base">
                    Além de desenvolver soluções para clientes, a LG TecServ também cria e mantém produtos e plataformas digitais próprios.
                  </p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ownProducts.map((prod, idx) => (
                  <ScrollReveal key={idx} delay={idx * 100}>
                    <Card className="p-6 h-full flex flex-col justify-between hover:shadow-lg transition-shadow border-border/60 bg-gradient-card">
                      <div>
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider block mb-2">
                          {prod.category}
                        </span>
                        <h4 className="text-xl font-bold mb-2">{prod.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                          {prod.description}
                        </p>
                      </div>
                      <a 
                        href={prod.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
                      >
                        Visitar produto
                        <ExternalLink className="w-4 h-4 ml-1.5" />
                      </a>
                    </Card>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Elementos de Credibilidade */}
        <section className="py-16 md:py-20 bg-muted/20 border-t border-border/50">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="max-w-4xl mx-auto text-center mb-12">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Transparência & Confiança</span>
                <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
                  Construímos Credibilidade Através de <span className="gradient-text">Factos Reais</span>
                </h2>
                <p className="text-muted-foreground text-base sm:text-lg">
                  Não utilizamos números inventados ou avaliações fictícias. A nossa credibilidade assenta em resultados comprováveis.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { title: "Experiência Real", desc: "Projetos já desenvolvidos e em pleno funcionamento." },
                { title: "Portfólio Verificável", desc: "Links diretos para websites e plataformas ativas." },
                { title: "Transparência Total", desc: "Comunicação clara sobre a nossa origem e expansão." },
                { title: "Processo Profissional", desc: "Metodologia bem definida do início ao acompanhamento." },
                { title: "Tecnologia Moderna", desc: "Stack de desenvolvimento atual e preparada para escala." }
              ].map((item, index) => (
                <ScrollReveal key={index} delay={index * 80}>
                  <Card className="p-5 text-center h-full border-border/60 bg-gradient-card">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base mb-2">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Como Trabalhamos (Processo em 7 passos) */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Metodologia</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4">
                  Um Processo <span className="gradient-text">Simples e Transparente</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Saiba exatamente o que esperar de cada etapa do desenvolvimento do seu projeto.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, index) => (
                <ScrollReveal key={step.number} delay={index * 80}>
                  <Card className="p-6 h-full border-border/60 bg-card hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-3 mb-4">
                      <span className="text-2xl font-extrabold text-primary">{step.number}</span>
                      <h3 className="text-lg font-bold">{step.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Por Que Trabalhar com a LG TecServ */}
        <section className="py-16 md:py-24 bg-muted/20 border-t border-border/50">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Vantagens Competitivas</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4">
                  Porquê Trabalhar com a <span className="gradient-text">LG TecServ?</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Oferecemos soluções sob medida com atendimento próximo e foco absoluto na entrega de valor.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {whyChooseBenefits.map((benefit, idx) => (
                <ScrollReveal key={idx} delay={idx * 100}>
                  <Card className="p-8 h-full border-border/60 bg-gradient-card">
                    <div className="p-3 rounded-xl bg-primary/10 w-fit text-primary mb-5">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Expansão Internacional */}
        <section className="py-16 bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 border-y border-border/50">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 text-primary mb-4">
                  <Globe className="w-8 h-8" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  De Moçambique para <span className="gradient-text">Novos Mercados</span>
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
                  A LG TecServ nasceu em Moçambique e desenvolveu a sua experiência através de projetos reais para o mercado nacional.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
                  Agora estamos a dar um novo passo: expandir os nossos serviços digitais para empresas internacionais, começando por <strong>Portugal</strong>. Estamos disponíveis para colaborar com empresas, profissionais e projetos que procuram soluções digitais profissionais.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* FAQ — SEO Portugal */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Perguntas Frequentes</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4">
                  Dúvidas sobre a <span className="gradient-text">Nossa Atuação</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Respostas transparentes para as questões mais comuns das empresas em Portugal.
                </p>
              </div>
            </ScrollReveal>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full space-y-4">
                {faqItems.map((item, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border border-border/60 rounded-xl px-6 bg-card">
                    <AccordionTrigger className="text-base sm:text-lg font-semibold py-5 hover:text-primary transition-colors text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-sm sm:text-base">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA Final & Formulário de Contacto */}
        <section id="contacto-internacional" className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background border-t border-border/50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <div className="text-center mb-12">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                    Tem um projeto em <span className="gradient-text">mente?</span>
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Vamos conversar sobre como a tecnologia pode ajudar o seu negócio a crescer em Portugal e no mercado internacional.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <Card className="p-6 sm:p-10 border-border/60 shadow-xl bg-card">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Seu Nome *</label>
                        <Input
                          name="nome"
                          value={formState.nome}
                          onChange={handleInputChange}
                          placeholder="Ex: João Silva"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Empresa</label>
                        <Input
                          name="empresa"
                          value={formState.empresa}
                          onChange={handleInputChange}
                          placeholder="Ex: Empresa Lda"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold mb-2">E-mail de Contacto *</label>
                        <Input
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleInputChange}
                          placeholder="Ex: contacto@empresa.pt"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Telefone / WhatsApp</label>
                        <Input
                          name="telefone"
                          value={formState.telefone}
                          onChange={handleInputChange}
                          placeholder="Ex: +351 912 345 678"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Tipo de Serviço</label>
                        <select
                          name="servico"
                          value={formState.servico}
                          onChange={handleInputChange}
                          className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        >
                          <option value="Websites & Landing Pages">Websites & Landing Pages</option>
                          <option value="Landing Page">Landing Page (€250+)</option>
                          <option value="Website Profissional">Website Profissional (€450+)</option>
                          <option value="Loja Online">Loja Online (€750+)</option>
                          <option value="Sistemas & Soluções Digitais">Sistemas & Soluções Digitais (€1.200+)</option>
                          <option value="Marketing Digital">Marketing Digital (€200-250+/mês)</option>
                          <option value="Solução Personalizada">Solução Personalizada</option>
                          <option value="Outro Serviço">Outro Serviço</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Orçamento Aproximado (opcional)</label>
                        <Input
                          name="orcamento"
                          value={formState.orcamento}
                          onChange={handleInputChange}
                          placeholder="Ex: €250 - €1.500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Descrição do Projeto *</label>
                      <Textarea
                        name="descricao"
                        rows={4}
                        value={formState.descricao}
                        onChange={handleInputChange}
                        placeholder="Descreva brevemente o seu projeto, objetivos e requisitos..."
                        required
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-2">
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full sm:w-auto bg-gradient-primary shadow-primary text-base font-semibold px-8 py-6"
                      >
                        {isSubmitting ? "A enviar..." : "Pedir orçamento"}
                        <Send className="w-4 h-4 ml-2" />
                      </Button>
                      <Button 
                        type="button"
                        variant="outline"
                        className="w-full sm:w-auto text-base font-semibold px-8 py-6"
                        onClick={() => {
                          window.open("https://api.whatsapp.com/send?phone=258869100005&text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20a%20LG%20TecServ%20sobre%20um%20projeto%20para%20Portugal.", "_blank");
                        }}
                      >
                        Falar com a LG TecServ (WhatsApp)
                      </Button>
                    </div>
                  </form>
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Internacional;
