'use client';

import { useEffect, useState } from 'react';

import type { Language } from './translations-data';
import { t, translations } from './translations-data';

export type { Language };
export { t, translations };

// Global state management for language
let globalLanguage: Language = 'en';
let globalIsClient = false;
const listeners: Array<() => void> = [];

// Initialize language from localStorage when on client
const initializeLanguage = () => {
  if (typeof globalThis.window !== 'undefined' && !globalIsClient) {
    globalIsClient = true;
    const saved = localStorage.getItem('language') as Language;
    if (saved && (saved === 'en' || saved === 'pt')) {
      globalLanguage = saved;
    }
    document.documentElement.lang = globalLanguage === 'pt' ? 'pt-BR' : 'en';
    // Notify all components about the initial language
    listeners.forEach(listener => listener());
  }
};

// Global language change function
export const changeGlobalLanguage = (newLanguage: Language) => {
  globalLanguage = newLanguage;
  if (typeof globalThis.window !== 'undefined') {
    localStorage.setItem('language', newLanguage);
    document.documentElement.lang = newLanguage === 'pt' ? 'pt-BR' : 'en';
  }
  // Notify all subscribed components
  listeners.forEach(listener => listener());
};

// Client-side translation hook with shared state management
export const useTranslation = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Initialize global state if not already done
    initializeLanguage();

    setIsClient(true);
    setLanguage(globalLanguage);

    // Subscribe to language changes
    const updateLanguage = () => {
      setLanguage(globalLanguage);
    };

    listeners.push(updateLanguage);

    // Cleanup subscription on unmount
    return () => {
      const index = listeners.indexOf(updateLanguage);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, []);

  const changeLanguage = (newLanguage: Language) => {
    changeGlobalLanguage(newLanguage);
  };

  const translate = (key: string): string => {
    // Always use 'en' during SSR and initial render to prevent hydration mismatches
    // Only switch to user preference after client hydration is complete
    if (!isClient) {
      return t(key, 'en');
    }
    return t(key, language);
  };

  return {
    language: isClient ? language : 'en',
    changeLanguage,
    t: translate,
  };
};
