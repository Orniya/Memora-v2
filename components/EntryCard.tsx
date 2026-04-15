
import React from 'react';
import { JournalEntry } from '../types';
import { MOODS, FONT_MAP, ENTRY_TYPES } from '../constants';
import { formatDate, formatTime, exportToTxt } from '../utils';

interface EntryCardProps {
  entry: JournalEntry;
  onClick: (entry: JournalEntry) => void;
  onDelete: (id: string) => void;
  font: string;
}

const EntryCard: React.FC<EntryCardProps> = ({ entry, onClick, onDelete, font }) => {
  const moodData = MOODS[entry.mood];
  const typeData = ENTRY_TYPES[entry.entryType || 'daily'];

  return (
    <div 
      className={`
        group relative p-6 rounded-2xl border bg-white dark:bg-slate-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 
        ${moodData.borderClass}
      `}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${moodData.bgClass}`}>
            {moodData.emoji}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{formatTime(entry.date)}</h4>
              <span className="text-[10px] px-1.5 py-0.5 bg-slate-50 dark:bg-slate-700 rounded text-slate-500 uppercase font-bold tracking-tighter">
                {typeData.icon} {entry.entryType}
              </span>
              {entry.isFavorite && (
                <svg className="w-3 h-3 text-red-500 fill-current" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              )}
            </div>
            <h3 className={`text-xl font-bold text-slate-800 dark:text-slate-100 line-clamp-1`}>{entry.title || 'Untitled Entry'}</h3>
          </div>
        </div>
        
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={(e) => { e.stopPropagation(); exportToTxt(entry); }}
            className="p-2 text-slate-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
            title="Export as Text"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onDelete(entry.id); }}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
            title="Delete Entry"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1-1H7a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
      </div>

      <div 
        onClick={() => onClick(entry)}
        className="cursor-pointer"
      >
        <p className={`text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4 ${font}`}>
          {entry.content}
        </p>

        {entry.tags && entry.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {entry.tags.map(tag => (
              <span key={tag} className="text-[10px] text-slate-400 italic">#{tag}</span>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-700/50">
          <span className={`text-xs font-medium px-2 py-1 rounded-md ${moodData.bgClass} ${moodData.textClass}`}>
            {moodData.label}
          </span>
          <span className="text-xs text-slate-400">{entry.wordCount} words</span>
        </div>
      </div>
    </div>
  );
};

export default EntryCard;
