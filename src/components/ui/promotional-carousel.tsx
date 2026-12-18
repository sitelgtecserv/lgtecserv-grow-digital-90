import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card } from "@/components/ui/card";
import Autoplay from "embla-carousel-autoplay";
import { MessageCircle } from "lucide-react";

import promoSitesImg from "@/assets/promotions/promo-sites-15000mt.jpg";
import promoDesign1500Img from "@/assets/promotions/promo-design-paga1-leva2-1500mt.jpg";
import promoDesignPacoteImg from "@/assets/promotions/promo-design-pacote-completo.jpg";
import promoConsultoriaImg from "@/assets/promotions/promo-consultoria-empresarial.jpg";
import promoEletricidadeImg from "@/assets/promotions/promo-eletricidade.jpg";

interface PromoBanner {
  id: number;
  image: string;
  alt: string;
  ctaLabel: string;
  whatsappMessage: string;
}

const banners: PromoBanner[] = [
  {
    id: 1,
    image: promoSitesImg,
    alt: "Mega Promoção — Tenha um site a partir de 15.000 MT",
    ctaLabel: "Pedir Meu Site a Partir de 15.000 MT",
    whatsappMessage:
      "Olá! Vi a Mega Promoção no website para ter um site profissional a partir de 15.000 MT e quero pedir o meu. Podem enviar mais informações?",
  },
  {
    id: 2,
    image: promoDesign1500Img,
    alt: "Mega Promoção Paga 1, Leva 2 — Design Gráfico e Artes para Redes Sociais por apenas 1.500 MT",
    ctaLabel: "Garantir Paga 1, Leva 2 por 1.500 MT",
    whatsappMessage:
      "Olá! Quero aproveitar a Mega Promoção Paga 1, Leva 2 em Design Gráfico e Artes para Redes Sociais por apenas 1.500 MT. Como posso aderir?",
  },
  {
    id: 3,
    image: promoDesignPacoteImg,
    alt: "Oferta Exclusiva Paga 1, Leva 2 — Design Gráfico Profissional e Artes para Redes Sociais",
    ctaLabel: "Garantir Pacote Paga 1, Leva 2 de Design",
    whatsappMessage:
      "Olá! Tenho interesse na oferta exclusiva Paga 1, Leva 2 de Design Gráfico Profissional e Artes para Redes Sociais (posts, carrosséis, criativos, identidade visual e stories). Quero garantir o meu pacote!",
  },
  {
    id: 4,
    image: promoConsultoriaImg,
    alt: "Consultoria Empresarial — Agende sua Consultoria Agora e veja a sua empresa crescer",
    ctaLabel: "Agendar Minha Consultoria Empresarial",
    whatsappMessage:
      "Olá! Gostaria de agendar agora uma Consultoria Empresarial para fazer a minha empresa crescer. Quais os horários disponíveis?",
  },
  {
    id: 5,
    image: promoEletricidadeImg,
    alt: "Mega Promoção — Serviços de Eletricidade com Eficiência e Segurança",
    ctaLabel: "Solicitar Promoção de Serviços de Eletricidade",
    whatsappMessage:
      "Olá! Vi a Mega Promoção de Serviços de Eletricidade (com eficiência e segurança garantidas) e gostaria de solicitar um orçamento.",
  },
];

const WHATSAPP_NUMBER = "258869100005";

const PromotionalCarousel = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    handleSelect();
    api.on("select", handleSelect);
    return () => {
      api.off("select", handleSelect);
    };
  }, [api]);

  const generateWhatsAppUrl = (message: string) => {
    return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-background via-background/95 to-primary/5">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 5500,
                stopOnInteraction: false,
                stopOnMouseEnter: true,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {banners.map((banner) => (
                <CarouselItem key={banner.id} className="pl-2 md:pl-4">
                  <Card className="overflow-hidden border border-border/60 shadow-2xl hover:shadow-primary/20 transition-all duration-500 group rounded-2xl bg-slate-950">
                    <a
                      href={generateWhatsAppUrl(banner.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={banner.ctaLabel}
                      className="block relative"
                    >
                      <div className="relative overflow-hidden aspect-video w-full">
                        <img
                          src={banner.image}
                          alt={banner.alt}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Overlay CTA no hover (desktop) */}
                        <div className="hidden md:flex absolute inset-0 items-end justify-center pb-7 pointer-events-none">
                          <div className="transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                            <span className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-full font-semibold text-sm shadow-xl ring-2 ring-white/80">
                              <MessageCircle className="w-4 h-4 shrink-0" />
                              {banner.ctaLabel}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Barra CTA sempre visível no mobile */}
                      <div className="flex md:hidden items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-3 text-xs sm:text-sm font-semibold">
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>{banner.ctaLabel}</span>
                      </div>
                    </a>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Controles de navegação */}
            <CarouselPrevious className="left-3 md:left-4 bg-white/90 hover:bg-white text-primary border-0 shadow-lg hover:shadow-xl transition-all duration-300" />
            <CarouselNext className="right-3 md:right-4 bg-white/90 hover:bg-white text-primary border-0 shadow-lg hover:shadow-xl transition-all duration-300" />
          </Carousel>

          {/* Indicadores interactivos */}
          <div className="flex justify-center items-center mt-6 gap-2.5">
            {banners.map((banner, index) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Ver promoção ${index + 1}: ${banner.ctaLabel}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionalCarousel;
