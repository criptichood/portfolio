# Emmanuel Galadima - Portfolio

Source code for [criptichood.com](https://criptichood.com), the personal site of **Emmanuel Galadima**, a software engineer and co-founder of GrowencyAI. The site presents his work across full-stack web, applied AI, and desktop software, with a focus on security-minded architecture.

The site was built iteratively with the help of an AI coding partner.

## What is here

- **Home hub (`/`)**: live apps (Idea Board, SiteStories), a roadmap for planned tools and guides, an open-source section, and a short background section.
- **Portfolio (`/portfolio`)**: hero, about, roles, capabilities, selected work, open-source repos, tech stack, FAQ, and contact form.
- **Case study (`/work/ibuild3`)**: a deeper look at the AI-assisted blueprint takeoff work.
- **AI assistant**: a chat widget powered by Google Gemini through the Vercel AI SDK. It answers questions using the portfolio content and redirects off-topic questions.
- **Contact form**: name, email, and message fields with Zod validation, IP-based rate limiting, and Supabase persistence.
- **Translation**: a language switcher backed by Google Translate. The source content itself lives in English only.

## Tech stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, version 16)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI components**: [shadcn/ui](https://ui.shadcn.com/)
- **Animation**: [Motion](https://motion.dev/) (Framer Motion)
- **AI**: [Vercel AI SDK](https://ai-sdk.dev/) with [Google Gemini](https://ai.google.dev/)
- **Database**: [Supabase](https://supabase.com/)
- **Forms**: React Hook Form and Zod
- **Deployment**: Cloudflare Workers via OpenNext

## Getting started

### Prerequisites

- Node.js 20.9 or newer
- npm

### Installation

1. Clone the repository and move into it:

   ```bash
   git clone https://github.com/criptichood/portfolio.git
   cd portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `example.env` to `.env.local` and fill in the values:

   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   SUPABASE_URL=your_supabase_url_here
   SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key_here
   ```

   `GEMINI_API_KEY` comes from [Google AI Studio](https://aistudio.google.com/app/apikey). The two Supabase values come from your Supabase project settings. Without them, the contact form and chatbot show their unavailable states.

4. Start the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

### Checks and builds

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

## Project structure

- `src/app/page.tsx`: home hub.
- `src/app/portfolio/page.tsx`: portfolio page.
- `src/app/work/[slug]/page.tsx`: case-study page.
- `src/components/sections/`: page sections, including the hub components (`hub-*.tsx`).
- `src/lib/dictionaries/en.json`: most of the site copy.
- `src/lib/apps.ts`: home hub destinations and their status.
- `src/lib/data.ts`: navigation and social links.
- `src/lib/site.ts`: site URL, SEO keywords, and Open Graph constants.
- `src/ai/flows/`: chatbot and contact server flows.
- `supabase/migrations/`: database migrations for contact submissions.
- `docs/`: project notes. Some files there are historical; see `docs/portfolio-copy-brief.md`.

## Editing content and copy

All user-facing copy must follow `WRITING_GUIDE.md`. It covers identity, tone, banned words, factual limits, and the file map. Read it before changing text, metadata, or the chatbot prompt.

- Portfolio copy, FAQ, project cards, case study, and footer: `src/lib/dictionaries/en.json`.
- Home hub cards: `src/lib/apps.ts`.
- Home hub hero, open-source, and background copy: `src/components/sections/hub-hero.tsx`, `src/components/sections/hub-open-source.tsx`, and `src/components/sections/hub-proof.tsx`.
- Metadata, JSON-LD, and social links: `src/app/layout.tsx`, `src/lib/site.ts`, `src/lib/data.ts`.
- Chatbot prompt: `src/ai/flows/chatbot-flow.ts`.
- Styling and theme tokens: `src/app/globals.css`.

## Branching workflow

Development happens on the `dev` branch. `main` is treated as the stable release branch. See `docs/portfolio-copy-brief.md` for the current handoff and pending work.

## License

The source code in this repository is licensed under the [MIT License](LICENSE). Personal copy, images, and project descriptions remain the property of Emmanuel Galadima.

## Security notes

- Never commit `.env.local` or any file with live keys. Only `example.env` belongs in git. See `.cursor/rules/env-local.mdc`.
- An older `.env` file was committed in September 2025 and removed in November 2026. The Gemini key from that commit must be revoked and rotated in Google AI Studio because it remains in git history. See `docs/portfolio-copy-brief.md`.
