
import React, { useState } from 'react';
import { EXPERT_INFO } from '../constants';

interface QuizProps {
  onComplete: (answers: string[]) => void;
  onSkip: () => void;
}

const QUESTIONS = [
  {
    q: "Qual sua principal queixa hoje?",
    options: ["Linhas de expressão", "Lábios sem volume", "Flacidez no rosto", "Sorriso sem brilho"]
  },
  {
    q: "O que você mais valoriza em um procedimento?",
    options: ["Naturalidade total", "Resultado impactante", "Recuperação rápida", "Segurança extrema"]
  },
  {
    q: "Já realizou algum procedimento estético?",
    options: ["Sim, e amei", "Sim, mas não gostei", "Nunca realizei", "Estou com medo de começar"]
  },
  {
    q: "Qual sua faixa etária?",
    options: ["Menos de 30 anos", "30 a 45 anos", "45 a 60 anos", "Acima de 60 anos"]
  }
];

const Quiz: React.FC<QuizProps> = ({ onComplete, onSkip }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const progress = ((currentStep) / QUESTIONS.length) * 100;

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsAnalyzing(true);
      setTimeout(() => {
        onComplete(newAnswers);
      }, 3000);
    }
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
        <div className="w-24 h-24 rounded-full border-4 border-[#d4af37]/20 border-t-[#d4af37] animate-spin mb-8"></div>
        <h2 className="font-serif text-2xl gold-text animate-pulse">Analisando...</h2>
        <p className="text-gray-500 mt-2">Criando seu plano personalizado</p>
        <div className="w-full max-w-xs h-1 bg-white/10 rounded-full mt-6 overflow-hidden">
            <div className="h-full bg-[#d4af37] transition-all duration-[3000ms] w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col p-6 items-center justify-center relative overflow-hidden">
      {/* Name and Hero Floating Profile */}
      <div className="absolute top-8 left-0 right-0 px-8 flex flex-col items-center">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-2 border-[#d4af37] overflow-hidden mb-2">
            <img src={EXPERT_INFO.heroImage} alt={EXPERT_INFO.name} className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-1 -right-1 bg-green-500 w-3 h-3 rounded-full border border-black"></div>
        </div>
        <span className="text-white font-medium text-sm tracking-widest uppercase opacity-80">{EXPERT_INFO.name}</span>
      </div>

      <div className="w-full max-w-sm z-10">
        <div className="mb-12">
            <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-bold text-[#d4af37] uppercase tracking-wider">Passo {currentStep + 1} de {QUESTIONS.length}</span>
                <span className="text-xs text-gray-500">{Math.round(progress)}% completo</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div 
                    className="h-full gold-gradient transition-all duration-500 ease-out"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>

        <h2 className="font-serif text-2xl text-white mb-8 text-center leading-tight">
          {QUESTIONS[currentStep].q}
        </h2>

        <div className="grid gap-4">
          {QUESTIONS[currentStep].options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(opt)}
              className="w-full bg-neutral-900 border border-white/10 text-white font-medium py-5 px-6 rounded-2xl text-left hover:border-[#d4af37] hover:bg-neutral-800 transition-all flex justify-between items-center group active:scale-95"
            >
              <span>{opt}</span>
              <div className="w-6 h-6 rounded-full border border-white/20 group-hover:border-[#d4af37] flex items-center justify-center">
                 <div className="w-2 h-2 rounded-full bg-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </button>
          ))}
        </div>

        <button 
          onClick={onSkip}
          className="mt-12 w-full text-gray-500 text-sm font-medium uppercase tracking-widest hover:text-white transition-colors"
        >
          Pular Avaliação e ir ao Site
        </button>
      </div>
    </div>
  );
};

export default Quiz;
