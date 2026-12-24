'use client';

import { useEffect, useState } from 'react';

export type Language = 'en' | 'pt';

export const translations = {
  en: {
    // Navigation
    'nav.about': 'About me',
    'nav.education': 'Education',
    'nav.testimonials': 'Testimonials',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',

    // Hero Section
    'hero.greeting': 'Hi! I am',
    'hero.title': 'Senior Frontend Engineer',
    'hero.location': 'Curitiba - Brazil',
    'hero.downloadCV': 'Download CV',
    'hero.downloadCV.ariaSuffix': "(Fernando Kawano's CV, opens in new tab)",
    'hero.cta': "Let's talk",

    // About Me Section
    'about.title': 'About me',
    // TODO(fernando): any measurable outcome from this role? (e.g. performance gain %, team size, delivery time)
    'about.paragraph1':
      'As a Senior Frontend Engineer with over 10 years of experience, I specialize in engineering resilient, high-performance web applications using React, Next.js, and TypeScript.',
    // TODO(fernando): the Kenect/Maitha mentions have no numbers (unlike Lello's "1M+ users/3,000 condos") — any metric to add for those two?
    'about.paragraph2':
      'Throughout my career—spanning US-based SaaS platforms like Kenect, high-traffic enterprise solutions for 1M+ users at Lello Condomínios, and complex financial back-office systems at Maitha—I have focused on building scalable component-based architectures, robust state management patterns, and strict web accessibility standards.',
    // TODO(fernando): "reduces operational friction, optimizes performance" is a general claim — any concrete number backing it? (e.g. load time reduction, support tickets reduced)
    'about.paragraph3':
      'I bridge deep technical execution with product-minded thinking, ensuring that every interface we ship reduces operational friction, optimizes performance, and scales seamlessly.',
    'about.paragraph4':
      "Let's connect if you're looking for a senior engineer dedicated to clean architecture, high code quality, and exceptional user experiences.",
    'about.languages.english': 'English',
    'about.languages.portuguese': 'Portuguese (Brazil)',
    'about.languages.level.native': 'Native',
    'about.languages.level.advanced': 'C1/C2',

    // Education Section
    'education.title': 'Education',

    'education.degree1': 'Graduated, Mobile Applications and Cloud Computing',
    'education.institution1': 'Positivo University',
    'education.period1': '2013 - 2015',

    'education.degree2': "Bachelor's degree, Information Systems",
    'education.institution2': 'Positivo University',
    'education.period2': '2008 - 2011',

    'education.certification': 'Certifications',

    'education.cert1.period': 'Apr 2019',
    'education.cert1.title':
      'Exam 480: Programming in HTML5 with JavaScript and CSS3',
    'education.cert1.institution': 'Microsoft',
    'education.cert1.detail':
      'Microsoft certification validating proficiency in HTML5, JavaScript, and CSS3 for building modern web applications. ',
    'education.cert1.seeCredential': 'See Credential',

    // Skills Section
    'skills.title': 'Skills',
    'skills.category.coreLanguages': 'Core Languages',
    'skills.category.frontEndFrameworks': 'Front-End Frameworks',
    'skills.category.stateManagement': 'State Management',
    'skills.category.stylingUiUx': 'Styling & UI/UX',
    'skills.category.backEndDatabase': 'Back-End & Database',
    'skills.category.testingQuality': 'Testing & Quality',
    'skills.category.buildToolsDevOps': 'Build Tools & DevOps',
    'skills.category.designCollaboration': 'Design & Collaboration',
    'skills.category.methodologies': 'Methodologies & Tools',
    'skills.category.aiDrivenLogic': 'AI-Driven Logic',
    'skills.core.title': 'Core Skills',

    // Contact Section
    'contact.title': 'Contact',
    'contact.findMe': 'Find Me Elsewhere',
    'contact.connectWithMe': 'Connect with me on these platforms',
    'contact.gitHubDescription': 'View my code repositories',
    'contact.linkedInDescription': 'Professional network and career updates.',
    'contact.emailDescription': 'Send an email directly to me.',

    // Contact Form
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.sendMeAMessage': 'Send me a message',
    'contact.form.fields': 'Contact form fields',
    'contact.form.send': 'Send Message',
    'contact.form.sending': 'Sending...',
    'contact.form.success':
      'Thank you! Your message has been sent successfully!',
    'contact.form.error':
      'An error occurred while sending your message. Please try again later.',

    'contact.form.placeholder.name': 'Your full name',
    'contact.form.placeholder.subject': 'What is this about?',
    'contact.form.placeholder.message': 'Your message here...',

    'contact.form.name.help':
      'Enter your full name. This field is required and must be less than 100 characters.',
    'contact.form.email.help':
      'Enter a valid email address where you can be reached. This field is required.',
    'contact.form.subject.help':
      'Enter a brief subject for your message. This field is optional.',
    'contact.form.message.help':
      'Press Enter or Space to submit the contact form after filling in all required fields.',

    'contact.form.has': 'This form has',
    'contact.form.validation.errors': 'validation errors.',
    'contact.form.instructions':
      'Fields marked with an asterisk (*) are required. Use Tab to navigate between fields and Enter to submit.',
    'contact.form.help':
      'Review all fields before submitting. The send button activates once the required fields are filled in correctly.',

    // Projects Section
    'projects.title': 'Projects',
    'projects.subtitle':
      "Some projects I've worked on, showcasing different technologies and approaches to problem-solving.",
    'projects.description': 'Description:',
    'projects.technologies': 'Technologies:',
    'projects.code': 'Code',
    'projects.liveDemo': 'Live Demo',
    'projects.more.title': 'Want to see more?',
    'projects.more.description':
      'Check out my GitHub profile for more projects and contributions.',
    'projects.visitGithub': 'Visit GitHub',
    'projects.loading.images': 'Loading images...',

    // Testimonials (Home)
    'testimonials.title': 'Testimonials',
    'testimonials.subtitle':
      'What colleagues and managers say about working with me.',
    'testimonials.previous': 'Previous testimonial',
    'testimonials.next': 'Next testimonial',
    'testimonials.goto': 'Go to testimonial',
    'testimonials.gabriel-paiva.quote':
      "I've had the pleasure of working with Fernando for several years at a US-based company, where we collaborated on the same project. During that time, he led all Front-end development efforts, taking ownership of the entire process — from requirements refinement and technical implementation to deployment. Fernando is an extremely detail-oriented professional who consistently delivers high-quality work. He combines strong technical skills with a great sense of ownership and commitment, ensuring that every detail is carefully considered throughout the development process. Beyond his technical expertise, one of the things I particularly appreciate about Fernando is his curiosity and continuous drive to learn. He is always exploring new concepts and staying up to date with the latest developments in Front-end technologies and AI Engineering. I truly enjoyed working with him and would highly recommend Fernando to any team looking for a talented, proactive, and quality-driven engineer.",
    'testimonials.manollo-guedes.quote':
      'I had the opportunity to work with Fernando Kawano for about two years at Kenect, including one year as his manager on the Integrations team. During that time, Kawano was the sole Front End Engineer on the team during a key phase, taking on primary responsibility for our entire front-end. He contributed to the early development of a platform designed to enable low-code integrations with partner systems, playing an important role in building the initial foundation of the solution and maintaining it in its early stages. Fernando is a committed and collaborative professional who adapted to a challenging environment and supported the team in delivering important outcomes.',
    'testimonials.julio-cesar-woos.quote':
      'We worked together at a US-based company for about two years. During the project we were working on, he was solely responsible for the entire user interface we used, allowing the team to be more productive during deliveries. Fernando is an excellent front-end engineer, committed to his work and to generating value for the company. Always respectful, he is a great coworker!',
    'testimonials.pamela-goncalves.quote':
      'I had the opportunity to work with Fernando in a context of solutions focused on Agribusiness. He is a highly technically qualified professional, committed to the quality of deliveries. Fernando has a strong ability to structure front-end solutions with scalability, performance, and user experience in mind, which made a real difference in highly complex scenarios while staying mindful of deadlines. He is a reliable professional with a strong sense of responsibility who contributes directly to the evolution of the product and the team.',
    'testimonials.danilo-mesquita.quote':
      'Fernando is an extremely focused and committed professional. A high-performance developer!',

    // Featured Projects (Home)
    'projects.featured.title': 'Featured Projects',
    'projects.featured.subtitle':
      'A closer look at a few projects that shaped my recent work.',
    'projects.featured.seeAll': 'See all projects',
    'projects.lello.impact':
      'Scaled a management platform serving 1M+ residents across 3,000+ condominiums.',
    'projects.germini.impact':
      'Built the loyalty engine powering retention programs for agro & retail brands.',
    'projects.artExplorer.impact':
      "A full-stack discovery platform connecting users to the Met Museum's collection.",
    'projects.fluig.impact':
      'Shipped custom components and responsive UI for TOTVS Fluig, an enterprise platform unifying systems, people, and processes.',

    // Project Descriptions
    // Lello already has a real metric (1M+ users / 3,000 condos) — good as a reference for the others below.
    'projects.lello.description':
      'Lello Condominium, the largest condominium management company in Brazil, with over 1 million users and 3,000 condominiums.',
    // TODO(fernando): any usage/download numbers or performance figures for the gesture animations?
    'projects.swipeToDelete.description':
      'A minimalist Android app for cleaning up media galleries using swipe gestures. Swipe left to permanently delete a photo or video, swipe right to keep it — no hesitation, no folders, no clutter. Features 60fps animations powered by React Native Reanimated, paginated loading for large galleries, media filtering by type, and silent deletion on Android 11+.',
    // TODO(fernando): "contributed to developing... improving... implementing" is vague — scope/scale? (e.g. number of components, user base size)
    'projects.fluig.description':
      'Enterprise productivity & collaboration platform developed by TOTVS, unifying systems, people and processes. I contributed to developing custom components, improving user interface interactions, and implementing responsive design patterns for better user experience.',
    // TODO(fernando): any retention/engagement numbers from the loyalty programs built on this platform?
    'projects.germini.description':
      'Customer loyalty platform helping companies build and manage retention programs. Developed with modern React patterns, Redux for state management, and Material-UI for consistent design. Features include campaign management, customer analytics, and reward tracking.',
    // TODO(fernando): any performance numbers from the caching/queue systems (e.g. response time, throughput)?
    'projects.artExplorer.description':
      'A comprehensive web application that allows users to explore and discover artworks from the renowned Metropolitan Museum of Art in New York. Features modern UI, search functionality, favorites management, and includes both frontend and backend implementation with caching and queue systems.',
    'projects.button.visit.website': 'Visit Website',
    'projects.button.frontend.code': 'Frontend Code',
    'projects.button.backend.code': 'Backend Code',
    'projects.portfolio.description':
      'A personal portfolio showcasing projects developed by Fernando Kawano, highlighting his web design and development skills. The application is built with Next.js, React, and TypeScript, utilizing Material-UI and Tailwind CSS for a responsive and modern design.',

    // Carousel
    'carousel.previous': 'Previous image',
    'carousel.next': 'Next image',
    'carousel.goto': 'Go to image',

    // Footer
    'footer.rights': 'All rights reserved.',
  },
  pt: {
    // Navigation
    'nav.about': 'Sobre mim',
    'nav.education': 'Educação',
    'nav.experiences': 'Experiências',
    'nav.testimonials': 'Depoimentos',
    'nav.projects': 'Projetos',
    'nav.skills': 'Habilidades',
    'nav.contact': 'Contato',

    // Hero Section
    'hero.greeting': 'Olá! Eu sou o',
    'hero.title': 'Senior Frontend Engineer',
    'hero.location': 'Curitiba - Brasil',
    'hero.downloadCV': 'Baixar CV',
    'hero.downloadCV.ariaSuffix': '(CV de Fernando Kawano, abre em nova aba)',
    'hero.cta': 'Vamos conversar',

    // About Me Section
    'about.title': 'Sobre mim',
    'about.paragraph1':
      'Como Engenheiro Frontend Sênior com mais de 10 anos de experiência, sou especializado em desenvolver aplicações web resilientes e de alta performance usando React, Next.js e TypeScript.',
    'about.paragraph2':
      'Ao longo da minha carreira—passando por plataformas SaaS americanas como a Kenect, soluções corporativas de alto tráfego para mais de 1 milhão de usuários na Lello Condomínios, e sistemas financeiros complexos de back-office na Maitha—tenho focado em construir arquiteturas escaláveis baseadas em componentes, padrões robustos de gerenciamento de estado e rigorosos padrões de acessibilidade web.',
    'about.paragraph3':
      'Conecto a execução técnica profunda com uma mentalidade orientada a produto, garantindo que cada interface entregue reduza atrito operacional, otimize performance e escale sem problemas.',
    'about.paragraph4':
      'Vamos nos conectar se você está buscando um engenheiro sênior dedicado a arquitetura limpa, alta qualidade de código e experiências de usuário excepcionais.',
    'about.languages.english': 'Inglês',
    'about.languages.portuguese': 'Português (Brasil)',
    'about.languages.level.native': 'Nativo',
    'about.languages.level.advanced': 'C1/C2',

    // Education Section
    'education.title': 'Educação',

    'education.degree1': 'Graduado, Aplicações Móveis e Computação em Nuvem',
    'education.institution1': 'Universidade Positivo',
    'education.period1': '2013 - 2015',

    'education.degree2': 'Bacharel em Sistemas de Informação',
    'education.institution2': 'Universidade Positivo',
    'education.period2': '2008 - 2011',

    'education.certification': 'Certificações',

    'education.cert1.period': 'Abr 2019',
    'education.cert1.title':
      'Exame 480: Programação em HTML5 com JavaScript e CSS3',
    'education.cert1.institution': 'Microsoft',
    'education.cert1.detail':
      'Certificação Microsoft validando proficiência em HTML5, JavaScript e CSS3 para desenvolvimento de aplicações web modernas. ',
    'education.cert1.seeCredential': 'Ver Credencial',

    // Skills Section
    'skills.title': 'Habilidades',
    'skills.category.coreLanguages': 'Linguagens Principais',
    'skills.category.frontEndFrameworks': 'Frameworks Frontend',
    'skills.category.stateManagement': 'Gerenciamento de Estado',
    'skills.category.stylingUiUx': 'Estilização & UI/UX',
    'skills.category.backEndDatabase': 'Back-End & Banco de Dados',
    'skills.category.testingQuality': 'Testes & Qualidade',
    'skills.category.buildToolsDevOps': 'Build Tools & DevOps',
    'skills.category.designCollaboration': 'Design & Colaboração',
    'skills.category.methodologies': 'Metodologias & Ferramentas',
    'skills.category.aiDrivenLogic': 'Lógica Orientada por IA',
    'skills.core.title': 'Habilidades Principais',

    // Contact Section
    'contact.title': 'Contato',
    'contact.getInTouch': 'Entre em Contato',
    'contact.description':
      'Estou sempre interessado em novas oportunidades, colaborações e conversas sobre tecnologia, desenvolvimento web e projetos inovadores.',
    'contact.findMe': 'Encontre-me em Outros Lugares',
    'contact.connectWithMe': 'Conecte-se comigo nessas plataformas',
    'contact.gitHubDescription': 'Veja meus repositórios de código',
    'contact.emailDescription': 'Envie um e-mail diretamente para mim',
    'contact.linkedInDescription':
      'Rede profissional e atualizações de carreira.',

    // Contact Form
    'contact.form.name': 'Nome',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Assunto',
    'contact.form.message': 'Mensagem',
    'contact.form.sendMeAMessage': 'Envie uma mensagem',
    'contact.form.fields': 'Campos do formulário de contato',
    'contact.form.send': 'Enviar Mensagem',
    'contact.form.sending': 'Enviando...',
    'contact.form.success': 'Obrigado! Sua mensagem foi enviada com sucesso!',
    'contact.form.error':
      'Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente mais tarde.',

    'contact.form.placeholder.name': 'Seu nome completo',
    'contact.form.placeholder.subject': 'Sobre o que é isso?',
    'contact.form.placeholder.message': 'Sua mensagem aqui...',

    'contact.form.name.help':
      'Digite seu nome completo. Este campo é obrigatório e deve ter menos de 100 caracteres.',
    'contact.form.email.help':
      'Digite um endereço de e-mail válido onde você possa ser contatado. Este campo é obrigatório.',
    'contact.form.subject.help':
      'Digite um assunto breve para sua mensagem. Este campo é opcional.',
    'contact.form.message.help':
      'Pressione Enter ou Espaço para enviar o formulário de contato após preencher todos os campos obrigatórios.',

    'contact.form.has': 'Este formulário tem',
    'contact.form.validation.errors': 'erros de validação.',
    'contact.form.instructions':
      'Os campos marcados com um asterisco (*) são obrigatórios. Use Tab para navegar entre os campos e Enter para enviar.',
    'contact.form.help':
      'Revise todos os campos antes de enviar. O botão de envio é ativado quando os campos obrigatórios estão preenchidos corretamente.',

    // Projects Section
    'projects.title': 'Projetos',
    'projects.subtitle':
      'Alguns projetos nos quais trabalhei, demonstrando diferentes tecnologias e abordagens para resolução de problemas.',
    'projects.description': 'Descrição:',
    'projects.technologies': 'Tecnologias:',
    'projects.code': 'Código',
    'projects.liveDemo': 'Demo ao Vivo',
    'projects.more.title': 'Quer ver mais?',
    'projects.more.description':
      'Confira meu perfil no GitHub para mais projetos e contribuições.',
    'projects.visitGithub': 'Visitar GitHub',
    'projects.button.visit.website': 'Visitar Website',
    'projects.button.frontend.code': 'Código Frontend',
    'projects.button.backend.code': 'Código Backend',
    'projects.loading.images': 'Carregando imagens...',

    // Testimonials (Home)
    'testimonials.title': 'Depoimentos',
    'testimonials.subtitle':
      'O que colegas e gestores dizem sobre trabalhar comigo.',
    'testimonials.previous': 'Depoimento anterior',
    'testimonials.next': 'Próximo depoimento',
    'testimonials.goto': 'Ir para o depoimento',
    'testimonials.gabriel-paiva.quote':
      'Tive o prazer de trabalhar com o Fernando por vários anos em uma empresa norte-americana, onde colaboramos no mesmo projeto. Durante esse período, ele liderou todos os esforços de desenvolvimento Front-end, assumindo a responsabilidade por todo o processo — desde o refinamento de requisitos e a implementação técnica até o deploy. Fernando é um profissional extremamente detalhista que entrega consistentemente um trabalho de alta qualidade. Ele combina fortes habilidades técnicas com um grande senso de propriedade e comprometimento, garantindo que cada detalhe seja cuidadosamente considerado ao longo do processo de desenvolvimento. Além da sua expertise técnica, uma das coisas que mais aprecio no Fernando é sua curiosidade e vontade contínua de aprender. Ele está sempre explorando novos conceitos e se atualizando com os últimos desenvolvimentos em tecnologias Front-end e Engenharia de IA. Realmente gostei de trabalhar com ele e recomendo fortemente o Fernando para qualquer equipe em busca de um engenheiro talentoso, proativo e focado em qualidade.',
    'testimonials.manollo-guedes.quote':
      'Tive a oportunidade de trabalhar com o Fernando Kawano por cerca de dois anos na Kenect, incluindo um ano como seu gestor no time de Integrações. Durante esse período, Kawano foi o único Engenheiro Front End do time em uma fase-chave, assumindo a responsabilidade principal por todo o nosso front-end. Ele contribuiu para o desenvolvimento inicial de uma plataforma criada para viabilizar integrações low-code com sistemas de parceiros, desempenhando um papel importante na construção da base inicial da solução e na sua manutenção nos estágios iniciais. Fernando é um profissional comprometido e colaborativo, que se adaptou a um ambiente desafiador e apoiou o time na entrega de resultados importantes.',
    'testimonials.julio-cesar-woos.quote':
      'Trabalhamos juntos em uma empresa norte-americana por cerca de dois anos. Durante o projeto em que atuávamos, ele foi o único responsável por toda a interface de usuário que utilizávamos, permitindo que o time fosse mais produtivo nas entregas. Fernando é um excelente engenheiro front-end, comprometido com seu trabalho e com a geração de valor para a empresa. Sempre respeitoso, é um ótimo colega de equipe!',
    'testimonials.pamela-goncalves.quote':
      'Tive a oportunidade de trabalhar com o Fernando em um contexto de soluções voltadas para o Agronegócio. É um profissional muito qualificado tecnicamente e comprometido com a qualidade das entregas. O Fernando tem uma capacidade muito boa de estruturar soluções de front-end pensando em escalabilidade, performance e experiência do usuário, o que fez bastante diferença em cenários de alta complexidade e com o cuidado com os prazos. É um profissional confiável, com senso de responsabilidade e que contribui diretamente para a evolução do produto e do time.',
    'testimonials.danilo-mesquita.quote':
      'O Fernando é um profissional extremamente focado e comprometido. Um desenvolvedor de alto desempenho!',

    // Featured Projects (Home)
    'projects.featured.title': 'Projetos em Destaque',
    'projects.featured.subtitle':
      'Um olhar mais de perto sobre alguns projetos que marcaram meu trabalho recente.',
    'projects.featured.seeAll': 'Ver todos os projetos',
    'projects.lello.impact':
      'Escalei uma plataforma de gestão com mais de 1 milhão de moradores em 3.000+ condomínios.',
    'projects.germini.impact':
      'Construí o motor de fidelidade que alimenta programas de retenção para marcas de agro e varejo.',
    'projects.artExplorer.impact':
      'Uma plataforma full-stack de descoberta que conecta usuários ao acervo do Met Museum.',
    'projects.fluig.impact':
      'Desenvolvi componentes personalizados e interfaces responsivas para o TOTVS Fluig, uma plataforma empresarial que unifica sistemas, pessoas e processos.',

    // Project Descriptions
    // See the TODO(fernando) metric questions on the matching EN keys above — apply the same numbers here once provided.
    'projects.lello.description':
      'Lello condominios, a maior administradora de condomínios do Brasil, com mais de 1 milhão de usuários e 3.000 condomínios.',
    'projects.swipeToDelete.description':
      'Um aplicativo Android minimalista para organizar galerias de mídia usando gestos de deslize. Deslize para a esquerda para excluir permanentemente uma foto ou vídeo, deslize para a direita para mantê-la — sem hesitação, sem pastas, sem bagunça. Possui animações a 60fps com React Native Reanimated, carregamento paginado para galerias grandes, filtragem de mídia por tipo e exclusão silenciosa no Android 11+.',
    'projects.fluig.description':
      'Plataforma de produtividade e colaboração empresarial desenvolvida pela TOTVS, unificando sistemas, pessoas e processos. Contribuí para o desenvolvimento de componentes personalizados, aprimorando as interações da interface do usuário e implementando padrões de design responsivo para uma melhor experiência do usuário.',
    'projects.germini.description':
      'Plataforma de fidelidade do cliente que ajuda as empresas a construir e gerenciar programas de retenção. Desenvolvido com padrões modernos de React, Redux para gerenciamento de estado e Material-UI para design consistente. Os recursos incluem gerenciamento de campanhas, análise de clientes e rastreamento de recompensas.',
    'projects.artExplorer.description':
      'Uma aplicação web abrangente que permite aos usuários explorar e descobrir obras de arte do renomado Metropolitan Museum of Art em Nova York. Possui uma interface moderna, funcionalidade de busca, gerenciamento de favoritos e inclui implementação tanto no frontend quanto no backend com sistemas de cache e fila.',
    'projects.portfolio.description':
      'Um portfólio pessoal que exibe projetos desenvolvidos por Fernando Kawano, destacando habilidades em design e desenvolvimento web. A aplicação é construída com Next.js, React e TypeScript, utilizando Material-UI e Tailwind CSS para um design responsivo e moderno.',

    // Carousel
    'carousel.previous': 'Imagem anterior',
    'carousel.next': 'Próxima imagem',
    'carousel.goto': 'Ir para a imagem',

    // Footer
    'footer.rights': 'Todos os direitos reservados.',
  },
};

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

// Static translation function for SSR-safe usage
export const t = (key: string, language: Language = 'en'): string => {
  const translation = translations[language];
  return (translation as Record<string, string>)[key] || key;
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
