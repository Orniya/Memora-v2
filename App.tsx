
import React, { useState, useEffect, useMemo } from 'react';
import { JournalEntry, AppSettings, MoodType, ThemeType, EntryType } from './types';
import { MOODS, FONT_MAP, THEME_CONFIG, ENTRY_TYPES } from './constants';
import { calculateStats, formatDate } from './utils';
import Editor from './components/Editor';
import EntryCard from './components/EntryCard';
import Settings from './components/Settings';
import InstallPWAButton from './components/InstallPWAButton';

const App: React.FC = () => {
  // --- State ---
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [activeEntry, setActiveEntry] = useState<Partial<JournalEntry> | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMood, setFilterMood] = useState<MoodType | 'all'>('all');
  const [filterType, setFilterType] = useState<EntryType | 'all'>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('memora_settings');
    return saved ? JSON.parse(saved) : {
      theme: 'mist',
      font: 'sans',
      isDarkMode: false,
      isFocusMode: false,
    };
  });

  const activeTheme = THEME_CONFIG[settings.theme];

  // --- Persistence ---
  useEffect(() => {
    const saved = localStorage.getItem('memora_entries');
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('memora_entries', JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem('memora_settings', JSON.stringify(settings));
    if (settings.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  // --- Derived State ---
  const filteredEntries = useMemo(() => {
    return entries
      .filter(e => {
        const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            e.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (e.tags && e.tags.some(t => t.includes(searchQuery.toLowerCase())));
        const matchesMood = filterMood === 'all' || e.mood === filterMood;
        const matchesType = filterType === 'all' || e.entryType === filterType;
        const matchesFavorite = !showFavoritesOnly || e.isFavorite;
        return matchesSearch && matchesMood && matchesType && matchesFavorite;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [entries, searchQuery, filterMood, filterType, showFavoritesOnly]);

  const stats = useMemo(() => calculateStats(entries), [entries]);

  const groupedEntries = useMemo<Record<string, JournalEntry[]>>(() => {
    const groups: Record<string, JournalEntry[]> = {};
    filteredEntries.forEach(entry => {
      const dateKey = formatDate(entry.date);
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(entry);
    });
    return groups;
  }, [filteredEntries]);

  // --- Handlers ---
  const handleSaveEntry = (entry: JournalEntry) => {
    setEntries(prev => {
      const exists = prev.find(e => e.id === entry.id);
      if (exists) {
        return prev.map(e => e.id === entry.id ? entry : e);
      }
      return [entry, ...prev];
    });
    setIsEditorOpen(false);
    setActiveEntry(null);
  };

  const handleDeleteEntry = (id: string) => {
    if (confirm('Delete this entry?')) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  const handleEditEntry = (entry: JournalEntry) => {
    setActiveEntry(entry);
    setIsEditorOpen(true);
  };

  const handleCreateNew = () => {
    setActiveEntry(null);
    setIsEditorOpen(true);
  };

  // --- Render ---
  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 bg-slate-50 dark:bg-slate-900 ${FONT_MAP[settings.font]}`}>
      
      {/* Header */}
      {!settings.isFocusMode && !isEditorOpen && (
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🌙</span>
              <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Memora</h1>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                title="Settings"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </button>
              <button 
                onClick={handleCreateNew}
                className={`px-5 py-2.5 rounded-full ${activeTheme.primary} ${activeTheme.hover} text-white font-medium transition-all shadow-lg ${settings.isDarkMode ? '' : activeTheme.shadow} active:scale-95`}
              >
                Write Entry
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-12">
        {isEditorOpen ? (
          <Editor 
            entry={activeEntry} 
            onSave={handleSaveEntry} 
            onCancel={() => setIsEditorOpen(false)}
            settings={settings}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Sidebar / Stats */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Your Journey</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl">
                    <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stats.totalEntries}</p>
                    <p className="text-xs text-slate-500">Entries</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl">
                    <p className={`text-2xl font-bold ${activeTheme.text}`}>{stats.currentStreak} 🔥</p>
                    <p className="text-xs text-slate-500">Day Streak</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl">
                    <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stats.totalWords.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">Words</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl">
                    <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{MOODS[stats.mostCommonMood].emoji}</p>
                    <p className="text-xs text-slate-500">Fav Mood</p>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="space-y-4">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Search entries or tags..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white dark:bg-slate-800 border-none rounded-2xl px-12 py-4 shadow-sm focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-700 outline-none transition-all dark:text-slate-100"
                  />
                  <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>

                <div className="flex items-center justify-between px-2">
                   <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Filters</h4>
                   <button 
                    onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    className={`flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest transition-colors ${showFavoritesOnly ? 'text-red-500' : 'text-slate-400'}`}
                   >
                     <svg className={`w-3 h-3 ${showFavoritesOnly ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                     Favorites Only
                   </button>
                </div>

                {/* Mood Filter */}
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => setFilterMood('all')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${filterMood === 'all' ? `${activeTheme.primary} text-white` : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}
                  >
                    Moods: All
                  </button>
                  {Object.values(MOODS).map(m => (
                    <button 
                      key={m.id}
                      onClick={() => setFilterMood(m.id)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${filterMood === m.id ? `${activeTheme.primary} text-white` : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}
                    >
                      {m.emoji} {m.id}
                    </button>
                  ))}
                </div>

                {/* Type Filter */}
                <div className="flex flex-wrap gap-2 pt-2">
                   <button 
                    onClick={() => setFilterType('all')}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${filterType === 'all' ? `${activeTheme.primary} text-white` : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}
                  >
                    Types: All
                  </button>
                  {(Object.keys(ENTRY_TYPES) as EntryType[]).map(type => (
                    <button 
                      key={type}
                      onClick={() => setFilterType(type)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${filterType === type ? `${activeTheme.primary} text-white` : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}
                    >
                      {ENTRY_TYPES[type].icon} {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="lg:col-span-8">
              {Object.keys(groupedEntries).length > 0 ? (
                <div className="space-y-12">
                  {Object.entries(groupedEntries).map(([date, entriesInDay]) => (
                    <div key={date} className="relative">
                      <div className="sticky top-24 z-20 bg-slate-50/90 dark:bg-slate-900/90 backdrop-blur-sm py-2 mb-6">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">{date}</h2>
                      </div>
                      <div className="space-y-6">
                        {(entriesInDay as JournalEntry[]).map(entry => (
                          <EntryCard 
                            key={entry.id} 
                            entry={entry} 
                            onClick={handleEditEntry}
                            onDelete={handleDeleteEntry}
                            font={FONT_MAP[settings.font]}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                  <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">🪶</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Your story starts here</h3>
                  <p className="text-slate-400 max-w-xs mx-auto mb-8">No entries found matching your criteria. Try adjusting filters or start writing.</p>
                  <button 
                    onClick={handleCreateNew}
                    className={`px-8 py-3 ${activeTheme.primary} ${activeTheme.hover} text-white rounded-full font-bold shadow-xl ${settings.isDarkMode ? '' : activeTheme.shadow} transition-all`}
                  >
                    Create Entry
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Settings Overlay */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm" onClick={() => setIsSettingsOpen(false)} />
          <div className="relative w-full max-w-md h-full bg-white dark:bg-slate-900 shadow-2xl animate-in slide-in-from-right duration-300">
            <Settings 
              settings={settings} 
              onUpdate={(updates) => setSettings(s => ({ ...s, ...updates }))}
              onClose={() => setIsSettingsOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Quick Action Button */}
      {!isEditorOpen && !isSettingsOpen && (
        <button 
          onClick={handleCreateNew}
          className={`fixed bottom-8 right-8 w-16 h-16 ${activeTheme.primary} ${activeTheme.hover} text-white rounded-full shadow-2xl ${settings.isDarkMode ? '' : activeTheme.shadow} flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 lg:hidden`}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
        </button>
      )}

      <InstallPWAButton
        className={`${activeTheme.primary} ${activeTheme.hover} ${settings.isDarkMode ? '' : activeTheme.shadow}`}
      />

      {/* Footer */}
      {!isEditorOpen && (
        <footer className="py-12 border-t border-slate-100 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-xl">🌙</span>
              <span className="text-sm font-medium">Memora Journal</span>
            </div>
            <p className="text-xs text-slate-400">© {new Date().getFullYear()} Memora. Private and Local-first.</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
