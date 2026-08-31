import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, ChevronDown, Linkedin } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
const logoUrl = "/lovable-uploads/lg-tecserv-logo-oficial.webp";
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();
  const navigation = [{
    name: "Início",
    href: "/"
  }, {
    name: "Sobre Nós",
    href: "/sobre-nos-lg-tecserv-mocambique"
  }, {
    name: "Loja",
    href: "/loja"
  }, {
    name: "Vagas",
    href: "/vagas-de-emprego"
  }, {
    name: "Internacional 🇵🇹",
    href: "/internacional"
  }, {
    name: "Contacto",
    href: "/pagina-de-contato-lg-tecserv-mocambique"
  }];

  const servicosSubmenu = [
    { name: "Criação de Sites", href: "/servicos/criacao-desenvolvimento-sites-profissionais-mocambique" },
    { name: "Design Gráfico", href: "/servicos/design-grafico-profissional-mocambique" },
    { name: "Tráfego Pago", href: "/servicos/gestao-trafego-pago-marketing-digital-mocambique" },
    { name: "Redes Sociais", href: "/servicos/gestao-redes-sociais-marketing-digital-mocambique" },
    { name: "Consultoria Marketing", href: "/servicos/consultoria-marketing-digital-estrategico-mocambique" },
    { name: "Topografia", href: "/servicos/servicos-topograficos-profissionais-maputo-mocambique" },
    { name: "Ensaios Fotográficos", href: "/servicos/ensaios-fotograficos-profissionais-sem-studio-mocambique" },
    { name: "Instalações Elétricas", href: "/servicos/instalacoes-eletricas-profissionais-mocambique" },
    { name: "Eletricidade Residencial", href: "/servicos/eletricidade-residencial-instalacoes-domesticas-mocambique" },
    { name: "Eletricidade Industrial", href: "/servicos/eletricidade-industrial-instalacoes-empresariais-mocambique" },
    { name: "Construção Civil", href: "/servicos/construcao-civil-mocambique" },
    { name: "Segurança Eletrónica", href: "/servicos/seguranca-eletronica-mocambique" },
  ];
  const isActive = (path: string) => location.pathname === path;
  return <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full shadow-sm">
      {/* Top contact bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-xs md:text-sm">
          <div className="flex items-center space-x-4 md:space-x-6">
            <a href="tel:+258869100005" className="flex items-center hover:opacity-80 transition-opacity">
              <Phone className="h-3 w-3 md:h-4 md:w-4 mr-1.5 md:mr-2" />
              <span>+258 86 91 00005</span>
            </a>
            <a href="mailto:contato@lgtecserv.com" className="flex items-center hover:opacity-80 transition-opacity">
              <Mail className="h-3 w-3 md:h-4 md:w-4 mr-1.5 md:mr-2" />
              <span>contato@lgtecserv.com</span>
            </a>
          </div>
          <a 
            href="https://www.linkedin.com/company/lgtecserv/" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="LinkedIn da LG TecServ"
            className="hidden sm:flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded text-xs font-semibold transition-all hover:scale-105"
          >
            <Linkedin className="h-3.5 w-3.5 fill-current text-blue-200" />
            <span>LinkedIn B2B</span>
          </a>
        </div>
      </div>
      {/* Main navigation */}
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2" aria-label="LG TecServ Página Inicial">
              <img src={logoUrl} alt="Logotipo LG TecServ" width="160" height="48" className="h-12 w-auto" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="space-x-8">
              {navigation.map(item => (
                <NavigationMenuItem key={item.name}>
                  <NavigationMenuLink asChild>
                    <Link 
                      to={item.href} 
                      className={`text-sm font-medium transition-colors hover:text-primary ${
                        isActive(item.href) ? "text-primary border-b-2 border-primary pb-1" : "text-muted-foreground"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
              
              {/* Serviços with dropdown */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname.startsWith('/servicos') ? "text-primary border-b-2 border-primary pb-1" : "text-muted-foreground"
                }`}>
                  Serviços
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    <div className="col-span-2">
                      <NavigationMenuLink asChild>
                        <Link
                          to="/servicos-lg-tecserv-mocambique"
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">Todos os Serviços</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Veja a nossa gama completa de serviços
                          </p>
                        </Link>
                      </NavigationMenuLink>
                    </div>
                    {servicosSubmenu.map((service) => (
                      <NavigationMenuLink key={service.href} asChild>
                        <Link
                          to={service.href}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">{service.name}</div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <div className="hidden md:flex items-center space-x-3">
            <a 
              href="https://www.linkedin.com/company/lgtecserv/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all duration-300 hover:scale-105 inline-flex items-center justify-center border border-[#0A66C2]/30"
              title="LinkedIn LG TecServ"
              aria-label="LinkedIn da LG TecServ"
            >
              <Linkedin className="w-5 h-5 fill-current" />
            </a>
            <Button asChild variant="outline">
              <Link to="/pagina-de-contato-lg-tecserv-mocambique">Orçamento Grátis</Link>
            </Button>
            <Button asChild className="bg-gradient-primary shadow-primary">
              <a href="https://api.whatsapp.com/send?phone=258869100005&text=Ol%C3%A1%2C%20tenho%20interesse%20nos%20seus%20servi%C3%A7os.%20Pode%20me%20dar%20mais%20informa%C3%A7%C3%B5es%3F" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" className="h-11 w-11" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Alternar menu principal" aria-expanded={isMenuOpen}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && <div className="md:hidden border-t bg-background max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-4">
              {navigation.map(item => <Link key={item.name} to={item.href} className={`text-sm font-medium transition-colors hover:text-primary py-2.5 px-1 block ${isActive(item.href) ? "text-primary font-semibold" : "text-muted-foreground"}`} onClick={() => setIsMenuOpen(false)}>
                  {item.name}
                </Link>)}
              
              {/* Mobile Serviços menu */}
              <div className="flex flex-col space-y-2">
                <div 
                  className={`flex items-center justify-between text-sm font-medium transition-colors hover:text-primary py-2.5 px-1 cursor-pointer ${
                    location.pathname.startsWith('/servicos') ? "text-primary font-semibold" : "text-muted-foreground"
                  }`}
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                >
                  <Link to="/servicos-lg-tecserv-mocambique" onClick={(e) => { e.stopPropagation(); setIsMenuOpen(false); }}>Serviços</Link>
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`} />
                </div>
                
                {isServicesOpen && (
                  <div className="ml-4 flex flex-col space-y-2 animate-in slide-in-from-top-2">
                    {servicosSubmenu.map((service) => (
                      <Link
                        key={service.href}
                        to={service.href}
                        className={`text-xs font-medium transition-colors hover:text-primary py-2 px-1 block ${
                          isActive(service.href) ? "text-primary font-semibold" : "text-muted-foreground"
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <a
                  href="https://www.linkedin.com/company/lgtecserv/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 py-3 px-4 rounded-lg bg-[#0A66C2] text-white font-semibold text-sm shadow-md"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Linkedin className="w-5 h-5 fill-current" />
                  <span>Siga a LG TecServ no LinkedIn</span>
                </a>
                <Button asChild variant="outline" size="default">
                  <Link to="/pagina-de-contato-lg-tecserv-mocambique" onClick={() => setIsMenuOpen(false)}>
                    Orçamento Grátis
                  </Link>
                </Button>
                <Button asChild size="default" className="bg-gradient-primary">
                  <a href="https://api.whatsapp.com/send?phone=258869100005&text=Ol%C3%A1%2C%20tenho%20interesse%20nos%20seus%20servi%C3%A7os.%20Pode%20me%20dar%20mais%20informa%C3%A7%C3%B5es%3F" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </Button>
              </div>
            </nav>
          </div>
        </div>}
    </header>;
};
export default Header;