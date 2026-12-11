'use client';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { motion, useReducedMotion } from 'framer-motion';
import { FaCloudDownloadAlt } from 'react-icons/fa';

import Button from '@/components/UI/Button';
import { Section } from '@/components/UI/Section';

import { useTranslation } from '@/libs/translations';

import KawanoKanji from '/public/kawano-kanji.svg';

export default function Hero() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const handleOpenCV = () => {
    if (localStorage.getItem('language') === 'en') {
      window.open(
        'https://drive.google.com/file/d/1Hr9KCd0R1M77C6o5iDPC8n6SbjsI1HjT/view?usp=sharing',
        '_blank'
      );
      return;
    }
    window.open(
      'https://drive.google.com/file/d/1Ht85MjFojY6TnbW-1mpwUtnfI8859ZpW/view?usp=sharing',
      '_blank'
    );
  };

  const textVariants = {
    hidden: prefersReducedMotion ? {} : { x: -48, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: 'easeOut' as const },
    },
  };

  const imageVariants = {
    hidden: prefersReducedMotion ? {} : { x: 48, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: 'easeOut' as const, delay: 0.2 },
    },
  };

  return (
    <Section
      className="flex justify-between"
      role="banner"
      aria-label="Hero introduction"
    >
      <motion.div
        className="flex w-full flex-col justify-between lg:w-auto"
        variants={textVariants}
        initial="hidden"
        animate="visible"
      >
        <header className="mb-8 text-center lg:text-left">
          <h1 className="color-text text-4xl font-bold sm:text-5xl">
            <span className="block">{t('hero.greeting')}</span>
            <span className="block">
              Fernando{' '}
              <span className="text-tertiary">
                <strong>Kawano</strong>
              </span>
            </span>
          </h1>
          <p className="pt-2 text-xl font-thin text-zinc-500 sm:text-2xl">
            {t('hero.title')}
          </p>
          <p className="flex justify-center pt-2 text-base font-thin text-zinc-500 sm:text-lg lg:justify-start">
            {t('hero.location')}
          </p>
          <p className="text-tertiary flex justify-center pt-4 text-sm italic sm:text-base lg:justify-start">
            {t('hero.positioning')}
          </p>
        </header>

        <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
          <Button
            icon={FaCloudDownloadAlt}
            onClick={handleOpenCV}
            className="flex w-48 items-center gap-3"
            aria-label="Download Fernando Kawano's CV (opens in new tab)"
          >
            {t('hero.downloadCV')}
          </Button>
          <Link
            href="/#contact"
            className="border-tertiary text-tertiary hover:bg-tertiary focus-visible:ring-tertiary flex w-48 items-center justify-center rounded-md border px-4 py-2 transition-colors hover:text-black focus-visible:ring-2 focus-visible:outline-none"
          >
            {t('hero.cta')}
          </Link>
        </div>
      </motion.div>

      <motion.div
        className="hidden lg:block"
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        aria-hidden="true"
      >
        <Image
          alt=""
          className="rounded-full bg-white"
          priority={true}
          src={KawanoKanji}
          width={400}
          height={400}
          sizes="(max-width: 768px) 0px, (max-width: 1024px) 300px, 400px"
          style={{ width: '100%', height: 'auto', maxWidth: '400px' }}
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciPjxzdG9wIHN0b3AtY29sb3I9IiNmZmYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmOWY5ZjkiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0idXJsKCNnKSIvPjwvc3ZnPg=="
        />
      </motion.div>
    </Section>
  );
}
