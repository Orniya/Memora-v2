
import React from 'react';
import { AppSettings, ThemeType, FontType } from '../types';
import { THEME_CONFIG, FONT_MAP } from '../constants';

interface SettingsProps {
  settings: AppSettings;
  onUpdate: (updates: Partial<AppSettings>) => void;
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdate, onClose }) => {
  const activeTheme = THEME_CONFIG[settings.theme];

  return (
    <div className="p-6 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Settings</h2>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="space-y-8">
        {/* Appearance */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Appearance</h3>
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
            <span className="text-slate-700 dark:text-slate-300 font-medium">Dark Mode</span>
            <button 
              onClick={() => onUpdate({ isDarkMode: !settings.isDarkMode })}
              className={`w-12 h-6 rounded-full transition-colors relative ${settings.isDarkMode ? activeTheme.primary : 'bg-slate-200 dark:bg-slate-700'}`}
            >
              <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${settings.isDarkMode ? 'translate-x-6' : ''}`} />
            </button>
          </div>
        </section>

        {/* Theme Color */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Color Palette</h3>
          <div className="grid grid-cols-5 gap-3">
            {(Object.keys(THEME_CONFIG) as ThemeType[]).map((t) => (
              <button
                key={t}
                onClick={() => onUpdate({ theme: t })}
                className={`
                  aspect-square rounded-xl transition-all border-2 flex items-center justify-center
                  ${settings.theme === t ? 'border-slate-800 dark:border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'}
                  ${THEME_CONFIG[t].accent}
                `}
                title={t.charAt(0).toUpperCase() + t.slice(1)}
              >
                {settings.theme === t && (
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Font Style */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Font Style</h3>
          <div className="grid grid-cols-1 gap-2">
            {(Object.keys(FONT_MAP) as FontType[]).map((f) => (
              <button
                key={f}
                onClick={() => onUpdate({ font: f })}
                className={`
                  w-full p-4 text-left rounded-2xl border transition-all
                  ${settings.font === f 
                    ? `border-slate-800 dark:border-slate-200 ${activeTheme.light} ${activeTheme.darkBg} ${activeTheme.text} font-bold` 
                    : 'border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-200 dark:hover:border-slate-700'}
                  ${FONT_MAP[f]}
                `}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)} Typography
              </button>
            ))}
          </div>
        </section>

        {/* Data Management */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Data</h3>
          <button 
            onClick={() => {
              if (confirm('Are you sure you want to clear all your journal entries? This cannot be undone.')) {
                localStorage.removeItem('memora_entries');
                window.location.reload();
              }
            }}
            className="w-full p-4 text-center rounded-2xl border border-red-100 dark:border-red-900/30 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors font-medium"
          >
            Clear All Data
          </button>
        </section>
      </div>
    </div>
  );
};

export default Settings;
