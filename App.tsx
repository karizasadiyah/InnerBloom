import React, { useState } from 'react';
import { getSessionQuestions } from './data/questions';
import { Question, UserAnswer, VibeCheckEntry, AnalysisResult } from './types';
import Quiz from './components/Quiz';
import Results from './components/Results';
import Button from './components/Button';
import { generateAnalysis } from './services/geminiService';
import { Sparkles, Cloud, Sprout } from 'lucide-react';

type AppStage = 'intro' | 'quiz' | 'analyzing' | 'results';

export default function App() {
  const [stage, setStage] = useState<AppStage>('intro');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const startSession = () => {
    const q = getSessionQuestions();
    setQuestions(q);
    setStage('quiz');
  };

  const handleQuizComplete = async (answers: UserAnswer[], vibeHistory: VibeCheckEntry[]) => {
    setStage('analyzing');
    try {
      const result = await generateAnalysis(answers, vibeHistory);
      setAnalysis(result);
      setStage('results');
    } catch (error) {
      console.error("Error analyzing", error);
      // Handle error gracefully (maybe alert or retry)
      alert("Bestie, AI lagi pusing. Coba refresh ya!");
      setStage('intro');
    }
  };

  const restart = () => {
    setStage('intro');
    setAnalysis(null);
    setQuestions([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-700 font-sans selection:bg-teal-100 selection:text-teal-600">
      <div className="container mx-auto px-4 py-8 max-w-4xl relative">
        
        {/* Background Decorations - Nature/Sky Theme */}
        <div className="fixed top-10 left-10 text-sky-200 opacity-60 pointer-events-none animate-pulse">
          <Cloud size={100} />
        </div>
        <div className="fixed bottom-20 right-10 text-emerald-200 opacity-60 pointer-events-none animate-bounce" style={{ animationDuration: '3s' }}>
           <Sprout size={80} />
        </div>
        <div className="fixed top-1/3 right-5 text-yellow-100 opacity-60 pointer-events-none">
           <Sparkles size={50} />
        </div>

        {/* Content Area */}
        <main className="relative z-10">
          
          {stage === 'intro' && (
            <div className="flex flex-col items-center justify-center min-h-[80vh] text-center animate-fade-in">
              <div className="mb-6 bg-white p-5 rounded-full shadow-lg border border-sky-100">
                <span className="text-6xl">🌱</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-sky-500">
                InnerBloom
              </h1>
              <p className="text-lg md:text-xl text-gray-500 max-w-lg mb-10 leading-relaxed">
                little questions about yourself for understanding your hidden feelings.
              </p>
              <div className="space-y-4 w-full max-w-xs">
                <Button onClick={startSession} className="w-full text-lg shadow-emerald-200/50 shadow-2xl">
                  Start Healing Journey 🌿
                </Button>
                <p className="text-xs text-gray-400 mt-4 tracking-wide">
                  * safe space, friendly vibes only *
                </p>
              </div>
            </div>
          )}

          {stage === 'quiz' && (
            <Quiz questions={questions} onComplete={handleQuizComplete} />
          )}

          {stage === 'analyzing' && (
            <div className="flex flex-col items-center justify-center min-h-[80vh] animate-pulse">
              <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin mb-8"></div>
              <h2 className="text-2xl font-bold text-gray-600 mb-2">Manifesting Results...</h2>
              <p className="text-gray-400">Connecting to your inner frequency 📡</p>
            </div>
          )}

          {stage === 'results' && analysis && (
            <Results result={analysis} onRestart={restart} />
          )}

        </main>
      </div>
    </div>
  );
}