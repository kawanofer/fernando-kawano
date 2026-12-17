# Fernando Kawano — Portfolio

My personal portfolio site, built with Next.js. It showcases my projects, skills, and background, and includes a contact form for reaching out directly.

**Live site:** [www.fernando-kawano-ivory.vercel.app/](https://fernando-kawano-ivory.vercel.app/)

![Architecture diagram](public/diagram.png)

## Features

- **Hero, About, Skills, Featured Projects, and Contact sections** on a single-page layout
- **Dedicated Projects page** with a full project list
- **Internationalization** — English and Portuguese, with a language switcher
- **Contact form** powered by [Resend](https://resend.com) for email delivery
- **Smooth animations** with Framer Motion
- **Light/dark theming** via MUI and Emotion
- PWA support (manifest, icons, service worker)

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19
- TypeScript
- [MUI](https://mui.com/) + Emotion for components and styling
- Tailwind CSS
- Framer Motion for animations
- React Hook Form + Yup for form validation
- Resend for transactional email
- Jest + React Testing Library for tests

## Getting Started

Requires Node.js 22+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Start the production server |
| `npm run lint` / `npm run lint:fix` | Lint the codebase |
| `npm run format` / `npm run format:check` | Format with Prettier |
| `npm test` / `npm run test:watch` / `npm run test:coverage` | Run the test suite |
| `npm run analyze` | Analyze the production bundle |

## Project Structure

```
src/
├── app/            # Next.js App Router pages (Home, Projects)
├── components/
│   ├── Layout/     # Navbar and shared layout pieces
│   ├── Sections/   # Hero, AboutMe, Skills, FeaturedProjects, Contact
│   └── UI/         # Reusable UI components (e.g. LanguageSwitcher)
└── libs/           # Translations, project data, skill icons, etc.
```

## Deployment

Deployed on [Vercel](https://vercel.com). Pushes to `main` trigger a production deployment.
