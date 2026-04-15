
import React, { useState, useEffect } from 'react';
import { JournalEntry, MoodType, AppSettings, EntryType } from '../types';
import MoodSelector from './MoodSelector';
import { FONT_MAP, REFLECTION_PROMPTS, COMPLEX_PROMPTS, THEME_CONFIG, ENTRY_TYPES } from '../constants';

interface EditorProps {
  entry: Partial<JournalEntry> | null;
  onSave: (entry: JournalEntry) => void;
  onCancel: () => void;
  settings: AppSettings;
}

const Editor: React.FC<EditorProps> = ({ entry, onSave, onCancel, settings }) => {
  const [title, setTitle] = useState(entry?.title || '');
  const [content, setContent] = useState(entry?.content || '');
  const [mood, setMood] = useState<MoodType>(entry?.mood || 'none');
  const [entryType, setEntryType] = useState<EntryType>(entry?.entryType || 'daily');
  const [isFavorite, setIsFavorite] = useState(entry?.isFavorite || false);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(entry?.tags || []);
  const [prompt, setPrompt] = useState('');

  const activeTheme = THEME_CONFIG[settings.theme];

  useEffect(() => {
    if (!entry?.content) {
      const randomPrompt = REFLECTION_PROMPTS[Math.floor(Math.random() * REFLECTION_PROMPTS.length)];
      setPrompt(randomPrompt);
    }
  }, [entry]);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim().toLowerCase()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const generateDeepPrompt = () => {
    const randomPrompt = COMPLEX_PROMPTS[Math.floor(Math.random() * COMPLEX_PROMPTS.length)];
    setPrompt(randomPrompt);
  };

  const handleSave = () => {
    if (!content.trim()) return;
    
    const newEntry: JournalEntry = {
      id: entry?.id || crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      date: entry?.date || new Date().toISOString(),
      mood,
      entryType,
      tags,
      isFavorite,
      emoji: '',
      wordCount,
    };
    onSave(newEntry);
  };

  return (
    <div className={`max-w-4xl mx-auto w-full transition-all duration-500 animate-in fade-in slide-in-from-bottom-4`}>
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onCancel}
          className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors flex items-center gap-1"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          Back to Timeline
        </button>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-2 rounded-full transition-all ${isFavorite ? 'bg-red-50 text-red-500 dark:bg-red-900/20' : 'text-slate-300 hover:text-red-400'}`}
          >
            <svg className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </button>
          <button
            onClick={handleSave}
            disabled={!content.trim()}
            className={`px-6 py-2 ${activeTheme.primary} ${activeTheme.hover} disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full font-medium transition-all shadow-lg ${settings.isDarkMode ? '' : activeTheme.shadow}`}
          >
            Save Entry
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-700 min-h-[70vh] flex flex-col">
        {prompt && (
          <div className={`mb-6 p-4 ${activeTheme.light} ${activeTheme.darkBg} rounded-xl border ${activeTheme.border} dark:border-slate-700 italic ${activeTheme.text} text-sm flex justify-between items-start`}>
            <span>Prompt: {prompt}</span>
            <button 
              onClick={generateDeepPrompt}
              className="ml-2 text-[10px] uppercase font-bold tracking-widest opacity-60 hover:opacity-100 underline decoration-dotted"
            >
              Get Deep Prompt
            </button>
          </div>
        )}

        {/* Type Picker */}
        <div className="mb-6 flex flex-wrap gap-2">
          {(Object.keys(ENTRY_TYPES) as EntryType[]).map(type => (
            <button
              key={type}
              onClick={() => setEntryType(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border flex items-center gap-1.5
                ${entryType === type 
                  ? `${activeTheme.light} ${activeTheme.border} ${activeTheme.text} dark:bg-slate-700 dark:border-slate-600` 
                  : 'bg-transparent border-slate-100 dark:border-slate-700 text-slate-400 hover:border-slate-200'}
              `}
            >
              <span>{ENTRY_TYPES[type].icon}</span>
              <span>{ENTRY_TYPES[type].label}</span>
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`w-full text-3xl md:text-4xl font-bold bg-transparent outline-none mb-6 placeholder:text-slate-200 dark:placeholder:text-slate-700 text-slate-800 dark:text-slate-100 ${FONT_MAP[settings.font]}`}
        />

        <div className="mb-6">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 block">How are you feeling?</label>
          <MoodSelector selectedMood={mood} onChange={setMood} />
        </div>

        <textarea
          autoFocus
          placeholder="Start writing your thoughts here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={`flex-grow w-full bg-transparent outline-none resize-none leading-relaxed text-lg md:text-xl text-slate-700 dark:text-slate-300 placeholder:text-slate-200 dark:placeholder:text-slate-700 ${FONT_MAP[settings.font]}`}
        />

        {/* Tags UI */}
        <div className="mt-8 pt-6 border-t border-slate-50 dark:border-slate-700/50">
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map(tag => (
              <span key={tag} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-md text-xs flex items-center gap-1">
                #{tag}
                <button onClick={() => removeTag(tag)} className="hover:text-red-500">&times;</button>
              </span>
            ))}
          </div>
          <input 
            type="text" 
            placeholder="Add tags (press Enter)..."
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            className="w-full bg-transparent outline-none text-sm text-slate-400 placeholder:text-slate-200 dark:placeholder:text-slate-700"
          />
        </div>

        <div className="mt-4 flex justify-between items-center text-xs text-slate-400">
          <div className="flex gap-4">
            <span>{wordCount} words</span>
            <span>{content.length} characters</span>
          </div>
          <div>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
