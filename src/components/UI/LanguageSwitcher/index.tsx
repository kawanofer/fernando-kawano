'use client';

import React from 'react';

import Image from 'next/image';

import { Language, useTranslation } from '@/libs/translations';

export default function LanguageSwitcher() {
  const { language, changeLanguage } = useTranslation();

  const handleLanguageChange = (lng: Language) => {
    changeLanguage(lng);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleLanguageChange('en')}
        aria-label="Switch to English"
        aria-pressed={language === 'en'}
        className={`focus-visible:ring-tertiary flex items-center gap-1 rounded-md px-2 py-1 transition-colors duration-200 hover:bg-zinc-800 focus-visible:ring-2 focus-visible:outline-none ${
          language === 'en' ? 'bg-zinc-800' : ''
        }`}
      >
        <Image
          src="/en.png"
          alt="English flag"
          width={20}
          height={20}
          className="rounded-sm"
        />
        <span className="text-secondary text-sm font-medium">EN</span>
      </button>

      <button
        onClick={() => handleLanguageChange('pt')}
        aria-label="Mudar para Português"
        aria-pressed={language === 'pt'}
        className={`focus-visible:ring-tertiary flex items-center gap-1 rounded-md px-2 py-1 transition-colors duration-200 hover:bg-zinc-800 focus-visible:ring-2 focus-visible:outline-none ${
          language === 'pt' ? 'bg-zinc-800' : ''
        }`}
      >
        <Image
          src="/br.png"
          alt="Brazilian flag"
          width={20}
          height={20}
          className="rounded-sm"
        />
        <span className="text-secondary text-sm font-medium">PT</span>
      </button>
    </div>
  );
}
