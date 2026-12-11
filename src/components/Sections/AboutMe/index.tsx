'use client';

import React from 'react';

import Image from 'next/image';

import { motion, useReducedMotion } from 'framer-motion';

import { Tooltip } from '@mui/material';

import { Section } from '@/components/UI/Section';
import SectionTitle from '@/components/UI/SectionTitle';

import { useTranslation } from '@/libs/translations';

export default function AboutMe() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const photoVariants = {
    hidden: prefersReducedMotion ? {} : { x: -48, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: 'easeOut' as const },
    },
  };

  const textVariants = {
    hidden: prefersReducedMotion ? {} : { x: 48, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: 'easeOut' as const, delay: 0.15 },
    },
  };

  return (
    <Section id="aboutme" className="bg-background-2">
      <SectionTitle title={t('about.title')} />

      <div className="m-auto flex flex-col items-center justify-center md:flex-row md:items-start md:justify-between">
        <motion.div
          className="mr-0 mb-14 flex items-center md:mr-16"
          variants={photoVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-15%' }}
        >
          <Image
            className="bg-secondary rounded-full"
            src="/linkedin_final.png"
            alt="Fernando Kawano picture"
            width={290}
            height={290}
            quality={80}
            sizes="(max-width: 768px) 290px, 290px"
            priority
          />
        </motion.div>

        <motion.div
          className="bg-background p-4 text-white md:w-4/5"
          variants={textVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-15%' }}
        >
          <p className="text-lg leading-relaxed">
            {t('about.paragraph1')}
            <br />
            <br />
            {t('about.paragraph2')}
            <br />
            <br />
            {t('about.paragraph3')}
            <br />
            <br />
            {t('about.paragraph4')}
          </p>

          <div className="mt-5 flex gap-5">
            <div className="flex items-center gap-2">
              <Tooltip title={t('about.languages.portuguese')}>
                <Image
                  className="rounded-full"
                  src="/br.png"
                  alt="Brazilian flag"
                  width={20}
                  height={20}
                />
              </Tooltip>
              <p>{t('about.languages.level.native')}</p>
            </div>

            <div className="flex items-center gap-2">
              <Tooltip title={t('about.languages.english')}>
                <Image
                  className="rounded-full"
                  src="/en.png"
                  alt="English flag"
                  width={20}
                  height={20}
                />
              </Tooltip>
              <p>{t('about.languages.level.advanced')}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
