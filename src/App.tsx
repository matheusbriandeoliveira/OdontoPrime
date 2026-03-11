/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Phone, 
  Instagram, 
  Facebook, 
  MapPin, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Zap, 
  ShieldCheck, 
  Sparkles,
  Stethoscope,
  Smile,
  Activity,
  Layers,
  HeartPulse,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Logo = ({ className = "h-12" }: { className?: string }) => (
  <div className={`flex items-center ${className}`}>
    <img 
      src="/src/logo.png" 
      alt="Odonto Prime Logo" 
      className="h-full w-auto object-contain" 
      referrerPolicy="no-referrer"
    />
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-lg shadow-lg py-3' 
        : 'bg-black/10 backdrop-blur-sm py-5 border-b border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#inicio" className="hover:opacity-80 transition-opacity">
          <Logo className={isScrolled ? "h-10" : "h-12 brightness-0 invert"} />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          <a 
            href="#inicio" 
            className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors ${
              isScrolled ? 'text-blue hover:text-gold' : 'text-white hover:text-gold'
            }`}
          >
            Início
          </a>
          <a 
            href="#servicos" 
            className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors ${
              isScrolled ? 'text-blue hover:text-gold' : 'text-white hover:text-gold'
            }`}
          >
            Serviços
          </a>
          <a 
            href="#avaliacoes" 
            className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors ${
              isScrolled ? 'text-blue hover:text-gold' : 'text-white hover:text-gold'
            }`}
          >
            Avaliações
          </a>
          <a 
            href="https://wa.me/5514981801400?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta." 
            target="_blank" 
            rel="noopener noreferrer"
            className={`px-8 py-3 rounded-full text-[10px] font-black transition-all shadow-md hover:shadow-xl uppercase tracking-[0.2em] ${
              isScrolled 
                ? 'bg-blue text-white hover:bg-gold' 
                : 'bg-gold text-white hover:bg-white hover:text-blue'
            }`}
          >
            Agendamento
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden transition-colors ${isScrolled ? 'text-blue' : 'text-white'}`} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 px-6 flex flex-col gap-6 md:hidden"
          >
            <a href="#inicio" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Início</a>
            <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Serviços</a>
            <a href="#avaliacoes" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium border-b border-gray-100 pb-2">Avaliações</a>
            <a 
              href="https://wa.me/5514981801400?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta." 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gold text-white px-6 py-4 rounded-xl text-center font-bold"
            >
              Agendamento
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const slides = [
    {
      title: "Excelência em Odontologia Digital em Marília.",
      subtitle: "Sua saúde bucal elevada ao nível Prime.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1920&h=1080&fit=crop"
    },
    {
      title: "Tecnologia e Conforto para o seu Sorriso.",
      subtitle: "Transformamos vidas através da estética dental.",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1920&h=1080&fit=crop"
    },
    {
      title: "Atendimento Humanizado e Especializado.",
      subtitle: "O cuidado que você e sua família merecem.",
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1920&h=1080&fit=crop"
    }
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-blue/60 z-10" /> {/* Overlay */}
          <img 
            src={slides[current].image} 
            alt="Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 text-center relative z-20 mt-[-5vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.span 
              initial={{ opacity: 0, letterSpacing: "0.1em" }}
              animate={{ opacity: 1, letterSpacing: "0.3em" }}
              className="inline-block text-gold font-bold uppercase text-xs sm:text-sm"
            >
              Odonto Prime Marília
            </motion.span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-serif text-white leading-[1.1] max-w-5xl mx-auto">
              {slides[current].title}
            </h1>
            <p className="text-white/80 text-lg md:text-2xl max-w-2xl mx-auto font-light">
              {slides[current].subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-12">
              <a 
                href="#servicos" 
                className="w-full sm:w-auto bg-gold hover:bg-white hover:text-blue text-white px-12 py-5 rounded-full font-bold transition-all shadow-2xl hover:-translate-y-1 uppercase text-xs tracking-[0.2em]"
              >
                Nossos Serviços
              </a>
              <a 
                href="https://wa.me/5514981801400" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto border-2 border-white/30 text-white hover:bg-white hover:text-blue px-12 py-5 rounded-full font-bold transition-all uppercase text-xs tracking-[0.2em] backdrop-blur-sm"
              >
                Agendar Consulta
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Indicators */}
        <div className="absolute bottom-[-15vh] left-1/2 -translate-x-1/2 flex gap-4">
          {slides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all duration-500 ${current === i ? 'w-12 bg-gold' : 'w-4 bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Check-up da Saúde Bucal",
      description: "Prevenção é o pilar da nossa clínica. Diagnósticos precisos para evitar problemas futuros.",
      icon: <Stethoscope className="text-gold" size={32} />,
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&h=600&fit=crop"
    },
    {
      title: "Clareamento Dental",
      description: "Recupere o brilho do seu sorriso com técnicas modernas e seguras de clareamento.",
      icon: <Sparkles className="text-gold" size={32} />,
      image: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=800&h=600&fit=crop"
    },
    {
      title: "Ortodontia",
      description: "Aparelhos modernos e Invisalign para um alinhamento perfeito com máximo conforto.",
      icon: <Smile className="text-gold" size={32} />,
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=800&h=600&fit=crop"
    },
    {
      title: "Lentes de Contato e Facetas",
      description: "Transformação estética de alto padrão para um sorriso harmônico e natural.",
      icon: <Layers className="text-gold" size={32} />,
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&h=600&fit=crop"
    },
    {
      title: "Implante Dentário",
      description: "Tecnologia guiada e reabilitação oral para devolver sua função mastigatória e confiança.",
      icon: <Activity className="text-gold" size={32} />,
      image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&h=600&fit=crop"
    },
    {
      title: "Prótese Dentária",
      description: "Soluções protéticas que priorizam o conforto, a naturalidade e a durabilidade.",
      icon: <HeartPulse className="text-gold" size={32} />,
      image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&h=600&fit=crop"
    }
  ];

  return (
    <section id="servicos" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl space-y-4">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-gold font-bold uppercase tracking-[0.3em] text-xs"
            >
              Especialidades Prime
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif text-blue leading-tight"
            >
              Tratamentos de <br /> <span className="italic text-gold">Alto Padrão</span>
            </motion.h2>
          </div>
          <p className="text-gray-500 text-lg font-light max-w-md">
            Oferecemos uma gama completa de serviços odontológicos utilizando as tecnologias mais avançadas do mercado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 flex flex-col h-full border border-gray-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue/20 group-hover:bg-blue/10 transition-colors duration-500" />
                <div className="absolute top-6 left-6 w-14 h-14 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-lg">
                  {service.icon}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-serif font-bold mb-4 text-blue group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-gray-500 font-light mb-8 flex-grow leading-relaxed">
                  {service.description}
                </p>
                <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                  <a 
                    href={`https://wa.me/5514981801400?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20para%20${service.title}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue font-bold text-sm uppercase tracking-widest hover:text-gold transition-colors flex items-center gap-2 group/link"
                  >
                    Solicitar Orçamento
                    <ChevronRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Mariana Silva",
      role: "Paciente de Marília",
      text: "Atendimento impecável! Fiz minhas lentes de contato e o resultado superou todas as expectativas. A tecnologia da clínica é impressionante.",
      rating: 5
    },
    {
      name: "Ricardo Oliveira",
      role: "Paciente de Marília",
      text: "Melhor clínica de Marília. O Dr. e toda a equipe são extremamente profissionais. Fiz implantes e não senti absolutamente nada de dor.",
      rating: 5
    },
    {
      name: "Ana Paula Costa",
      role: "Paciente de Marília",
      text: "O Invisalign mudou minha vida. Tratamento rápido e discreto. Recomendo a Odonto Prime para todos que buscam excelência.",
      rating: 5
    }
  ];

  const [current, setCurrent] = useState(0);

  return (
    <section id="avaliacoes" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-gold font-semibold uppercase tracking-widest text-xs">Depoimentos</span>
            <h2 className="text-4xl md:text-5xl font-serif text-ink mt-2">O que nossos pacientes dizem</h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gold hover:text-white hover:border-gold transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
              className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gold hover:text-white hover:border-gold transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative h-[300px] md:h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex flex-col items-center md:items-start"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-light italic text-gray-600 mb-8 max-w-3xl leading-relaxed text-center md:text-left">
                "{testimonials[current].text}"
              </p>
              <div>
                <h4 className="font-bold text-ink">{testimonials[current].name}</h4>
                <p className="text-gold text-sm uppercase tracking-wider">{testimonials[current].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Differentials = () => {
  const items = [
    {
      title: "Scanner 3D",
      description: "Precisão absoluta em moldagens digitais, sem o desconforto das massas tradicionais.",
      icon: <Zap size={40} />
    },
    {
      title: "Sedação Consciente",
      description: "Tratamentos sem medo ou ansiedade para pacientes que buscam máximo relaxamento.",
      icon: <ShieldCheck size={40} />
    },
    {
      title: "Ambiente Premium",
      description: "Espaço projetado para oferecer conforto, privacidade e uma experiência relaxante.",
      icon: <CheckCircle2 size={40} />
    }
  ];

  return (
    <section className="py-32 bg-blue relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-gold rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Diferenciais</span>
          <h2 className="text-4xl md:text-6xl font-serif text-white">Por que escolher a Prime?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {items.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group text-center space-y-8"
            >
              <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
                {item.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-3xl font-serif font-bold text-white">{item.title}</h3>
                <p className="text-white/60 font-light leading-relaxed text-lg">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OdontoPrimeSection = () => {
  return (
    <section className="py-24 bg-white bg-wave-pattern relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Side: Overlapping Images */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[450px] sm:h-[550px] flex justify-center lg:justify-start"
        >
          {/* Main Image */}
          <div className="relative z-10 w-4/5 h-4/5 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&h=800&fit=crop" 
              alt="Odonto Prime Principal" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Image 1 - Top Right */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute -top-6 -right-4 lg:right-4 z-20 w-1/2 h-1/2 rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
          >
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=600&h=600&fit=crop" 
              alt="Odonto Prime Detalhe 1" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Floating Image 2 - Bottom Left */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -bottom-10 left-4 lg:left-12 z-20 w-1/3 h-1/3 rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
          >
            <img 
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=400&h=400&fit=crop" 
              alt="Odonto Prime Detalhe 2" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </motion.div>

        {/* Right Side: Content */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8 text-center lg:text-left"
        >
          <div className="space-y-4">
            <span className="text-gold font-bold uppercase tracking-[0.2em] text-sm font-montserrat block">
              Tecnologia de Fluxo Digital
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-dark-gray leading-tight">
              Tratamentos discretos, confortáveis e precisos: a evolução do seu sorriso.
            </h2>
          </div>
          
          <p className="text-gray-600 text-lg font-montserrat font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
            Na Odonto Prime, utilizamos tecnologia de escaneamento 3D e planejamento digital. Resultados previsíveis e tratamentos muito mais rápidos, sem a necessidade de moldagens desconfortáveis. Tudo pensado para o seu conforto e liberdade.
          </p>
          
          <div className="pt-4">
            <a 
              href="https://wa.me/5514981801400" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#CDAE66] to-[#8B4513] text-white px-10 py-5 rounded-full font-bold shadow-xl hover:brightness-110 transition-all transform hover:-translate-y-1 group"
            >
              <svg 
                viewBox="0 0 24 24" 
                width="24" 
                height="24" 
                fill="currentColor"
                className="group-hover:scale-110 transition-transform"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Agendar Consulta
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          <div className="space-y-8">
            <Logo className="h-16" />
            <p className="text-gray-500 max-w-md font-light leading-relaxed">
              Referência em odontologia estética e digital em Marília. Nossa missão é transformar sorrisos com tecnologia e cuidado individualizado.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="text-gold shrink-0" size={24} />
                <p className="text-blue font-medium">Av. das Esmeraldas, 1234 - Marília, SP</p>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-gold shrink-0" size={24} />
                <p className="text-blue font-medium">(14) 98180-1400</p>
              </div>
            </div>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/odontoprimemarilia/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-blue/5 flex items-center justify-center text-blue hover:bg-gold hover:text-white transition-all"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.facebook.com/odontoprimemariliasp" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-blue/5 flex items-center justify-center text-blue hover:bg-gold hover:text-white transition-all"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          <div className="h-[400px] rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3693.85873426162!2d-49.9481!3d-22.2139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bfd7398340d99d%3A0x8898989898989898!2sMar%C3%ADlia%2C%20SP!5e0!3m2!1spt-BR!2sbr!4v1625000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        
        <div className="pt-12 border-t border-gray-100 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Odonto Prime Marília. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <a 
      href="https://wa.me/5514981801400?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20individual." 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
    >
      <div className="absolute right-full mr-4 bg-white text-ink px-4 py-2 rounded-lg shadow-xl text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Fale Conosco agora!
      </div>
      <svg 
        viewBox="0 0 24 24" 
        width="32" 
        height="32" 
        stroke="currentColor" 
        strokeWidth="2" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
      </svg>
    </a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="antialiased selection:bg-gold/30 selection:text-gold">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Differentials />
        <OdontoPrimeSection />
        <Testimonials />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
