
import React, { useState, useEffect } from 'react';
import { Question, UserAnswer, VibeCheckEntry, QuestionType } from '../types';
import Button from './Button';
import VibeCheck from './VibeCheck';

interface QuizProps {
  questions: Question[];
  onComplete: (answers: UserAnswer[], vibeHistory: VibeCheckEntry[]) => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [vibeHistory, setVibeHistory] = useState<VibeCheckEntry[]>([]);
  
  // Temporary state for current question input
  const [currentInput, setCurrentInput] = useState<string | number>('');
  const [currentMood, setCurrentMood] = useState<number | null>(null);
  const [otherText, setOtherText] = useState(''); // For MC "Other" option

  const currentQ = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;
  
  // Reset local state when question changes
  useEffect(() => {
    setCurrentInput('');
    setCurrentMood(null);
    setOtherText('');
  }, [currentIndex]);

  const handleNext = () => {
    // Validate basic input
    if ((!currentInput && currentInput !== 0) || !currentMood) return;

    let finalAnswer: string | number = currentInput;

    if (currentQ.type === QuestionType.MULTIPLE_CHOICE && currentInput === 'Other' && otherText) {
      finalAnswer = otherText;
    }

    const newAnswer: UserAnswer = {
      questionId: currentQ.id,
      questionText: currentQ.text,
      answer: finalAnswer,
      category: currentQ.category
    };

    const newVibe: VibeCheckEntry = {
      questionIndex: currentIndex,
      mood: currentMood
    };

    const updatedAnswers = [...answers, newAnswer];
    const updatedVibe = [...vibeHistory, newVibe];

    if (isLastQuestion) {
      onComplete(updatedAnswers, updatedVibe);
    } else {
      setAnswers(updatedAnswers);
      setVibeHistory(updatedVibe);
      setCurrentIndex(prev => prev + 1);
    }
  };

  // --- RENDER HELPERS ---
  
  const renderInput = () => {
    switch (currentQ.type) {
      case QuestionType.OPEN_ENDED:
        return (
          <textarea
            className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-300 focus:border-transparent outline-none resize-none h-40 bg-white/80 text-gray-700 placeholder-gray-400 leading-relaxed"
            placeholder="tumpahin aja semuanya di sini..."
            value={currentInput as string}
            onChange={(e) => setCurrentInput(e.target.value)}
          />
        );
      
      case QuestionType.RATING:
        return (
          <div className="flex flex-col items-center gap-4 w-full">
            <div className="flex justify-between w-full px-2">
              {[1, 2, 3, 4, 5].map(num => (
                <button
                  key={num}
                  onClick={() => setCurrentInput(num)}
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold transition-all ${
                    currentInput === num 
                      ? 'bg-sky-400 border-sky-400 text-white scale-110 shadow-lg' 
                      : 'border-gray-200 text-gray-400 hover:border-sky-200'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            <div className="flex justify-between w-full text-[10px] text-gray-400 uppercase tracking-widest">
              <span>No / Low</span>
              <span>Yes / High</span>
            </div>
          </div>
        );

      case QuestionType.MULTIPLE_CHOICE:
        return (
          <div className="flex flex-col gap-3 w-full">
            {currentQ.options?.map(opt => (
              <button
                key={opt}
                onClick={() => setCurrentInput(opt)}
                className={`p-4 text-left rounded-xl border transition-all ${
                  currentInput === opt
                    ? 'bg-sky-50 border-sky-300 text-sky-700 shadow-sm'
                    : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {opt}
              </button>
            ))}
            <button
                onClick={() => setCurrentInput("Other")}
                className={`p-4 text-left rounded-xl border transition-all ${
                  currentInput === "Other"
                    ? 'bg-sky-50 border-sky-300 text-sky-700'
                    : 'bg-white border-gray-100 text-gray-600 hover:bg-gray-50'
                }`}
            >
              Lainnya (isi sendiri)
            </button>
            {currentInput === "Other" && (
              <input 
                type="text" 
                className="mt-2 w-full p-3 border-b-2 border-sky-200 focus:outline-none bg-transparent"
                placeholder="Ceritain..."
                value={otherText}
                onChange={(e) => setOtherText(e.target.value)}
                autoFocus
              />
            )}
          </div>
        );

      case QuestionType.VISUAL:
        return (
          <div className="flex flex-col items-center w-full gap-4">
             {currentQ.imageUrl && (
               <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-white w-full max-h-48 relative">
                  <img src={currentQ.imageUrl} alt="visual prompt" className="w-full h-full object-cover" />
               </div>
             )}
             <textarea
                className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sky-300 outline-none resize-none h-24 bg-white/80 text-gray-700"
                placeholder="what comes to mind?"
                value={currentInput as string}
                onChange={(e) => setCurrentInput(e.target.value)}
             />
          </div>
        );
    }
  };

  const isDisabled = () => {
    if (!currentMood) return true;
    return !currentInput && currentInput !== 0;
  };

  return (
    <div className="w-full max-w-xl mx-auto min-h-[80vh] flex flex-col justify-between animate-fade-in">
      
      {/* Progress Bar */}
      <div className="w-full h-1 bg-gray-100 rounded-full mb-6 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-pastel-blue to-pastel-green transition-all duration-500 ease-out"
          style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="flex-1 flex flex-col items-center">
        <span className="text-xs font-bold tracking-widest text-teal-500 mb-4 bg-teal-50 px-3 py-1 rounded-full uppercase">
          {currentQ.category} • {currentIndex + 1}/{questions.length}
        </span>
        
        <h2 className="text-xl md:text-2xl font-bold text-gray-700 text-center mb-2 leading-tight whitespace-pre-line">
          {currentQ.text}
        </h2>
        
        {currentQ.helperText && (
          <p className="text-sm text-gray-400 italic mb-8 text-center">
            ✨ {currentQ.helperText}
          </p>
        )}

        <div className="w-full mb-6">
          {renderInput()}
        </div>
      </div>

      {/* Footer: Vibe & Next */}
      <div className="w-full pb-8">
        <VibeCheck selectedMood={currentMood} onVibeSelect={setCurrentMood} />
        
        <div className="mt-6 flex justify-center">
          <Button 
            onClick={handleNext}
            disabled={isDisabled()}
            className="w-full shadow-xl"
          >
            {isLastQuestion ? "Reveal My Inner Child 🔮" : "Next Question ➜"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
