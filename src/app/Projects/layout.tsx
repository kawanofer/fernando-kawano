import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects - Fernando Kawano',
  description:
    'Explore my portfolio of frontend development projects including React applications, TypeScript implementations, and modern web solutions. See my work with TOTVS Fluig, Germini Loyalty Platform, and Art Explorer.',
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
  return <>{children}</>;
}
