import React, { useState } from 'react';

interface VibeCheckProps {
  onVibeSelect: (mood: number) => void;
  selectedMood: number | null;
}

const VibeCheck: React.FC<VibeCheckProps> = ({ onVibeSelect, selectedMood }) => {
  const moods = [
    { val: 1, emoji: "🌧️", label: "heavy" },
    { val: 2, emoji: "☁️", label: "meh" },
    { val: 3, emoji: "😐", label: "okay" },
    { val: 4, emoji: "⛅", label: "good" },
    { val: 5, emoji: "✨", label: "slaying" },
  ];

  return (
    <div className="mt-8 p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-sky-100/50 w-full max-w-md mx-auto">
      <h4 className="text-center text-gray-500 text-sm font-medium mb-3">the vibe check ✨</h4>
      <div className="flex justify-between items-center px-2">
        {moods.map((m) => (
          <button
            key={m.val}
            onClick={() => onVibeSelect(m.val)}
            className={`flex flex-col items-center transition-all duration-300 ${
              selectedMood === m.val ? 'scale-125 opacity-100' : 'opacity-50 hover:opacity-80 hover:scale-110'
            }`}
          >
            <span className="text-2xl mb-1">{m.emoji}</span>
            <span className="text-[10px] uppercase tracking-wider text-gray-400">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default VibeCheck;