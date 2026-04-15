
import React from 'react';
import { MOODS } from '../constants';
import { MoodType } from '../types';

interface MoodSelectorProps {
  selectedMood: MoodType;
  onChange: (mood: MoodType) => void;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({ selectedMood, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2 py-4">
      {Object.values(MOODS).map((mood) => (
        <button
          key={mood.id}
          onClick={() => onChange(mood.id)}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-200
            ${selectedMood === mood.id 
              ? `${mood.bgClass} ${mood.textClass} ${mood.borderClass} ring-2 ring-offset-1 ring-current scale-105` 
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300'}
          `}
        >
          <span>{mood.emoji}</span>
          <span className="text-sm font-medium">{mood.label}</span>
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;
