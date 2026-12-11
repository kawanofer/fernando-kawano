'use client';

import React from 'react';

import { motion, useReducedMotion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

import { Section } from '@/components/UI/Section';
import SectionTitle from '@/components/UI/SectionTitle';

import { skillColors, skillIcons } from '@/libs/skillIcons';
import { useTranslation } from '@/libs/translations';

import Pill from './Pill';

const PRIMARY_SKILLS = new Set([
  'React',
  'Next.js',
  'TypeScript',
  'Redux (Saga/Thunk/Toolkit)',
  'Node.js',
  'NestJS',
  'Tailwind CSS',
  'Jest',
  'Accessibility',
]);

type SkillCategory = {
  labelKey: string;
  skills: string[];
};

const skillCategories: SkillCategory[] = [
  {
    labelKey: 'skills.category.coreLanguages',
    skills: ['JavaScript', 'TypeScript'],
  },
  {
    labelKey: 'skills.category.frontEndFrameworks',
    skills: ['React', 'Next.js', 'AngularJS'],
  },
  {
    labelKey: 'skills.category.stateManagement',
    skills: [
      'Redux (Saga/Thunk/Toolkit)',
      'Context API',
      'Custom Elements',
      'jQuery',
    ],
  },
  {
    labelKey: 'skills.category.stylingUiUx',
    skills: [
      'Accessibility',
      'Bootstrap',
      'Design System',
      'Material-UI',
      'Responsive Web Design',
      'Styled-components',
      'Tailwind CSS',
    ],
  },
  {
    labelKey: 'skills.category.backEndDatabase',
    skills: [
      'Firebase',
      'MongoDB',
      'MySQL',
      'NestJS',
      'Node.js',
      'Prisma',
      'REST API',
    ],
  },
  {
    labelKey: 'skills.category.testingQuality',
    skills: ['Clean Code', 'Code Review', 'Jest', 'Unit Testing'],
  },
  {
    labelKey: 'skills.category.buildToolsDevOps',
    skills: ['Azure', 'Azure DevOps', 'CI/CD', 'Git', 'Vite', 'Webpack'],
  },
  {
    labelKey: 'skills.category.designCollaboration',
    skills: ['Adobe XD', 'Figma', 'Zeplin', 'Jira'],
  },
  {
    labelKey: 'skills.category.methodologies',
    skills: ['Agile', 'Bamboo', 'Jenkins', 'Kanban', 'Scrum'],
  },
  {
    labelKey: 'skills.category.aiDrivenLogic',
    skills: ['Cursor', 'Claude Code', 'GitHub Copilot', 'ChatGPT'],
  },
];

export default function Skills() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const primarySkills = skillCategories
    .flatMap(category => category.skills)
    .filter(skill => PRIMARY_SKILLS.has(skill));

  const secondaryCategories = skillCategories
    .map(category => ({
      ...category,
      skills: category.skills.filter(skill => !PRIMARY_SKILLS.has(skill)),
    }))
    .filter(category => category.skills.length > 0);

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.06,
      },
    },
  };

  const categoryVariants = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <Section id="skills" className="bg-background-2">
      <SectionTitle title={t('skills.title')} />

      <motion.div
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="container mb-10"
      >
        <p className="text-secondary mb-3 text-xs tracking-widest uppercase">
          {t('skills.core.title')}
        </p>
        <div className="flex flex-wrap gap-2">
          {primarySkills.map(skill => (
            <Pill
              key={skill}
              value={skill}
              {...(skillIcons[skill] ? { icon: skillIcons[skill] } : {})}
              {...(skillColors[skill] ? { iconColor: skillColors[skill] } : {})}
            />
          ))}
        </div>
      </motion.div>

      <details className="group container">
        <summary className="text-secondary hover:text-text focus-visible:ring-tertiary flex w-fit cursor-pointer list-none items-center gap-2 text-xs tracking-widest uppercase focus-visible:ring-2 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
          {t('skills.secondary.title')}
          <FaChevronDown
            className="h-3 w-3 transition-transform duration-200 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>

        <motion.div
          className="mt-6 flex flex-col gap-8"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
        >
          {secondaryCategories.map(category => (
            <motion.div key={category.labelKey} variants={categoryVariants}>
              <p className="text-secondary mb-3 text-xs tracking-widest uppercase">
                {t(category.labelKey)}
              </p>
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <Pill
                    key={skill}
                    value={skill}
                    {...(skillIcons[skill] ? { icon: skillIcons[skill] } : {})}
                    {...(skillColors[skill]
                      ? { iconColor: skillColors[skill] }
                      : {})}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </details>
    </Section>
  );
}
