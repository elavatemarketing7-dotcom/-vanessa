
import React, { useState, useEffect } from 'react';
import { EXPERT_INFO, GALLERY_IMAGES } from '../constants';

interface LandingPageProps {
  scrollTo?: string | null;
}

const LandingPage: React.FC<LandingPageProps> = ({ scrollTo }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (scrollTo) {
      const element = document.getElementById(scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 300);
      }
    }
  }, [scrollTo]);

  const openLightbox = (url: string) => setSelectedImage(url);
  const closeLightbox = () => setSelectedImage(null);

  const navLinks = [
    { href: "#sobre", label: "Sobre mim" },
    { href: "#vip", label: "Mentoria VIP" },
    { href: "#provas", label: "Prova Visual" },
    { href: "#harmonizacao", label: "Harmonização 💚" },
    { href: "#contato", label: "Onde nos Encontrar" },
  ];

  const marqueeLinks = [...navLinks, ...navLinks, ...navLinks];

  return (
    <div className="min-h-screen">
      {/* Premium Header & Logradouro Animado */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-xl border-b border-white/10 animate-reveal-nav">
        <div className="px-6 py-4 flex justify-between items-center bg-black">
           <span className="font-serif text-xl tracking-tighter gold-text font-bold">{EXPERT_INFO.name}</span>
           <a 
            href={`https://wa.me/${EXPERT_INFO.whatsapp}`} 
            className="gold-gradient text-black text-[10px] font-black py-2 px-5 rounded-full uppercase tracking-widest shadow-lg shadow-[#d4af37]/20 active:scale-95 transition-transform"
           >
            Agendar Agora
           </a>
        </div>
        
        <div className="relative overflow-hidden border-t border-white/5 bg-black/60 py-3">
           <div className="animate-marquee whitespace-nowrap flex items-center">
             {marqueeLinks.map((link, idx) => (
               <a 
                key={idx} 
                href={link.href} 
                className="mx-8 text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 hover:text-[#d4af37] transition-colors"
               >
                 {link.label}
               </a>
             ))}
           </div>
        </div>
      </nav>

      {/* Hero Section - Optimized to show the Face */}
      <section className="relative h-screen min-h-[700px] flex flex-col justify-end px-6 pb-20 pt-40 overflow-hidden">
        {/* Background Image positioned to clear the face area */}
        <div className="absolute inset-0 z-0 scale-105 animate-[pulse_15s_ease-in-out_infinite]">
          <img 
            src={EXPERT_INFO.heroImage} 
            alt={EXPERT_INFO.name} 
            className="w-full h-full object-cover object-top brightness-90 md:object-center transition-all duration-1000"
          />
          {/* Enhanced Gradient for Text Legibility without darkening the face */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          {/* Subtle Side vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent hidden md:block"></div>
        </div>

        {/* Premium Glow effect behind text, moved lower */}
        <div className="absolute bottom-[10%] left-0 right-0 h-64 w-full pointer-events-none z-[5]">
           <div className="premium-glow-bg absolute bottom-0 left-0 w-full h-full bg-[#d4af37]/15 blur-[120px] rounded-full opacity-30"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto w-full">
          {/* Headline pushed to the bottom third of the screen */}
          <div className="animate-fade-in-up delay-1">
            <h1 className="font-serif text-3xl md:text-6xl mb-4 leading-[1.1] drop-shadow-[0_2px_15px_rgba(0,0,0,0.8)]">
              Eu sou <span className="text-white">{EXPERT_INFO.name}</span>, <br />
              <span className="gold-text">Transformando faces com técnica e sensibilidade.</span>
            </h1>
          </div>
          
          <div className="animate-fade-in-up delay-2">
            <p className="text-gray-200 text-base md:text-lg max-w-xl mb-8 leading-relaxed font-light drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
              Especialista em realçar sua melhor versão com naturalidade absoluta e a segurança de quem entende que sua beleza é única.
            </p>
          </div>
          
          <div className="animate-fade-in-up delay-3">
            <a 
              href={`https://wa.me/${EXPERT_INFO.whatsapp}`}
              className="inline-block gold-gradient text-black font-black py-4 px-8 rounded-2xl text-base animate-pulse-gold hover:scale-105 active:scale-95 transition-all uppercase tracking-widest shadow-2xl shadow-[#d4af37]/30"
            >
              AGENDAR NO WHATSAPP
            </a>
            <div className="flex items-center gap-2 mt-4 text-gray-400">
               <span className="w-1 h-1 bg-[#d4af37] rounded-full"></span>
               <p className="text-[9px] uppercase tracking-[0.3em] font-black">Atendimento Exclusivo • Pará de Minas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video VIP Section */}
      <section id="vip" className="bg-neutral-900 py-24 px-6 border-b border-[#d4af37]/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 aspect-[9/16] rounded-3xl overflow-hidden border-2 border-[#d4af37]/30 shadow-2xl relative group">
            <video 
              src={EXPERT_INFO.presentationVideo} 
              autoPlay 
              muted 
              loop 
              playsInline 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-all">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-[#d4af37] border-b-[12px] border-b-transparent ml-2"></div>
                </div>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <span className="text-[#d4af37] font-black text-xs tracking-[0.4em] uppercase mb-4 block">Mentoria VIP</span>
            <h2 className="font-serif text-3xl md:text-5xl mb-6 leading-tight">Sinta a diferença de ser cuidada por quem entende de beleza real.</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
              Descubra como a beleza pode ser realçada com técnica, sensibilidade e propósito. Resultados naturais e transformadores. Aperte o play e sinta a diferença de ser cuidada por quem entende que sua beleza é única.
            </p>
            <div className="flex flex-col gap-5 mb-12">
               <div className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-black font-black text-sm">01</div>
                  <span className="text-sm font-medium tracking-wide">Avaliação detalhada da sua estrutura facial</span>
               </div>
               <div className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-black font-black text-sm">02</div>
                  <span className="text-sm font-medium tracking-wide">Planejamento digital e artesanal</span>
               </div>
               <div className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-black font-black text-sm">03</div>
                  <span className="text-sm font-medium tracking-wide">Execução focada em naturalidade extrema</span>
               </div>
            </div>

            <div className="pt-8 border-t border-white/10">
                <a 
                    href={`https://wa.me/${EXPERT_INFO.whatsapp}`}
                    className="w-full md:w-auto inline-flex items-center justify-center gap-4 gold-gradient text-black font-black py-6 px-10 rounded-2xl text-lg hover:scale-[1.03] transition-all shadow-2xl"
                >
                    SABER MAIS SOBRE A VIP
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="bg-black py-24 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2">
            <h2 className="font-serif text-3xl md:text-6xl mb-10 leading-tight">Quem é a <br/><span className="gold-text">{EXPERT_INFO.name}?</span></h2>
            <div className="space-y-8 text-gray-300 text-lg leading-relaxed font-light">
              <p>
                Minha missão não é mudar quem você é, mas revelar o melhor que você já possui. Acredito que a estética de alta performance deve ser invisível aos olhos destreinados e impactante na sua autoestima.
              </p>
              <ul className="space-y-5">
                <li className="flex gap-4 items-start">
                  <span className="text-[#d4af37] text-xl">✦</span>
                  <span>Especialista com mais de 10 anos de experiência internacional.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-[#d4af37] text-xl">✦</span>
                  <span>Criadora de protocolos exclusivos focados em harmonia natural.</span>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-[#d4af37] text-xl">✦</span>
                  <span>Referência em reabilitação oral e estética avançada no Pará de Minas.</span>
                </li>
              </ul>
              <div className="pt-10">
                <p className="font-signature text-5xl gold-text">{EXPERT_INFO.name}</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 relative">
             <div className="absolute -top-10 -right-10 w-80 h-80 gold-gradient rounded-full blur-[120px] opacity-10"></div>
             <img src={EXPERT_INFO.secondaryImage} alt="Expert Professional" className="rounded-[3rem] shadow-2xl relative z-10 border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="provas" className="bg-neutral-950 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[#d4af37] font-black text-xs tracking-[0.4em] uppercase mb-4 block">Prova Visual</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-6">Resultados Reais.</h2>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full"></div>
          </div>

          <div className="mb-20">
            <h3 className="font-serif text-xl text-white mb-10 border-l-4 border-[#d4af37] pl-5 uppercase tracking-widest font-black">Lentes de Contato Premium</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {GALLERY_IMAGES.lentes.map((img, idx) => (
                <div key={idx} onClick={() => openLightbox(img)} className="aspect-square rounded-3xl overflow-hidden bg-neutral-900 border border-white/5 cursor-pointer hover:scale-[1.04] transition-all duration-500 shadow-lg">
                  <img src={img} className="w-full h-full object-cover" alt="Lente" />
                </div>
              ))}
            </div>
          </div>

          <div id="harmonizacao" className="mb-20 pt-10">
            <h3 className="font-serif text-xl text-white mb-10 border-l-4 border-[#d4af37] pl-5 uppercase tracking-widest font-black">Harmonização 💚</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {GALLERY_IMAGES.harmonizacao.map((img, idx) => (
                <div key={idx} onClick={() => openLightbox(img)} className="aspect-square rounded-3xl overflow-hidden bg-neutral-900 border border-white/5 cursor-pointer hover:scale-[1.04] transition-all duration-500 shadow-lg">
                  <img src={img} className="w-full h-full object-cover" alt="Harmonização" />
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h3 className="font-serif text-xl text-white mb-10 border-l-4 border-[#d4af37] pl-5 uppercase tracking-widest font-black">Escultura Labial</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {GALLERY_IMAGES.labios.map((img, idx) => (
                <div key={idx} onClick={() => openLightbox(img)} className="aspect-square rounded-3xl overflow-hidden bg-neutral-900 border border-white/5 cursor-pointer hover:scale-[1.04] transition-all duration-500 shadow-lg">
                  <img src={img} className="w-full h-full object-cover" alt="Lábios" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-neutral-900 py-24 px-6 overflow-hidden border-y border-white/5">
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-16">
                <div>
                    <span className="text-[#d4af37] font-black text-xs tracking-[0.4em] uppercase mb-4 block">Feedback</span>
                    <h2 className="font-serif text-4xl md:text-6xl">Pacientes 💚</h2>
                </div>
            </div>
            <div className="flex overflow-x-auto gap-8 pb-12 snap-x hide-scrollbar">
                {GALLERY_IMAGES.testimonials.map((img, idx) => (
                    <div key={idx} className="min-w-[85vw] md:min-w-[450px] snap-center rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 bg-black/40 p-2">
                        <img src={img} className="w-full h-auto rounded-[2rem]" alt="Paciente Feedback" />
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Map Section */}
      <section id="contato" className="bg-neutral-950 py-24 px-6">
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
                <span className="text-[#d4af37] font-black text-xs tracking-[0.4em] uppercase mb-4 block">Localização</span>
                <h2 className="font-serif text-4xl md:text-6xl">Onde nos encontrar</h2>
            </div>
            <div className="w-full h-[500px] rounded-[3rem] overflow-hidden border border-[#d4af37]/30 shadow-2xl grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-1000">
                <iframe 
                    src={EXPERT_INFO.mapUrl} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
            <div className="mt-12 text-center">
                <p className="text-2xl font-serif mb-3 gold-text">{EXPERT_INFO.address}</p>
                <div className="inline-block bg-white/5 border border-white/10 px-8 py-3 rounded-full">
                    <p className="text-[10px] uppercase tracking-[0.4em] font-black text-gray-400">Atendimento apenas com hora marcada</p>
                </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-950 py-24 px-6 border-t border-white/5 text-center">
        <div className="max-w-6xl mx-auto">
            <p className="font-signature text-7xl gold-text mb-10">{EXPERT_INFO.name}</p>
            <p className="text-gray-500 mb-12 uppercase tracking-[0.4em] font-black text-xs leading-loose">{EXPERT_INFO.profession} <br className="md:hidden"/> {EXPERT_INFO.address}</p>
            
            <div className="flex justify-center gap-12 mb-16">
                <a href={`https://instagram.com/${EXPERT_INFO.instagram}`} target="_blank" className="text-gray-500 hover:text-[#d4af37] transition-all transform hover:scale-110">
                   <span className="text-[10px] font-black uppercase tracking-[0.3em]">Instagram</span>
                </a>
            </div>

            <div className="text-[9px] text-gray-700 uppercase tracking-[0.4em] font-black border-t border-white/5 pt-12">
                © {new Date().getFullYear()} - Vanessa Ribeiro Estética Avançada.
            </div>
        </div>
      </footer>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/98 flex items-center justify-center p-4 backdrop-blur-md" onClick={closeLightbox}>
            <div className="relative max-w-6xl w-full h-full flex items-center justify-center">
                <button 
                  onClick={closeLightbox}
                  className="absolute top-6 right-6 text-white text-4xl font-thin hover:text-[#d4af37] z-[110]"
                >
                  ✕
                </button>
                <img src={selectedImage} className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-white/10" alt="Zoom Result" />
            </div>
        </div>
      )}

      {/* Floating Sticky WA Button Mobile */}
      <a 
        href={`https://wa.me/${EXPERT_INFO.whatsapp}`}
        className="md:hidden fixed bottom-8 right-8 z-[80] w-18 h-18 bg-[#25D366] rounded-full shadow-2xl flex items-center justify-center animate-bounce border-4 border-black/20"
      >
        <svg className="w-9 h-9 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
    </div>
  );
};

export default LandingPage;
