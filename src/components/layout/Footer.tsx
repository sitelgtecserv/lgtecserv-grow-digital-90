import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin } from "lucide-react";
const logoUrl = "/lovable-uploads/lg-tecserv-logo-oficial.webp";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Call to Action Section */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-balance">
            Transforme a Sua Visão Digital em <span className="text-secondary">Realidade</span>
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-balance">
            Junte-se a centenas de empresas que confiam em nós para crescer digitalmente
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/pagina-de-contato-lg-tecserv-mocambique"
              className="inline-flex items-center px-8 py-4 bg-white hover:bg-white/90 text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            >
              Começar Agora
              <MapPin className="w-5 h-5 ml-2" />
            </Link>
            <a 
              href="https://api.whatsapp.com/send?phone=258869100005&text=Ol%C3%A1%2C%20tenho%20interesse%20nos%20seus%20servi%C3%A7os.%20Pode%20me%20dar%20mais%20informa%C3%A7%C3%B5es%3F" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border-2 border-white/30 text-white hover:bg-white/10 font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            >
              WhatsApp
              <Phone className="w-5 h-5 ml-2" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <img src={logoUrl} alt="Logotipo LG TecServ" width="160" height="40" className="h-10 w-auto brightness-0 invert" loading="lazy" />
            </div>
            <p className="text-sm text-white/90 leading-relaxed">
              Soluções digitais inovadoras para empresas que querem crescer e se destacar no mercado competitivo.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://web.facebook.com/profile.php?id=61570482453286" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Página do Facebook da LG TecServ"
                className="p-3 rounded-lg bg-white/10 text-white hover:bg-white hover:text-black hover:scale-110 transition-all duration-300 min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/lgtecserv/" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Perfil do Instagram da LG TecServ"
                className="p-3 rounded-lg bg-white/10 text-white hover:bg-white hover:text-black hover:scale-110 transition-all duration-300 min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/company/lgtecserv/" 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Página do LinkedIn da LG TecServ"
                className="p-3 rounded-lg bg-[#0A66C2] text-white hover:bg-white hover:text-[#0A66C2] hover:scale-110 transition-all duration-300 min-w-[44px] min-h-[44px] inline-flex items-center justify-center shadow-md"
              >
                <Linkedin className="w-5 h-5 fill-current" />
              </a>
            </div>

            {/* LinkedIn B2B Featured Badge */}
            <a 
              href="https://www.linkedin.com/company/lgtecserv/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-3.5 rounded-xl bg-gradient-to-r from-[#0077B5]/20 to-[#0A66C2]/10 border border-[#0A66C2]/40 text-white hover:border-[#0A66C2] hover:bg-[#0A66C2]/20 transition-all duration-300 group mt-4"
            >
              <div className="p-2 rounded-lg bg-[#0A66C2] text-white group-hover:scale-110 transition-transform">
                <Linkedin className="w-5 h-5 fill-current" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-300">Rede Profissional B2B</div>
                <div className="text-sm font-bold text-white group-hover:text-blue-200 transition-colors">Siga a LG TecServ no LinkedIn 💼</div>
              </div>
            </a>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center">
              Navegação
              <div className="ml-2 w-8 h-0.5 bg-white rounded-full"></div>
            </h3>
            <ul className="space-y-1">
              <li>
                <Link to="/" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-2 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Início
                </Link>
              </li>
              <li>
                <Link to="/sobre-nos-lg-tecserv-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-2 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link to="/servicos-lg-tecserv-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-2 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Serviços
                </Link>
              </li>
              <li>
                <Link to="/pagina-de-contato-lg-tecserv-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-2 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Contacto
                </Link>
              </li>
              <li>
                <Link to="/vagas-de-emprego" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-2 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Vagas de Emprego
                </Link>
              </li>
              <li>
                <Link to="/internacional" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-2 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Mercado Internacional 🇵🇹
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center">
              Especialidades
              <div className="ml-2 w-8 h-0.5 bg-white rounded-full"></div>
            </h3>
            <ul className="space-y-1">
              <li>
                <Link to="/servicos/criacao-desenvolvimento-sites-profissionais-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Criação de Sites
                </Link>
              </li>
              <li>
                <Link to="/servicos/design-grafico-profissional-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Design Gráfico
                </Link>
              </li>
              <li>
                <Link to="/servicos/gestao-trafego-pago-marketing-digital-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Tráfego Pago
                </Link>
              </li>
              <li>
                <Link to="/servicos/gestao-redes-sociais-marketing-digital-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Gestão de Redes Sociais
                </Link>
              </li>
              <li>
                <Link to="/servicos/consultoria-marketing-digital-estrategico-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Consultoria de Marketing
                </Link>
              </li>
              <li>
                <Link to="/servicos/instalacoes-eletricas-profissionais-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Instalações Elétricas
                </Link>
              </li>
              <li>
                <Link to="/servicos/eletricidade-residencial-instalacoes-domesticas-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Eletricidade Residencial
                </Link>
              </li>
              <li>
                <Link to="/servicos/eletricidade-industrial-instalacoes-empresariais-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Eletricidade Industrial
                </Link>
              </li>
              <li>
                <Link to="/servicos/servicos-topograficos-profissionais-maputo-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Topografia
                </Link>
              </li>
              <li>
                <Link to="/servicos/ensaios-fotograficos-profissionais-sem-studio-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Ensaios Fotográficos
                </Link>
              </li>
              <li>
                <Link to="/servicos/construcao-civil-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Construção Civil
                </Link>
              </li>
              <li>
                <Link to="/servicos/seguranca-eletronica-mocambique" className="text-sm text-white/90 hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center py-1.5 px-1 group">
                  <span className="w-1 h-1 bg-white rounded-full mr-3 group-hover:w-2 transition-all duration-300"></span>
                  Segurança Eletrónica
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center">
              Fale Connosco
              <div className="ml-2 w-8 h-0.5 bg-white rounded-full"></div>
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-300">
                <div className="p-2 rounded-lg bg-white/20">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-white">Telefones</p>
                  <p className="text-xs text-white/80">+258 84 925 5551</p>
                  <p className="text-xs text-white/80">+258 86 91 00005</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-300">
                <div className="p-2 rounded-lg bg-white/20">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Email</p>
                  <p className="text-xs text-white/80">contato@lgtecserv.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-300">
                <div className="p-2 rounded-lg bg-white/20">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Localização</p>
                  <p className="text-xs text-white/80">Maputo, Moçambique</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Locais Atendidos */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <h3 className="text-lg font-bold text-white flex items-center justify-center md:justify-start mb-6">
            Locais Atendidos
            <div className="ml-2 w-8 h-0.5 bg-white rounded-full"></div>
          </h3>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4 text-xs md:text-sm">
            <Link to="/servicos/criacao-desenvolvimento-sites-profissionais-mocambique/local/maputo" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/90 hover:text-white">Criação de Sites em Maputo</Link>
            <Link to="/servicos/criacao-desenvolvimento-sites-profissionais-mocambique/local/matola" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/90 hover:text-white">Criação de Sites na Matola</Link>
            <Link to="/servicos/instalacoes-eletricas-profissionais-mocambique/local/maputo" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/90 hover:text-white">Eletricista em Maputo</Link>
            <Link to="/servicos/instalacoes-eletricas-profissionais-mocambique/local/matola" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/90 hover:text-white">Eletricista na Matola</Link>
            <Link to="/servicos/gestao-trafego-pago-marketing-digital-mocambique/local/maputo" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/90 hover:text-white">Tráfego Pago em Maputo</Link>
            <Link to="/servicos/servicos-topograficos-profissionais-maputo-mocambique/local/maputo" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/90 hover:text-white">Topografia em Maputo</Link>
            <Link to="/servicos/design-grafico-profissional-mocambique/local/maputo" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/90 hover:text-white">Design Gráfico em Maputo</Link>
            <Link to="/servicos/construcao-civil-mocambique/local/maputo" className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/90 hover:text-white">Construção Civil em Maputo</Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm">
              <Link to="/documentacao-oficial-lg-tecserv" className="text-white/80 hover:text-white transition-colors duration-300 relative group">
                Documentação Oficial
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link to="/politica-privacidade" className="text-white/80 hover:text-white transition-colors duration-300 relative group">
                Política de Privacidade
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link to="/termos-e-condicoes-lg-tecserv" className="text-white/80 hover:text-white transition-colors duration-300 relative group">
                Termos e Condições
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link to="/faq" className="text-white/80 hover:text-white transition-colors duration-300 relative group">
                FAQ
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-white/80">
                © {new Date().getFullYear()} LG TecServ. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;