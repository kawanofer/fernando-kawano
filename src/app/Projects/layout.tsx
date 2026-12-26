import type { Metadata } from 'next';

import { StructuredData } from '@/components/SEO';

import { projectsData } from '@/libs/projects';
import { t } from '@/libs/translations-data';

export const metadata: Metadata = {
  title: {
    absolute: 'Projects - Fernando Kawano',
  },
  description:
    'Portfolio of frontend development projects by Fernando Kawano: React, TypeScript and Next.js apps including TOTVS Fluig, Germini Loyalty and Art Explorer.',
  keywords: [
    'Fernando Kawano Projects',
    'React Projects',
    'TypeScript Projects',
    'Frontend Portfolio',
    'Web Development Projects',
    'TOTVS Fluig',
    'Germini Loyalty',
    'Art Explorer',
    'Next.js Projects',
  ],
  alternates: {
    canonical: '/Projects',
  },
  openGraph: {
    title: 'Projects - Fernando Kawano Portfolio',
    description:
      'Explore my portfolio of frontend development projects including React applications, TypeScript implementations, and modern web solutions.',
    url: '/Projects',
    images: [
      {
        url: '/linkedin_final.png',
        width: 1254,
        height: 1254,
        alt: 'Fernando Kawano Projects Portfolio',
      },
    ],
  },
  twitter: {
    title: 'Projects - Fernando Kawano Portfolio',
    description:
      'Explore my portfolio of frontend development projects including React applications and modern web solutions.',
    images: ['/linkedin_final.png'],
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://fernando-kawano-ivory.vercel.app'
  ).replace(/\/$/, '');

  const projectsStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Fernando Kawano - Projects Portfolio',
    description:
      'Portfolio of frontend development projects by Fernando Kawano including React applications, TypeScript implementations, and modern web solutions.',
    url: `${baseUrl}/Projects`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projectsData.map((project, index) => ({
        '@type': 'CreativeWork',
        position: index + 1,
        name: project.title,
        description: t(project.descriptionKey),
        url: project.website || project.githubProjectFrontend,
        programmingLanguage: project.technologies,
        creator: {
          '@type': 'Person',
          name: 'Fernando Kawano',
        },
      })),
    },
  };

  return (
    <>
      <StructuredData data={projectsStructuredData} />
      {children}
    </>
  );
}
