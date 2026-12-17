export interface TestimonialData {
  id: string;
  name: string;
  title: string;
  relationship: string;
  date: string;
  quoteKey: string;
  avatar?: string;
}

export const testimonialsData: TestimonialData[] = [
  {
    id: 'gabriel-paiva',
    name: 'Gabriel Paiva',
    title: 'Software Engineer at Shippo',
    relationship: 'Worked with Fernando on the same team',
    date: 'December 2026',
    avatar: '/testimonials/gabriel.jpg',
    quoteKey: 'testimonials.gabriel-paiva.quote',
  },
  {
    id: 'manollo-guedes',
    name: 'Manollo Guedes',
    title: 'Staff Software Engineer | Java Specialist | Team Leader',
    relationship: 'Managed Fernando directly',
    date: 'April 2026',
    avatar: '/testimonials/manollo.jpg',
    quoteKey: 'testimonials.manollo-guedes.quote',
  },
  {
    id: 'julio-cesar-woos',
    name: 'Julio Cesar Woos',
    title: 'Java Full Stack Developer',
    relationship: 'Worked with Fernando on the same team',
    date: 'April 2026',
    avatar: '/testimonials/julio.jpg',
    quoteKey: 'testimonials.julio-cesar-woos.quote',
  },
  {
    id: 'pamela-goncalves',
    name: 'Pâmela Gonçalves',
    title:
      'Product Manager | Logística, Financeiro, PDVs, ERPs e Loyalty (Fidelização) B2B, B2C & SaaS',
    relationship: 'Worked with Fernando on the same team',
    date: 'April 2026',
    avatar: '/testimonials/pamela.jpg',
    quoteKey: 'testimonials.pamela-goncalves.quote',
  },
  {
    id: 'danilo-mesquita',
    name: 'Danilo Mesquita',
    title: 'Especialista em Produtos SaaS | Inovação | Tecnologia',
    relationship: 'Managed Fernando directly',
    date: 'June 2018',
    avatar: '/testimonials/danilo.jpg',
    quoteKey: 'testimonials.danilo-mesquita.quote',
  },
];
