
import { Mood, ThemeType, FontType, MoodType, EntryType } from './types';

export const MOODS: Record<MoodType, Mood> = {
  calm: {
    id: 'calm',
    label: 'Calm',
    emoji: '🌊',
    color: '#64748b',
    bgClass: 'bg-slate-100 dark:bg-slate-800/50',
    textClass: 'text-slate-600 dark:text-slate-400',
    borderClass: 'border-slate-200 dark:border-slate-700'
  },
  happy: {
    id: 'happy',
    label: 'Happy',
    emoji: '☀️',
    color: '#eab308',
    bgClass: 'bg-yellow-50 dark:bg-yellow-900/20',
    textClass: 'text-yellow-600 dark:text-yellow-400',
    borderClass: 'border-yellow-200 dark:border-yellow-800/50'
  },
  sad: {
    id: 'sad',
    label: 'Sad',
    emoji: '🌧️',
    color: '#3b82f6',
    bgClass: 'bg-blue-50 dark:bg-blue-900/20',
    textClass: 'text-blue-600 dark:text-blue-400',
    borderClass: 'border-blue-200 dark:border-blue-800/50'
  },
  anxious: {
    id: 'anxious',
    label: 'Anxious',
    emoji: '☁️',
    color: '#8b5cf6',
    bgClass: 'bg-purple-50 dark:bg-purple-900/20',
    textClass: 'text-purple-600 dark:text-purple-400',
    borderClass: 'border-purple-200 dark:border-purple-800/50'
  },
  grateful: {
    id: 'grateful',
    label: 'Grateful',
    emoji: '✨',
    color: '#ec4899',
    bgClass: 'bg-pink-50 dark:bg-pink-900/20',
    textClass: 'text-pink-600 dark:text-pink-400',
    borderClass: 'border-pink-200 dark:border-pink-800/50'
  },
  focused: {
    id: 'focused',
    label: 'Focused',
    emoji: '🎯',
    color: '#10b981',
    bgClass: 'bg-emerald-50 dark:bg-emerald-900/20',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    borderClass: 'border-emerald-200 dark:border-emerald-800/50'
  },
  none: {
    id: 'none',
    label: 'Neutral',
    emoji: '⚪',
    color: '#94a3b8',
    bgClass: 'bg-slate-50 dark:bg-slate-800/30',
    textClass: 'text-slate-500 dark:text-slate-400',
    borderClass: 'border-slate-200 dark:border-slate-800'
  }
};

export const ENTRY_TYPES: Record<EntryType, { label: string; icon: string }> = {
  daily: { label: 'Daily Reflection', icon: '📝' },
  dream: { label: 'Dream Journal', icon: '🌙' },
  reflection: { label: 'Deep Thought', icon: '💭' },
  travel: { label: 'Travel Log', icon: '✈️' },
  goal: { label: 'Goal Tracking', icon: '🎯' },
  idea: { label: 'Idea Lab', icon: '💡' }
};

export interface ThemeClasses {
  primary: string;
  hover: string;
  light: string;
  text: string;
  border: string;
  shadow: string;
  accent: string;
  darkBg: string;
}

export const THEME_CONFIG: Record<ThemeType, ThemeClasses> = {
  mist: {
    primary: 'bg-indigo-600',
    hover: 'hover:bg-indigo-700',
    light: 'bg-indigo-50',
    text: 'text-indigo-600',
    border: 'border-indigo-200',
    shadow: 'shadow-indigo-200',
    accent: 'bg-indigo-500',
    darkBg: 'dark:bg-indigo-900/20'
  },
  dusk: {
    primary: 'bg-violet-600',
    hover: 'hover:bg-violet-700',
    light: 'bg-violet-50',
    text: 'text-violet-600',
    border: 'border-violet-200',
    shadow: 'shadow-violet-200',
    accent: 'bg-violet-500',
    darkBg: 'dark:bg-violet-900/20'
  },
  sage: {
    primary: 'bg-emerald-600',
    hover: 'hover:bg-emerald-700',
    light: 'bg-emerald-50',
    text: 'text-emerald-600',
    border: 'border-emerald-200',
    shadow: 'shadow-emerald-200',
    accent: 'bg-emerald-500',
    darkBg: 'dark:bg-emerald-900/20'
  },
  petal: {
    primary: 'bg-rose-600',
    hover: 'hover:bg-rose-700',
    light: 'bg-rose-50',
    text: 'text-rose-600',
    border: 'border-rose-200',
    shadow: 'shadow-rose-200',
    accent: 'bg-rose-500',
    darkBg: 'dark:bg-rose-900/20'
  },
  classic: {
    primary: 'bg-slate-700',
    hover: 'hover:bg-slate-800',
    light: 'bg-slate-100',
    text: 'text-slate-700',
    border: 'border-slate-300',
    shadow: 'shadow-slate-200',
    accent: 'bg-slate-600',
    darkBg: 'dark:bg-slate-800/40'
  }
};

export const FONT_MAP: Record<FontType, string> = {
  sans: 'font-sans-clean',
  serif: 'font-serif-elegant',
  handwritten: 'font-handwritten text-xl',
  mono: 'font-mono-code'
};

export const REFLECTION_PROMPTS = [
  "What made you smile today?",
  "Describe a challenge you faced and how you handled it.",
  "What are three things you're grateful for right now?",
  "What is one thing you'd like to achieve tomorrow?",
  "How did you care for yourself today?",
  "What was the most peaceful moment of your day?",
  "If you could relive one moment from today, what would it be?",
  "What's a song or a piece of art that reflects your mood today?",
  "Write about a person who inspired you recently.",
  "What's one thing you've learned about yourself this week?"
];

export const COMPLEX_PROMPTS = [
  "If you were to write a letter to your version from 5 years ago, what truth would you emphasize?",
  "What is a 'quiet strength' you've noticed in yourself recently that others might overlook?",
  "Describe a conversation you had today that felt incomplete. What was left unsaid?",
  "Identify a habit that currently serves you, and one that restricts you. How can you balance them?",
  "If your current life was a movie, what would the central theme of this 'chapter' be?",
  "What fear is currently masquerading as 'caution' or 'practicality' in your life?",
  "Recall a moment of failure. Looking back, what 'hidden gift' did it eventually provide?"
];
