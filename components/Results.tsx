import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Button from './Button';
import { Share2, Heart, Sparkles, Map, AlertCircle, Activity } from 'lucide-react';

interface ResultsProps {
  result: AnalysisResult;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ result, onRestart }) => {
  const [lifePathExpanded, setLifePathExpanded] = useState(false);

  const handleShare = () => {
    const text = `Just checked in with my InnerBloom 🌱\nMood: ${result.summary.slice(0, 50)}...\nTry it yourself!`;
    if (navigator.share) {
      navigator.share({ title: 'InnerBloom', text: text, url: window.location.href });
    } else {
      navigator.clipboard.writeText(text + " " + window.location.href);
      alert("Copied to clipboard bestie! 💖");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in-up pb-20">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-700 mb-2">your soul summary 🔮</h2>
        <p className="text-gray-500">here's what we found...</p>
      </div>

      {/* Mental Health Chart */}
      <div className="bg-white rounded-3xl p-6 shadow-lg mb-6 border border-sky-100">
        <h3 className="text-lg font-semibold text-gray-600 mb-4 flex items-center gap-2">
          <Activity size={18} className="text-sky-400" /> energy levels
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={result.stats} margin={{ top: 20, right: 20, left: -20, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'transparent' }} 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} 
              />
              <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                {result.stats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Text Summary */}
      <div className="bg-sky-50 rounded-3xl p-6 mb-6 shadow-sm border border-sky-100">
        <div className="prose prose-sky text-gray-600 leading-relaxed whitespace-pre-wrap font-medium text-sm md:text-base">
          {result.summary}
        </div>
      </div>

      {/* Interactive Visual Life Path - Gradient updated to Nature/Ocean tones */}
      <div className="bg-gradient-to-br from-teal-400 to-blue-500 rounded-3xl p-1 shadow-xl mb-6 overflow-hidden cursor-pointer transition-transform hover:scale-[1.01]" onClick={() => setLifePathExpanded(!lifePathExpanded)}>
        <div className="bg-black/10 backdrop-blur-md p-8 text-white flex flex-col items-center justify-center text-center min-h-[200px] relative">
          <Map className="mb-4 text-white/90" size={40} />
          <h3 className="text-xl font-bold mb-2">your inner landscape</h3>
          <p className="opacity-90 text-sm mb-4 max-w-xs italic">"{result.lifePath.visualDesc}"</p>
          <span className="text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full border border-white/30">
            {lifePathExpanded ? "Tap to collapse" : "Tap to interpret"}
          </span>
          
          {lifePathExpanded && (
             <div className="mt-6 text-sm bg-white/15 p-4 rounded-xl animate-fade-in">
               <p>{result.lifePath.interpretation}</p>
             </div>
          )}
        </div>
      </div>

      {/* Healing Roadmap */}
      <div className="bg-white rounded-3xl p-6 shadow-md mb-6 border-l-8 border-emerald-200">
        <h3 className="text-lg font-bold text-emerald-700 mb-4 flex items-center gap-2">
          <Sparkles size={18} /> healing era roadmap
        </h3>
        <ul className="space-y-3">
          {result.healingRoadmap.map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-600 text-sm">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Deep Dive & Reality Check Grid - Updated Colors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-orange-50 p-5 rounded-3xl border border-orange-100">
          <h4 className="font-bold text-orange-400 text-sm mb-2 flex items-center gap-2"><Heart size={14}/> deep dive</h4>
          <p className="text-xs text-gray-600 leading-relaxed">{result.deepDive}</p>
        </div>
        <div className="bg-indigo-50 p-5 rounded-3xl border border-indigo-100">
          <h4 className="font-bold text-indigo-400 text-sm mb-2 flex items-center gap-2"><AlertCircle size={14}/> reality check</h4>
          <p className="text-xs text-gray-600 leading-relaxed">{result.realityCheck}</p>
        </div>
      </div>

      {/* Vibe Check & Activity */}
      <div className="bg-lime-50 border-2 border-lime-100 p-6 rounded-3xl mb-8 text-center">
        <h3 className="text-gray-500 text-xs uppercase tracking-widest mb-2">inner child mission</h3>
        <p className="text-xl font-bold text-lime-700 mb-4">"{result.childhoodActivity}"</p>
        <p className="text-xs text-gray-500 italic">{result.vibeCheckSummary}</p>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-3">
        <Button onClick={handleShare} variant="secondary" className="w-full flex items-center justify-center gap-2">
          <Share2 size={18} /> Share to Story
        </Button>
        <Button onClick={onRestart} variant="outline" className="w-full">
          Restart Session ↺
        </Button>
      </div>
    </div>
  );
};

export default Results;