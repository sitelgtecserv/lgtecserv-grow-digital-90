import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { metaPixel } from "@/utils/metaPixel";
import { portfolioProjects } from "@/components/services/WebPortfolioSection";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  DollarSign,
  ExternalLink,
  Layers,
  MessageCircle,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";

interface QualificationFormData {
  // Etapa 1 — Identificação
  fullName: string;
  phone: string;
  email: string;
  role: string;
  // Etapa 2 — Informações da Empresa
  companyName: string;
  sector: string;
  operatingTime: string;
  // Etapa 3 — Necessidade do Projecto
  serviceType: string;
  hasWebsite: string;
  projectGoal: string;
  // Etapa 4 — Capacidade de Investimento
  budget: string;
  timeline: string;
}

const INITIAL_DATA: QualificationFormData = {
  fullName: "",
  phone: "",
  email: "",
  role: "",
  companyName: "",
  sector: "",
  operatingTime: "",
  serviceType: "",
  hasWebsite: "",
  projectGoal: "",
  budget: "",
  timeline: "",
};

const ROLE_OPTIONS = [
  "Proprietário(a)",
  "Director(a)",
  "Gestor(a)",
  "Responsável de TI",
  "Outro",
];

const SECTOR_OPTIONS = [
  "Comércio",
  "Construção civil",
  "Saúde",
  "Educação",
  "Consultoria",
  "Transporte e logística",
  "Hotelaria e restauração",
  "Indústria",
  "Outro",
];

const OPERATING_TIME_OPTIONS = [
  "Sim, há mais de 5 anos",
  "Sim, entre 2 e 5 anos",
  "Sim, há menos de 2 anos",
  "Ainda está em fase de criação",
];

const SERVICE_OPTIONS = [
  "Desenvolvimento de website empresarial",
  "Loja virtual",
  "Portal institucional",
  "Sistema de gestão",
  "Sistema personalizado",
  "Modernização de website ou sistema existente",
];

const HAS_WEBSITE_OPTIONS = [
  "Sim",
  "Não",
  "Sim, mas precisa de actualização",
];

const BUDGET_OPTIONS = [
  "Menos de 10.000 MT",
  "Entre 10.000 e 25.000 MT",
  "Entre 25.000 e 50.000 MT",
  "Entre 50.000 e 100.000 MT",
  "Acima de 100.000 MT",
  "Ainda precisamos de uma orientação sobre o investimento",
];

const TIMELINE_OPTIONS = [
  "Imediatamente",
  "Dentro de 30 dias",
  "Entre 1 e 3 meses",
  "Entre 3 e 6 meses",
  "Apenas estou a pesquisar fornecedores",
];

const STEPS = [
  { id: 1, title: "Identificação", icon: User },
  { id: 2, title: "Empresa", icon: Building2 },
  { id: 3, title: "Projecto", icon: Layers },
  { id: 4, title: "Investimento", icon: DollarSign },
];

const WHATSAPP_NUMBER = "258869100005";

const generateReferenceCode = () => {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `LG-${year}-${randomPart}`;
};

const ProposalQualificationForm = () => {
  const [step, setStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const [formData, setFormData] = useState<QualificationFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Partial<Record<keyof QualificationFormData, string>>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [referenceCode, setReferenceCode] = useState<string>("");
  const formCardRef = useRef<HTMLDivElement>(null);

  const scrollToFormTop = () => {
    requestAnimationFrame(() => {
      formCardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const updateField = <K extends keyof QualificationFormData>(
    field: K,
    value: QualificationFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Partial<Record<keyof QualificationFormData, string>> = {};

    if (currentStep === 1) {
      if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
        newErrors.fullName = "Por favor, indique o seu nome completo.";
      }
      if (!formData.phone.trim() || formData.phone.replace(/\D/g, "").length < 8) {
        newErrors.phone = "Indique um número de telefone/WhatsApp válido.";
      }
      if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        newErrors.email = "Indique um e-mail profissional válido.";
      }
      if (!formData.role) {
        newErrors.role = "Seleccione a sua função na empresa.";
      }
    }

    if (currentStep === 2) {
      if (!formData.companyName.trim()) {
        newErrors.companyName = "Por favor, indique o nome da sua empresa ou instituição.";
      }
      if (!formData.sector) {
        newErrors.sector = "Seleccione o sector de actividade.";
      }
      if (!formData.operatingTime) {
        newErrors.operatingTime = "Indique há quanto tempo a empresa está em funcionamento.";
      }
    }

    if (currentStep === 3) {
      if (!formData.serviceType) {
        newErrors.serviceType = "Seleccione o serviço que pretende contratar.";
      }
      if (!formData.hasWebsite) {
        newErrors.hasWebsite = "Indique se a sua empresa já possui website.";
      }
      if (!formData.projectGoal.trim() || formData.projectGoal.trim().length < 10) {
        newErrors.projectGoal = "Descreva brevemente o principal objectivo do projecto.";
      }
    }

    if (currentStep === 4) {
      if (!formData.budget) {
        newErrors.budget = "Seleccione a faixa de investimento prevista.";
      }
      if (!formData.timeline) {
        newErrors.timeline = "Indique quando pretende iniciar o projecto.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setDirection(1);
      setStep((prev) => Math.min(prev + 1, 4));
      scrollToFormTop();
    } else {
      scrollToFormTop();
    }
  };

  const handleBack = () => {
    setErrors({});
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 1));
    scrollToFormTop();
  };

  const handleStepClick = (targetStep: number) => {
    if (targetStep < step) {
      setErrors({});
      setDirection(-1);
      setStep(targetStep);
      scrollToFormTop();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) {
      scrollToFormTop();
      return;
    }

    const code = generateReferenceCode();
    setReferenceCode(code);
    setSubmitted(true);
    scrollToFormTop();

    // Track qualified lead conversion in Meta Pixel
    metaPixel.lead();
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Olá, equipa comercial da LG TecServ!`,
      `Acabei de submeter uma solicitação de proposta comercial pelo website.`,
      ``,
      `*Referência:* ${referenceCode}`,
      `*Nome:* ${formData.fullName.trim()}`,
      `*Função:* ${formData.role}`,
      `*Telefone/WhatsApp:* ${formData.phone.trim()}`,
      `*E-mail:* ${formData.email.trim()}`,
      ``,
      `*Empresa:* ${formData.companyName.trim()}`,
      `*Sector:* ${formData.sector}`,
      `*Tempo em funcionamento:* ${formData.operatingTime}`,
      ``,
      `*Serviço pretendido:* ${formData.serviceType}`,
      `*Já possui website:* ${formData.hasWebsite}`,
      `*Orçamento previsto:* ${formData.budget}`,
      `*Prazo de início:* ${formData.timeline}`,
      `*Objectivo principal:* ${formData.projectGoal.trim()}`,
    ];

    return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleReset = () => {
    setFormData(INITIAL_DATA);
    setErrors({});
    setDirection(-1);
    setStep(1);
    setSubmitted(false);
    setReferenceCode("");
    scrollToFormTop();
  };

  const OptionButton = ({
    selected,
    label,
    onClick,
  }: {
    selected: boolean;
    label: string;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200 active:scale-[0.985] flex items-center justify-between gap-3 ${
        selected
          ? "border-primary bg-primary/10 text-primary shadow-sm ring-1 ring-primary"
          : "border-border bg-background hover:border-primary/40 hover:bg-muted/40 text-foreground"
      }`}
    >
      <span>{label}</span>
      <span
        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-all duration-200 ${
          selected ? "border-primary bg-primary scale-110" : "border-muted-foreground/40"
        }`}
      >
        {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
      </span>
    </button>
  );

  return (
    <section
      id="solicitar-proposta"
      className="relative py-16 md:py-20 bg-gradient-to-br from-slate-950 via-[#0d244c] to-[#133266] text-white overflow-hidden scroll-mt-20"
    >
      {/* Decorative vibrant glows & subtle tech grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-blue-500/25 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-28 -right-20 w-96 h-96 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Mini-Portfólio Compacto (Prova Social Imediata Antes do Formulário) */}
          <div className="mb-12">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-blue-200/90">
                Projectos Reais Desenvolvidos pela LG TecServ
              </p>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-1 text-xs font-semibold text-orange-300 hover:text-orange-200 transition-colors"
              >
                Ver portfólio completo
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {portfolioProjects.map((project) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 p-2.5 rounded-xl border border-white/15 bg-white/[0.07] hover:bg-white/[0.14] hover:border-blue-300/40 backdrop-blur-md shadow-lg transition-all duration-200"
                >
                  <div className="w-14 h-11 rounded-lg overflow-hidden bg-slate-900 shrink-0 border border-white/15">
                    <img
                      src={project.image}
                      alt={project.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <span className="font-display text-xs font-bold text-white truncate group-hover:text-sky-300 transition-colors">
                        {project.name}
                      </span>
                      <ExternalLink className="w-3 h-3 text-blue-200/70 group-hover:text-sky-300 shrink-0" />
                    </div>
                    <p className="text-[11px] text-slate-300/85 truncate">
                      {project.domain}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Chamada de Acção Organizada e Focada em Conversão */}
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-400/35 text-orange-200 text-xs font-semibold uppercase tracking-[0.12em] mb-5 backdrop-blur-sm">
              <ClipboardCheck className="w-4 h-4 text-orange-300" />
              Proposta Comercial Personalizada
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.65rem] font-extrabold tracking-tight text-white leading-[1.18] text-balance mb-4">
              Precisa de um{" "}
              <span className="bg-gradient-to-r from-sky-300 via-blue-200 to-orange-300 bg-clip-text text-transparent">
                Website ou Sistema
              </span>
              <br className="hidden sm:block" /> para a Sua Empresa?
            </h2>

            <p className="text-slate-200/90 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6">
              Preencha o formulário abaixo e envie-nos o seu pedido. Em menos de 2
              minutos, a nossa equipa recebe os dados para preparar uma proposta à
              medida do seu negócio.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-medium text-blue-100">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Proposta sob medida
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Diagnóstico em 4 etapas rápidas
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Continuidade imediata no WhatsApp
              </span>
            </div>
          </div>

          <div ref={formCardRef} className="max-w-3xl mx-auto scroll-mt-24">
          <Card className="border-0 rounded-2xl shadow-[0_25px_70px_-15px_rgba(0,0,0,0.55)] ring-1 ring-white/20 overflow-hidden bg-white text-slate-900">
            <div className="h-1.5 w-full bg-gradient-primary" />
            {!submitted ? (
              <CardContent className="p-6 sm:p-8 md:p-10">
                {/* Stepper Progress */}
                <div className="mb-8">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground mb-3">
                    <span>Passo {step} de 4</span>
                    <span className="text-primary">{step * 25}% concluído</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {STEPS.map((s) => {
                      const Icon = s.icon;
                      const isActive = step === s.id;
                      const isCompleted = step > s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => handleStepClick(s.id)}
                          disabled={!isCompleted}
                          className={`flex flex-col items-center text-center p-2 rounded-lg transition-all duration-200 ${
                            isActive
                              ? "bg-primary/10 text-primary ring-1 ring-primary/20"
                              : isCompleted
                              ? "text-emerald-600 hover:bg-emerald-50 cursor-pointer"
                              : "text-muted-foreground cursor-default opacity-75"
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center mb-1.5 text-xs font-bold transition-transform duration-200 ${
                              isActive
                                ? "bg-primary text-white scale-110 shadow-sm"
                                : isCompleted
                                ? "bg-emerald-600 text-white"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                          </div>
                          <span className="text-[11px] sm:text-xs font-semibold leading-tight">
                            {s.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-primary rounded-full"
                      initial={false}
                      animate={{ width: `${(step / 4) * 100}%` }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                  </div>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction > 0 ? -28 : 28 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                    >
                  {/* ETAPA 1 — IDENTIFICAÇÃO */}
                  {step === 1 && (
                    <div className="space-y-6 animate-fade-in">
                      <div>
                        <h3 className="font-display text-xl font-bold mb-1">Etapa 1 — Identificação</h3>
                        <p className="text-sm text-muted-foreground">
                          Informe os seus dados de contacto para envio da análise e proposta.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="fullName" className="text-sm font-semibold">
                            1. Nome completo *
                          </Label>
                          <Input
                            id="fullName"
                            placeholder="Ex.: Carlos Matusse"
                            value={formData.fullName}
                            onChange={(e) => updateField("fullName", e.target.value)}
                            className="mt-1.5 h-11"
                          />
                          {errors.fullName && (
                            <p className="text-xs text-destructive mt-1">{errors.fullName}</p>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="phone" className="text-sm font-semibold">
                              2. Número de telefone / WhatsApp *
                            </Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="Ex.: +258 84 000 0000"
                              value={formData.phone}
                              onChange={(e) => updateField("phone", e.target.value)}
                              className="mt-1.5 h-11"
                            />
                            {errors.phone && (
                              <p className="text-xs text-destructive mt-1">{errors.phone}</p>
                            )}
                          </div>

                          <div>
                            <Label htmlFor="email" className="text-sm font-semibold">
                              3. E-mail profissional *
                            </Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="Ex.: nome@suaempresa.co.mz"
                              value={formData.email}
                              onChange={(e) => updateField("email", e.target.value)}
                              className="mt-1.5 h-11"
                            />
                            {errors.email && (
                              <p className="text-xs text-destructive mt-1">{errors.email}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-semibold block mb-2">
                            4. Qual é a sua função? *
                          </Label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {ROLE_OPTIONS.map((option) => (
                              <OptionButton
                                key={option}
                                label={option}
                                selected={formData.role === option}
                                onClick={() => updateField("role", option)}
                              />
                            ))}
                          </div>
                          {errors.role && (
                            <p className="text-xs text-destructive mt-1.5">{errors.role}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ETAPA 2 — INFORMAÇÕES DA EMPRESA */}
                  {step === 2 && (
                    <div className="space-y-6 animate-fade-in">
                      <div>
                        <h3 className="font-display text-xl font-bold mb-1">Etapa 2 — Informações da Empresa</h3>
                        <p className="text-sm text-muted-foreground">
                          Conte-nos um pouco sobre o seu negócio para adequarmos a solução ao seu sector.
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <Label htmlFor="companyName" className="text-sm font-semibold">
                            5. Nome da empresa *
                          </Label>
                          <Input
                            id="companyName"
                            placeholder="Ex.: Nome da sua empresa ou instituição"
                            value={formData.companyName}
                            onChange={(e) => updateField("companyName", e.target.value)}
                            className="mt-1.5 h-11"
                          />
                          {errors.companyName && (
                            <p className="text-xs text-destructive mt-1">{errors.companyName}</p>
                          )}
                        </div>

                        <div>
                          <Label className="text-sm font-semibold block mb-2">
                            6. Qual é o sector de actividade? *
                          </Label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {SECTOR_OPTIONS.map((option) => (
                              <OptionButton
                                key={option}
                                label={option}
                                selected={formData.sector === option}
                                onClick={() => updateField("sector", option)}
                              />
                            ))}
                          </div>
                          {errors.sector && (
                            <p className="text-xs text-destructive mt-1.5">{errors.sector}</p>
                          )}
                        </div>

                        <div>
                          <Label className="text-sm font-semibold block mb-2">
                            7. A empresa já está em funcionamento? *
                          </Label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {OPERATING_TIME_OPTIONS.map((option) => (
                              <OptionButton
                                key={option}
                                label={option}
                                selected={formData.operatingTime === option}
                                onClick={() => updateField("operatingTime", option)}
                              />
                            ))}
                          </div>
                          {errors.operatingTime && (
                            <p className="text-xs text-destructive mt-1.5">{errors.operatingTime}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ETAPA 3 — NECESSIDADE DO PROJECTO */}
                  {step === 3 && (
                    <div className="space-y-6 animate-fade-in">
                      <div>
                        <h3 className="font-display text-xl font-bold mb-1">Etapa 3 — Necessidade do Projecto</h3>
                        <p className="text-sm text-muted-foreground">
                          Defina o tipo de plataforma ou sistema que a sua empresa necessita.
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <Label className="text-sm font-semibold block mb-2">
                            8. Qual serviço pretende contratar? *
                          </Label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {SERVICE_OPTIONS.map((option) => (
                              <OptionButton
                                key={option}
                                label={option}
                                selected={formData.serviceType === option}
                                onClick={() => updateField("serviceType", option)}
                              />
                            ))}
                          </div>
                          {errors.serviceType && (
                            <p className="text-xs text-destructive mt-1.5">{errors.serviceType}</p>
                          )}
                        </div>

                        <div>
                          <Label className="text-sm font-semibold block mb-2">
                            9. A sua empresa já possui website? *
                          </Label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {HAS_WEBSITE_OPTIONS.map((option) => (
                              <OptionButton
                                key={option}
                                label={option}
                                selected={formData.hasWebsite === option}
                                onClick={() => updateField("hasWebsite", option)}
                              />
                            ))}
                          </div>
                          {errors.hasWebsite && (
                            <p className="text-xs text-destructive mt-1.5">{errors.hasWebsite}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="projectGoal" className="text-sm font-semibold">
                            10. Qual é o principal objectivo do projecto? *
                          </Label>
                          <Textarea
                            id="projectGoal"
                            rows={4}
                            placeholder="Ex.: Fortalecer a presença institucional, automatizar facturação/gestão interna, vender online ou modernizar o website actual..."
                            value={formData.projectGoal}
                            onChange={(e) => updateField("projectGoal", e.target.value)}
                            className="mt-1.5 resize-none"
                          />
                          {errors.projectGoal && (
                            <p className="text-xs text-destructive mt-1">{errors.projectGoal}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ETAPA 4 — CAPACIDADE DE INVESTIMENTO */}
                  {step === 4 && (
                    <div className="space-y-6 animate-fade-in">
                      <div>
                        <h3 className="font-display text-xl font-bold mb-1">
                          Etapa 4 — Capacidade de Investimento e Prazo
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Estas informações ajudam-nos a dimensionar a solução e apresentar a
                          proposta mais adequada à realidade da sua empresa.
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <Label className="text-sm font-semibold block mb-2">
                            11. Qual é o orçamento que a sua empresa pretende disponibilizar para este projecto? *
                          </Label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {BUDGET_OPTIONS.map((option) => (
                              <OptionButton
                                key={option}
                                label={option}
                                selected={formData.budget === option}
                                onClick={() => updateField("budget", option)}
                              />
                            ))}
                          </div>
                          {errors.budget && (
                            <p className="text-xs text-destructive mt-1.5">{errors.budget}</p>
                          )}
                        </div>

                        <div>
                          <Label className="text-sm font-semibold block mb-2">
                            12. Quando pretende iniciar o projecto? *
                          </Label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {TIMELINE_OPTIONS.map((option) => (
                              <OptionButton
                                key={option}
                                label={option}
                                selected={formData.timeline === option}
                                onClick={() => updateField("timeline", option)}
                              />
                            ))}
                          </div>
                          {errors.timeline && (
                            <p className="text-xs text-destructive mt-1.5">{errors.timeline}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation Actions */}
                  <div className="mt-8 pt-6 border-t border-border flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    {step > 1 ? (
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={handleBack}
                        className="sm:w-auto"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Etapa Anterior
                      </Button>
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                        <span>Atendimento exclusivo para projectos de websites e sistemas.</span>
                      </div>
                    )}

                    {step < 4 ? (
                      <Button
                        type="button"
                        size="lg"
                        onClick={handleNext}
                        className="bg-primary hover:bg-primary-dark text-white sm:min-w-[190px]"
                      >
                        Continuar
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        size="lg"
                        className="bg-gradient-primary text-white shadow-primary hover:opacity-95 font-bold tracking-wide"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        ENVIAR SOLICITAÇÃO DE PROPOSTA
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            ) : (
              /* ETAPA 5 — CONFIRMAÇÃO E CONTINUIDADE NO WHATSAPP */
              <CardContent className="p-8 sm:p-12 text-center animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-muted text-xs font-semibold text-foreground mb-5">
                  Referência da Solicitação: <span className="text-primary">{referenceCode}</span>
                </div>

                <div className="max-w-xl mx-auto space-y-4 text-base sm:text-lg text-foreground leading-relaxed mb-8">
                  <p className="font-semibold text-xl sm:text-2xl">
                    Obrigado por considerar a LG TecServ para o desenvolvimento do seu projecto.
                  </p>
                  <p className="text-muted-foreground">
                    A nossa equipa comercial recebeu a sua solicitação e irá analisar as informações
                    fornecidas.
                  </p>
                  <p className="text-muted-foreground">
                    Para dar continuidade ao atendimento, clique no botão abaixo.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-6 text-base shadow-lg hover:scale-[1.02] transition-all"
                  >
                    <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      CONTINUAR NO WHATSAPP
                    </a>
                  </Button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 mt-2"
                  >
                    Submeter outra solicitação
                  </button>
                </div>
              </CardContent>
            )}
          </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProposalQualificationForm;
