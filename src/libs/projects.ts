export interface ProjectData {
  id: string;
  title: string;
  descriptionKey: string;
  impactKey?: string;
  category: 'Front-end' | 'Fullstack' | 'Mobile';
  technologies: string[];
  images?: string[];
  website?: string;
  githubProjectFrontend?: string;
  githubProjectBackend?: string;
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
}

export const featuredProjectIds = ['lello', 'germini', 'fluig'];

export const projectsData: ProjectData[] = [
  {
    id: 'lello',
    title: 'Lello Condominios',
    descriptionKey: 'projects.lello.description',
    impactKey: 'projects.lello.impact',
    technologies: [
      'Context API',
      'Material-UI',
      'React Hook Form',
      'React',
      'Redux',
      'TypeScript',
    ],
    images: [
      '/projects/lello1.avif',
      '/projects/lello2.avif',
      '/projects/lello3.avif',
    ],
    website: 'https://www.lellocondominios.com.br/',
    category: 'Front-end',
  },
  {
    id: 'fluig',
    title: 'TOTVS Fluig',
    descriptionKey: 'projects.fluig.description',
    impactKey: 'projects.fluig.impact',
    technologies: [
      'CSS3',
      'Custom Elements',
      'ES6+',
      'HTML5',
      'JavaScript',
      'KendoUI',
      'MustacheJs',
      'SASS',
    ],
    images: [
      '/projects/fluig1.avif',
      '/projects/fluig2.avif',
      '/projects/fluig3.avif',
    ],
    website: 'https://en.fluig.com/',
    category: 'Front-end',
  },
  {
    id: 'germini',
    title: 'Germini Platform – Agro & Retail Loyalty Management',
    descriptionKey: 'projects.germini.description',
    impactKey: 'projects.germini.impact',
    technologies: [
      'Chart.js',
      'Context API',
      'i18next',
      'Material-UI',
      'React',
      'Redux-thunk',
      'REST API',
    ],
    images: ['/projects/germini1.avif', '/projects/germini2.avif'],
    website: 'https://germini.com.br/',
    category: 'Front-end',
  },
  {
    id: 'art-explorer',
    title: 'Art Explorer React',
    descriptionKey: 'projects.artExplorer.description',
    impactKey: 'projects.artExplorer.impact',
    images: [
      '/projects/met_museum1.avif',
      '/projects/met_museum2.avif',
      '/projects/met_museum3.avif',
    ],
    technologies: [
      'Express',
      'Jest',
      'Material-UI',
      'MongoDB',
      'Next.js',
      'Node.js',
      'React',
      'RTL',
      'TypeScript',
    ],
    githubProjectFrontend: 'https://github.com/kawanofer/art-explorer-react',
    githubProjectBackend: 'https://github.com/kawanofer/met-museum-backend',
    category: 'Fullstack',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    descriptionKey: 'projects.portfolio.description',
    images: ['/projects/portfolio1.avif', '/projects/portfolio2.avif'],
    technologies: [
      'i18next',
      'Material-UI',
      'Next.js',
      'React',
      'Tailwind CSS',
      'TypeScript',
    ],
    githubProjectFrontend: 'https://github.com/kawanofer/fernando-kawano',
    // TODO(fernando): confirm the live URL to show here (custom domain vs. the Vercel default below).
    website:
      process.env.NEXT_PUBLIC_SITE_URL ||
      'https://fernando-kawano-ivory.vercel.app/',
    category: 'Front-end',
  },
  {
    id: 'swipe-to-delete',
    title: 'Swipe to Delete',
    descriptionKey: 'projects.swipeToDelete.description',
    technologies: [
      'Expo Router',
      'Expo',
      'React Native Gesture Handler',
      'React Native Reanimated',
      'React Native',
      'TypeScript',
    ],
    images: ['/projects/swap_to_delete.avif'],
    githubUrl: 'https://github.com/kawanofer/swipe-to-delete',
    category: 'Mobile',
    // TODO(fernando): add a demo video/store link (demoUrl) once available.
  },
];

export function getProjectById(id: string): ProjectData | undefined {
  return projectsData.find(project => project.id === id);
}
