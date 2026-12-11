'use client';

import React from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { motion, useReducedMotion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { HiOutlineArrowTopRightOnSquare } from 'react-icons/hi2';

import { Section } from '@/components/UI/Section';
import SectionTitle from '@/components/UI/SectionTitle';

import { featuredProjectIds, projectsData } from '@/libs/projects';
import { useTranslation } from '@/libs/translations';

const MAX_TAGS = 5;

export default function FeaturedProjects() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const featuredProjects = featuredProjectIds
    .map(id => projectsData.find(project => project.id === id))
    .filter((project): project is NonNullable<typeof project> =>
      Boolean(project)
    );

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <Section id="projects" className="bg-background-2">
      <SectionTitle title={t('projects.featured.title')} />
      <p className="text-secondary -mt-6 mb-10 max-w-2xl text-lg">
        {t('projects.featured.subtitle')}
      </p>

      <motion.div
        className="grid grid-cols-1 gap-8 md:grid-cols-3"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
      >
        {featuredProjects.map(project => (
          <motion.article
            key={project.id}
            variants={cardVariants}
            className="border-border bg-card flex flex-col overflow-hidden rounded-xl border"
          >
            {project.images?.[0] && (
              <div className="bg-background relative h-48 w-full">
                <Image
                  src={project.images[0]}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  style={{ aspectRatio: '4 / 3' }}
                  placeholder="blur"
                  blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iIzNhNDc1MCIvPjwvc3ZnPg=="
                />
              </div>
            )}

            <div className="flex flex-1 flex-col p-6">
              <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="text-text text-lg font-semibold">
                  {project.title}
                </h3>
                <span className="text-tertiary border-tertiary/40 shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium">
                  {project.category}
                </span>
              </div>

              {project.impactKey && (
                <p className="text-secondary mb-4 text-sm leading-relaxed">
                  {t(project.impactKey)}
                </p>
              )}

              <div className="mb-5 flex flex-wrap gap-2">
                {project.technologies.slice(0, MAX_TAGS).map(tech => (
                  <span
                    key={tech}
                    className="bg-background-2 text-secondary rounded-full px-2.5 py-1 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-2 text-sm">
                {project.website && (
                  <Link
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-tertiary focus-visible:ring-tertiary inline-flex items-center gap-1.5 rounded focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <HiOutlineArrowTopRightOnSquare
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                    {t('projects.button.visit.website')}
                  </Link>
                )}
                {project.githubProjectFrontend && (
                  <Link
                    href={project.githubProjectFrontend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-tertiary focus-visible:ring-tertiary inline-flex items-center gap-1.5 rounded focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                    {t('projects.button.frontend.code')}
                  </Link>
                )}
                {project.githubProjectBackend && (
                  <Link
                    href={project.githubProjectBackend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-tertiary focus-visible:ring-tertiary inline-flex items-center gap-1.5 rounded focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <FaGithub className="h-4 w-4" aria-hidden="true" />
                    {t('projects.button.backend.code')}
                  </Link>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/Projects"
          className="bg-primary hover:bg-secondary focus-visible:ring-tertiary rounded-md px-5 py-2.5 text-white transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          {t('projects.featured.seeAll')}
        </Link>
      </div>
    </Section>
  );
}
