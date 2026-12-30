# criptichood.com

Source code for [criptichood.com](https://criptichood.com), the personal site of **Emmanuel Galadima**, a software engineer and co-founder of GrowencyAI. The site covers full-stack web, applied AI, and desktop software work.

## Features

- **Home hub** (`/`): live apps, planned tools and guides, open-source projects, and a short background section.
- **Portfolio** (`/portfolio`): experience, capabilities, selected work, open-source repositories, tech stack, FAQ, and contact form.
- **Case study** (`/work/ibuild3`): a closer look at the AI-assisted construction takeoff work.
- **Project pages** (`/projects/[slug]`): details and unique social cards for USBMode, LazyScreenRecorder, DisplayControl, and Ingall Firewall.
- **AI assistant and contact form**: portfolio-aware chat, form validation, rate limiting, and Supabase persistence.
- **Language switcher**: page translation through Google Translate, with English as the source content.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Framer Motion, Supabase, Vercel AI SDK, and Cloudflare Workers via OpenNext.

## Getting started

Requires Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/criptichood/portfolio.git
cd portfolio
npm install
```

Copy `example.env` to `.env.local` and fill in the values:

```env
GEMINI_API_KEY=
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
```

Without these values, the chatbot and contact form show their unavailable states.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks and deployment

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Cloudflare Workers build and preview:

```bash
npm run cf:build
npm run cf:preview
```

## Security

Never commit `.env.local` or live credentials. Only `example.env` belongs in git.

## License

Source code is licensed under the [MIT License](LICENSE). Personal copy, images, and project descriptions remain the property of Emmanuel Galadima.
