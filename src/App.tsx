import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Wrench, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  Cpu, 
  Car, 
  Star, 
  Gauge, 
  Settings, 
  ChevronRight, 
  CheckCircle, 
  ExternalLink, 
  Menu, 
  X,
  MessageSquare,
  Award
} from "lucide-react";

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // WhatsApp Link Config
  const whatsappNumber = "5511940605917";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá!%20Gostaria%20de%20agendar%20um%20diagnóstico%20no%20Centro%20Automotivo%20Alameda.`;

  // Services Data
  const services = [
    {
      id: "diagnostico",
      title: "Diagnóstico Computadorizado",
      description: "Varredura completa por scanner de última geração, identificando falhas elétricas e eletrônicas com precisão cirúrgica.",
      icon: <Cpu className="w-6 h-6 text-brand-accent" />,
      image: "/images/img_1.jpg",
      price: "A partir de R$ 180"
    },
    {
      id: "freios",
      title: "Sistema de Freios ABS & Premium",
      description: "Manutenção completa de pastilhas, discos, fluido e sensores de ABS. Garantia de frenagem segura em qualquer condição.",
      icon: <Gauge className="w-6 h-6 text-brand-accent" />,
      image: "/images/img_2.jpg",
      price: "Sob consulta"
    },
    {
      id: "suspensao",
      title: "Suspensão e Direção High-End",
      description: "Amortecedores, buchas, bandejas e alinhamento 3D. Estabilidade impecável para carros nacionais e importados de luxo.",
      icon: <Car className="w-6 h-6 text-brand-accent" />,
      image: "/images/img_3.jpg",
      price: "Sob consulta"
    },
    {
      id: "revisao",
      title: "Revisão Preventiva Padrão Europeu",
      description: "Check-up de 50 itens fundamentais incluindo velas, correias, filtros e fluidos. A prevenção ideal contra quebras inesperadas.",
      icon: <Settings className="w-6 h-6 text-brand-accent" />,
      image: "/images/img_4.png",
      price: "A partir de R$ 350"
    }
  ];

  // Testimonials Data
  const testimonials = [
    {
      name: "Rodrigo Mendonça",
      vehicle: "Audi A4 Avant",
      rating: 5,
      comment: "Excelente atendimento! Levei meu Audi para fazer diagnóstico da injeção e resolveram um problema crônico que nenhuma outra mecânica no Jardim conseguia solucionar. Transparência nota 10.",
      date: "Há 2 semanas"
    },
    {
      name: "Camila Siqueira",
      vehicle: "Jeep Compass",
      rating: 5,
      comment: "Melhor mecânica de Santo André. O atendimento na Alameda São Caetano é de concessionária de luxo, mas com preço justo. Todo processo é documentado por fotos no WhatsApp.",
      date: "Há 1 mês"
    },
    {
      name: "Felipe Albuquerque",
      vehicle: "BMW 320i Sport",
      rating: 4,
      comment: "Super atenciosos e cuidadosos com carros importados. Fizeram a revisão dos freios e suspensão da minha BMW. Recomendo fortemente a Alameda para quem busca serviço de alto nível.",
      date: "Há 3 meses"
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark text-slate-200 overflow-x-hidden font-jakarta">
      {/* BACKGROUND GLOWS */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[60vh] right-1/4 w-[400px] h-[400px] bg-slate-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-[100vh] left-1/3 w-[600px] h-[600px] bg-brand-accent/3 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* NAVBAR */}
      <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between glass-effect border-b border-white/5 rounded-b-2xl">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-accent to-red-500 flex items-center justify-center shadow-lg shadow-brand-accent/20 group-hover:scale-105 transition-transform duration-300">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-outfit font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                ALAMEDA
              </span>
              <span className="block font-outfit text-[10px] tracking-[0.25em] text-brand-accent font-bold -mt-1">
                CENTRO AUTOMOTIVO
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 font-outfit text-sm font-medium tracking-wide">
            <a href="#servicos" className="text-slate-400 hover:text-white transition-colors duration-200">Serviços</a>
            <a href="#diferenciais" className="text-slate-400 hover:text-white transition-colors duration-200">Diferenciais</a>
            <a href="#sobre" className="text-slate-400 hover:text-white transition-colors duration-200">Por Que Nós?</a>
            <a href="#depoimentos" className="text-slate-400 hover:text-white transition-colors duration-200">Avaliações</a>
            <a href="#localizacao" className="text-slate-400 hover:text-white transition-colors duration-200">Contato</a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 h-11 flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-accent to-rose-600 text-white font-outfit font-semibold text-sm hover:shadow-lg hover:shadow-brand-accent/20 hover:from-brand-accentHover hover:to-rose-500 transition-all duration-300 group"
            >
              Agendar Diagnóstico
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-20 left-0 w-full glass-effect border-b border-white/10 px-4 py-6 md:hidden flex flex-col gap-4 shadow-2xl rounded-b-2xl"
            >
              <a 
                href="#servicos" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 text-slate-300 hover:text-white border-b border-white/5"
              >
                Serviços
              </a>
              <a 
                href="#diferenciais" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 text-slate-300 hover:text-white border-b border-white/5"
              >
                Diferenciais
              </a>
              <a 
                href="#sobre" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 text-slate-300 hover:text-white border-b border-white/5"
              >
                Por Que Nós?
              </a>
              <a 
                href="#depoimentos" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 text-slate-300 hover:text-white border-b border-white/5"
              >
                Avaliações
              </a>
              <a 
                href="#localizacao" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 text-slate-300 hover:text-white border-b border-white/5"
              >
                Contato
              </a>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 flex items-center justify-center rounded-xl bg-brand-accent text-white font-outfit font-bold tracking-wide mt-2"
              >
                Falar com Mecânico (WhatsApp)
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION - COMPACT (100vh / No Scroll) */}
      <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-[90%] flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center h-full">
            
            {/* Left Content Column */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col justify-center text-left space-y-5 z-10"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/30 w-fit">
                <Award className="w-4 h-4 text-brand-accent" />
                <span className="font-outfit text-xs font-semibold tracking-wider text-brand-accent uppercase">
                  Mecânica Premium High-Ticket
                </span>
              </div>
              
              <h1 className="font-outfit font-extrabold text-3xl sm:text-4xl md:text-5xl leading-[1.1] text-white tracking-tight">
                A única mecânica do <span className="bg-gradient-to-r from-brand-accent to-rose-400 bg-clip-text text-transparent">Jardim</span> que entrega Padrão Europeu em <span className="underline decoration-brand-accent decoration-wavy underline-offset-4">Santo André</span>
              </h1>
              
              <p className="text-slate-400 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed">
                Manutenção de alta performance e diagnósticos computadorizados de concessionária para veículos importados e nacionais. Confie seu carro a engenheiros automotivos experientes na Alameda São Caetano.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 h-12 flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-accent to-rose-600 text-white font-outfit font-bold hover:shadow-xl hover:shadow-brand-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  Agende pelo WhatsApp
                  <ChevronRight className="w-5 h-5 ml-1" />
                </a>
                <a 
                  href="#localizacao" 
                  className="px-6 h-12 flex items-center justify-center rounded-xl glass-effect border border-white/10 text-slate-200 font-outfit font-semibold hover:bg-white/5 hover:border-white/20 active:scale-[0.98] transition-all duration-200"
                >
                  Como Chegar
                </a>
              </div>

              {/* Minimal Trust Badge */}
              <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                <div>
                  <span className="block font-outfit text-2xl font-bold text-white">100%</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest">Peças Originais</span>
                </div>
                <div className="w-[1px] h-8 bg-white/10" />
                <div>
                  <span className="block font-outfit text-2xl font-bold text-white">Equip.</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest">Alemães Importados</span>
                </div>
                <div className="w-[1px] h-8 bg-white/10" />
                <div>
                  <span className="block font-outfit text-2xl font-bold text-white">Garantia</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest">Nacional Registrada</span>
                </div>
              </div>
            </motion.div>

            {/* Right Media Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[80%] lg:h-full flex items-center justify-center"
            >
              <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[480px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/80">
                <img 
                  src="/images/img_3.jpg" 
                  alt="Mecânica especializada Centro Automotivo Alameda"
                  className="w-full h-full object-cover brightness-[0.85] contrast-[1.05]"
                />
                
                {/* Overlay Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-brand-dark/20" />

                {/* FATOR UAU: GLASSMORPHISM REVIEW CARD */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="absolute bottom-6 left-6 right-6 sm:left-8 sm:right-auto sm:max-w-xs p-4 rounded-2xl glass-effect border border-white/20 shadow-2xl backdrop-blur-xl animate-float-slow"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 text-white font-bold text-lg font-outfit">
                      G
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-amber-400">
                        <Star className="w-4 h-4 fill-amber-400" />
                        <Star className="w-4 h-4 fill-amber-400" />
                        <Star className="w-4 h-4 fill-amber-400" />
                        <Star className="w-4 h-4 fill-amber-400" />
                        <Star className="w-4 h-4 fill-amber-400/50" />
                        <span className="text-white font-bold text-sm ml-1 font-outfit">4.5</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 font-sans">
                        Baseado em <strong>108 avaliações</strong> no Google Maps
                      </p>
                      <p className="text-[10px] text-brand-accent font-semibold tracking-wider uppercase mt-1">
                        ★ Destaque no Jardim, Santo André
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="servicos" className="py-24 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Especialidades em Engenharia Mecânica de Precisão
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Equipamentos de alta tecnologia importados da Alemanha e EUA. O Centro Automotivo Alameda executa serviços complexos mantendo a garantia original de fábrica do seu automóvel.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-3xl overflow-hidden glass-effect glass-effect-hover border border-white/10 hover:border-brand-accent/30 shadow-xl flex flex-col sm:flex-row h-full"
              >
                {/* Image side */}
                <div className="w-full sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-dark/40" />
                </div>
                
                {/* Text side */}
                <div className="p-6 sm:p-8 flex flex-col justify-between w-full sm:w-3/5">
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-accent/10 group-hover:border-brand-accent/20 transition-all duration-300">
                      {service.icon}
                    </div>
                    <h3 className="font-outfit font-bold text-xl text-white group-hover:text-brand-accent transition-colors duration-200">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-6 mt-4 border-t border-white/5">
                    <span className="font-outfit text-xs font-semibold text-slate-500 uppercase tracking-widest">
                      {service.price}
                    </span>
                    <a 
                      href={`${whatsappUrl}&text=Gostaria%20de%20agendar%20o%20serviço%20de%20${encodeURIComponent(service.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-brand-accent group-hover:text-white flex items-center gap-1 transition-colors"
                    >
                      Orçar Serviço
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* PREMIUM DIFFERENTIALS SECTION */}
      <section id="diferenciais" className="py-24 relative bg-brand-card/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Media side */}
            <div className="relative">
              <div className="relative w-full h-[350px] sm:h-[450px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="/images/img_6.jpg" 
                  alt="Oficina moderna Centro Automotivo Alameda" 
                  className="w-full h-full object-cover brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
              </div>
              
              {/* Floating feature card */}
              <div className="absolute -top-6 -right-6 p-4 rounded-2xl glass-effect border border-brand-accent/20 max-w-[200px] hidden sm:block">
                <ShieldCheck className="w-8 h-8 text-brand-accent mb-2" />
                <h4 className="font-outfit font-bold text-white text-sm">Transparência Total</h4>
                <p className="text-[11px] text-slate-400 mt-1">Fotos e vídeos do diagnóstico via WhatsApp antes do serviço começar.</p>
              </div>
            </div>

            {/* Content side */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 border border-brand-accent/30 w-fit">
                  <span className="font-outfit text-xs font-semibold tracking-wider text-brand-accent uppercase">
                    Padrão Premium
                  </span>
                </div>
                <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
                  Manutenção de Alto Nível Sem Perder a Garantia
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  Tratamos seu carro como a obra de arte que ele é. Nossos processos seguem manuais técnicos estritos das montadoras alemãs e globais.
                </p>
              </div>

              <div className="space-y-4">
                {/* Feature 1 */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-lg text-white">Garantia Integrada e Registrada</h4>
                    <p className="text-sm text-slate-400 mt-1">Todas as peças de reposição são homologadas, e os serviços acompanham laudo e garantia documentada por escrito.</p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-lg text-white">Sala de Espera VIP (Lounge)</h4>
                    <p className="text-sm text-slate-400 mt-1">Aproveite nosso espaço climatizado com café premium, Wi-Fi ultra-rápido de alta velocidade e vista para o box de serviço.</p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-lg text-white">Equipamentos Homologados Bosch</h4>
                    <p className="text-sm text-slate-400 mt-1">Diagnóstico avançado e calibração de câmbio, injeção e eletrônica embarcada via scanners Bosch de última geração.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 h-12 rounded-xl bg-brand-accent text-white font-outfit font-bold hover:bg-brand-accentHover transition-colors shadow-lg shadow-brand-accent/15"
                >
                  Conhecer Nossa Mecânica
                  <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BENTO BOX - LOCAL DOMINANCE & GOOGLE MAPS */}
      <section id="sobre" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              Dominância Local no Coração de Santo André
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
              Localização privilegiada na região do Jardim. Infraestrutura projetada para receber desde SUVs blindados a esportivos rebaixados de alta cilindrada.
            </p>
          </div>

          {/* BENTO GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-[minmax(200px,_auto)]">
            
            {/* Card 1: Maps Iframe (Span 7 Columns, 2 Rows) */}
            <div className="lg:col-span-7 lg:row-span-2 rounded-3xl overflow-hidden glass-effect border border-white/10 shadow-2xl flex flex-col p-3 min-h-[350px]">
              <div className="w-full h-full relative rounded-2xl overflow-hidden">
                <iframe 
                  className="w-full h-full border-0 rounded-2xl shadow-xl min-h-[300px]" 
                  loading="lazy" 
                  src="https://maps.google.com/maps?q=-23.64744,-46.54696&z=15&output=embed"
                  title="Localização do Centro Automotivo Alameda no Google Maps"
                ></iframe>
              </div>
            </div>

            {/* Card 2: Sales Pitch Copy (Span 5 Columns, 2 Rows) */}
            <div className="lg:col-span-5 lg:row-span-2 rounded-3xl glass-effect border border-white/10 p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-accent/5 rounded-full blur-[80px]" />
              
              <div className="space-y-6 relative">
                <div className="w-10 h-10 rounded-xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                  <MapPin className="w-5 h-5" />
                </div>
                
                <h3 className="font-outfit font-extrabold text-2xl text-white leading-tight">
                  Por que o Centro Automotivo Alameda domina o mercado em Santo André
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed">
                  Não somos apenas uma oficina mecânica. Somos engenheiros e mecânicos apaixonados pela excelência. Nossa unidade na **Alameda São Caetano, 941 (Bairro Jardim)** tornou-se a referência número um da região devido à nossa transparência cirúrgica.
                </p>

                <p className="text-slate-400 text-sm leading-relaxed">
                  Aqui, o cliente acompanha cada teste de compressão de cilindro, leitura de scanner e substituição de componente através de relatórios multimídia. Acabou a era das surpresas desagradáveis com oficinas.
                </p>
              </div>

              <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative">
                <div>
                  <span className="block text-xs text-slate-500 font-semibold tracking-wider uppercase">Endereço</span>
                  <span className="text-sm font-medium text-white block mt-0.5">Al. São Caetano, 941 - Jardim</span>
                  <span className="text-[11px] text-slate-400">Santo André - SP, 09070-210</span>
                </div>
                <a 
                  href="https://maps.google.com/maps?q=-23.64744,-46.54696&z=15"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-white hover:bg-brand-accent hover:border-brand-accent transition-colors flex items-center gap-1.5 self-stretch sm:self-auto justify-center"
                >
                  Abrir no Waze / Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Card 3: Quick Contact / Phone (Span 4 Columns) */}
            <div className="lg:col-span-4 rounded-3xl glass-effect border border-white/10 p-6 flex items-center gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 block font-semibold uppercase tracking-wider">Atendimento Telefônico</span>
                <a href="tel:11940605917" className="text-lg font-outfit font-extrabold text-white hover:text-brand-accent transition-colors block">
                  (11) 94060-5917
                </a>
                <span className="text-[11px] text-slate-400">Ligação ou WhatsApp direto</span>
              </div>
            </div>

            {/* Card 4: Working Hours (Span 4 Columns) */}
            <div className="lg:col-span-4 rounded-3xl glass-effect border border-white/10 p-6 flex items-center gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 block font-semibold uppercase tracking-wider">Horário de Funcionamento</span>
                <span className="text-sm font-outfit font-bold text-white block">
                  Segunda a Sexta: 08h às 18h
                </span>
                <span className="text-[11px] text-slate-400">Sábado: 08h às 12h (Sob agendamento)</span>
              </div>
            </div>

            {/* Card 5: Emergency Support (Span 4 Columns) */}
            <div className="lg:col-span-4 rounded-3xl glass-effect border border-white/10 p-6 flex items-center gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-500 block font-semibold uppercase tracking-wider">Orçamento Expresso</span>
                <span className="text-sm font-outfit font-bold text-white block">
                  Envie Foto / Placa do Veículo
                </span>
                <span className="text-[11px] text-slate-400">Retorno em até 15 minutos via WhatsApp</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="depoimentos" className="py-24 relative bg-brand-card/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-outfit font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              O Que Dizem os Proprietários de Veículos
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
              Transparência, rapidez e atendimento de alto padrão. Veja depoimentos reais de quem confia seu patrimônio ao nosso centro automotivo.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testi, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-3xl glass-effect border border-white/10 flex flex-col justify-between shadow-lg hover:border-white/20 transition-all duration-300 relative group"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/3 rounded-full blur-[40px] pointer-events-none" />
                
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < testi.rating ? "fill-amber-400" : "text-slate-600"}`} 
                      />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <p className="text-slate-300 text-sm italic leading-relaxed">
                    "{testi.comment}"
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/5">
                  <div>
                    <h4 className="font-outfit font-bold text-sm text-white">{testi.name}</h4>
                    <span className="text-[10px] text-brand-accent font-semibold tracking-wider uppercase block">{testi.vehicle}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-medium font-sans">
                    {testi.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION (CTA) */}
      <section className="py-24 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-brand-accent/5 to-brand-dark" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-accent/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/15 border border-brand-accent/30 w-fit">
            <span className="font-outfit text-xs font-semibold tracking-wider text-brand-accent uppercase">
              Evite Filas e Esperas
            </span>
          </div>

          <h2 className="font-outfit font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            Pronto para sentir seu veículo com desempenho de concessionária novamente?
          </h2>
          
          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto">
            Agende um diagnóstico com nossos especialistas no Jardim. Receba a análise completa com fotos e orçamento direto no seu WhatsApp em instantes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-r from-brand-accent to-rose-600 text-white font-outfit font-bold text-lg hover:shadow-2xl hover:shadow-brand-accent/30 hover:scale-[1.02] transition-all duration-200"
            >
              Falar com Engenheiro Mecânico
              <ChevronRight className="w-5 h-5 ml-1" />
            </a>
            <a 
              href="tel:11940605917"
              className="w-full sm:w-auto px-8 h-14 flex items-center justify-center rounded-2xl glass-effect border border-white/10 text-white font-outfit font-bold text-lg hover:bg-white/5 hover:border-white/20 transition-all duration-200"
            >
              Ligar: (11) 94060-5917
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-brand-dark border-t border-white/5 py-12 relative z-10 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Logo and About */}
            <div className="md:col-span-1 space-y-4">
              <a href="#" className="flex items-center gap-2 group w-fit">
                <div className="w-8 h-8 rounded-lg bg-brand-accent flex items-center justify-center">
                  <Wrench className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="font-outfit font-extrabold text-sm tracking-tight text-white">
                    ALAMEDA
                  </span>
                  <span className="block font-outfit text-[8px] tracking-[0.25em] text-brand-accent font-bold -mt-1">
                    CENTRO AUTOMOTIVO
                  </span>
                </div>
              </a>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                Centro Automotivo de elite especializado em manutenção corretiva e preventiva de alto padrão. Equipamentos alemães Bosch e atendimento VIP local no Jardim, Santo André.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-outfit font-semibold text-white uppercase tracking-wider text-[10px] mb-4">Acesso Rápido</h4>
              <ul className="space-y-2">
                <li><a href="#servicos" className="hover:text-white transition-colors">Nossos Serviços</a></li>
                <li><a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais Premium</a></li>
                <li><a href="#sobre" className="hover:text-white transition-colors">Dominância Local</a></li>
                <li><a href="#depoimentos" className="hover:text-white transition-colors">Avaliações no Google</a></li>
              </ul>
            </div>

            {/* Local Information */}
            <div>
              <h4 className="font-outfit font-semibold text-white uppercase tracking-wider text-[10px] mb-4">Unidade Santo André</h4>
              <p className="text-slate-400 leading-relaxed">
                Al. São Caetano, 941<br />
                Bairro Jardim, Santo André - SP<br />
                CEP: 09070-210
              </p>
              <a 
                href="https://maps.google.com/maps?q=-23.64744,-46.54696&z=15"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-accent hover:underline inline-flex items-center gap-1 mt-2"
              >
                Ver no Waze / Google Maps
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Contact channels */}
            <div>
              <h4 className="font-outfit font-semibold text-white uppercase tracking-wider text-[10px] mb-4">Contato Direto</h4>
              <p className="text-slate-400 leading-relaxed">
                WhatsApp: (11) 94060-5917<br />
                Telefone Fixo: (11) 94060-5917<br />
                Email: contato@centroautomotivoalameda.com.br
              </p>
              <div className="flex gap-3 mt-4">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-brand-accent transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Copyright */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-slate-600">
              &copy; {new Date().getFullYear()} Centro Automotivo Alameda. Todos os direitos reservados.
            </p>
            <p className="text-slate-600 flex items-center gap-1">
              Desenvolvido com padrão concessionária
              <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" />
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
