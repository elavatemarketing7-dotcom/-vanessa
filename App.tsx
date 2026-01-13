
import React, { useState } from 'react';
import Quiz from './components/Quiz';
import LandingPage from './components/LandingPage';
import { EXPERT_INFO } from './constants';

enum ViewState {
  INITIAL_CHOICE,
  QUIZ,
  RESULT,
  MAIN_PAGE
}

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.INITIAL_CHOICE);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [targetSection, setTargetSection] = useState<string | null>(null);

  const handleStartQuiz = () => setView(ViewState.QUIZ);
  const handleGoDirectly = () => {
    setTargetSection(null);
    setView(ViewState.MAIN_PAGE);
  };
  
  const handleGoToVIP = () => {
    setTargetSection('vip');
    setView(ViewState.MAIN_PAGE);
  };
  
  const finishQuiz = (answers: string[]) => {
    setQuizAnswers(answers);
    setView(ViewState.RESULT);
  };

  const goToSite = () => {
    setTargetSection(null);
    setView(ViewState.MAIN_PAGE);
  };

  const sendToWhatsApp = () => {
    const text = `Olá Dra. Vanessa Ribeiro, acabei de realizar minha avaliação no site e meu perfil foi compatível! \n\nRespostas da Avaliação:\n${quizAnswers.join('\n')}\n\nGostaria de agendar uma consulta.`;
    window.open(`https://wa.me/${EXPERT_INFO.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  };

  if (view === ViewState.INITIAL_CHOICE) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <img src={EXPERT_INFO.heroImage} alt="" className="w-full h-full object-cover grayscale" />
        </div>
        
        <div className="relative z-10 max-w-md w-full bg-black/60 backdrop-blur-md p-8 rounded-3xl border border-white/10">
          <img src={EXPERT_INFO.heroImage} alt={EXPERT_INFO.name} className="w-24 h-24 rounded-full mx-auto border-2 border-[#d4af37] mb-4 object-cover" />
          <h1 className="font-serif text-3xl mb-2 gold-text">{EXPERT_INFO.name}</h1>
          <p className="text-gray-300 text-sm mb-8">{EXPERT_INFO.profession}</p>
          
          <button 
            onClick={handleStartQuiz}
            className="w-full gold-gradient text-black font-bold py-4 px-6 rounded-2xl mb-4 text-lg hover:scale-105 transition-transform"
          >
            FAZER MINHA AVALIAÇÃO EXCLUSIVA
          </button>

          <button 
            onClick={handleGoToVIP}
            className="w-full border-2 border-[#d4af37] text-[#d4af37] font-bold py-4 px-6 rounded-2xl mb-4 text-lg hover:bg-[#d4af37]/10 transition-all flex items-center justify-center gap-2"
          >
            ⭐ CONHECER MENTORIA VIP
          </button>
          
          <button 
            onClick={handleGoDirectly}
            className="w-full bg-white/10 text-white font-medium py-4 px-6 rounded-2xl text-lg border border-white/20 hover:bg-white/20 transition-all"
          >
            VER SITE COMPLETO
          </button>

          <a 
            href={`https://wa.me/${EXPERT_INFO.whatsapp}`}
            target="_blank"
            className="block mt-6 text-sm text-[#d4af37] underline underline-offset-4"
          >
            Falar direto no WhatsApp
          </a>
        </div>
      </div>
    );
  }

  if (view === ViewState.QUIZ) {
    return <Quiz onComplete={finishQuiz} onSkip={handleGoDirectly} />;
  }

  if (view === ViewState.RESULT) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-neutral-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-[#d4af37]/30 flex flex-col">
          <div className="relative h-64 overflow-hidden">
            <img src={EXPERT_INFO.heroImage} alt={EXPERT_INFO.name} className="w-full h-full object-cover object-top" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-neutral-900 to-transparent h-24"></div>
          </div>
          
          <div className="px-8 pb-10 pt-4 text-center">
            <div className="bg-[#d4af37] text-black text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 uppercase tracking-widest">
              Perfil Compatível
            </div>
            <h2 className="font-serif text-3xl mb-4 leading-tight">Você é a Paciente ideal.</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Com base nas suas respostas, o Método da <span className="text-[#d4af37] font-semibold">{EXPERT_INFO.name}</span> consegue entregar exatamente a naturalidade e segurança que você procura.
            </p>

            <div className="space-y-4">
              <button 
                onClick={sendToWhatsApp}
                className="w-full bg-[#25D366] text-white font-bold py-5 rounded-2xl shadow-lg hover:scale-[1.02] transition-transform animate-pulse-gold flex items-center justify-center gap-2"
              >
                1. ENVIAR MINHA AVALIAÇÃO À DRA
              </button>
              
              <button 
                onClick={() => window.open(`https://wa.me/${EXPERT_INFO.whatsapp}`, '_blank')}
                className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:bg-gray-100 transition-colors"
              >
                2. CHAMAR NO WHATSAPP SEM COMPROMISSO
              </button>

              <button 
                onClick={goToSite}
                className="w-full bg-transparent text-gray-500 font-medium py-3 rounded-2xl hover:text-white transition-colors"
              >
                3. NÃO ENVIAR E CONTINUAR NO SITE
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <LandingPage scrollTo={targetSection} />;
};

export default App;
