
export type MoodType = 'calm' | 'happy' | 'sad' | 'anxious' | 'grateful' | 'focused' | 'none';

export type EntryType = 'daily' | 'dream' | 'reflection' | 'travel' | 'goal' | 'idea';

export interface Mood {
  id: MoodType;
  label: string;
  emoji: string;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string; // ISO string
  mood: MoodType;
  entryType: EntryType;
  tags: string[];
  isFavorite: boolean;
  emoji?: string;
  wordCount: number;
}

export type ThemeType = 'mist' | 'dusk' | 'sage' | 'petal' | 'classic';
export type FontType = 'sans' | 'serif' | 'handwritten' | 'mono';

export interface AppSettings {
  theme: ThemeType;
  font: FontType;
  isDarkMode: boolean;
  isFocusMode: boolean;
}

export interface Statistics {
  totalEntries: number;
  currentStreak: number;
  totalWords: number;
  mostCommonMood: MoodType;
}
