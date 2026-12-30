# Writing Guide

This is the source of truth for all user-facing copy on criptichood.com. It applies to the site content, metadata, project cards, case studies, chatbot prompt, README, and any new page or component.

## 1. Identity and facts

- **Role label:** `Software Engineer · Applied AI`. In schema or plain text where the middle dot is awkward, use `Software Engineer, Applied AI`.
- **Name:** Emmanuel Galadima. **Brand and handles:** criptichood, Criptic Hood.
- **Current roles:**
  - GrowencyAI: Co-founder & Core Developer. Company founded November 2025. Work includes AI reception and lead follow-up systems, custom CRMs, websites, and automations for service businesses.
  - iBuild3: Lead Developer, App. Led initial app development for a construction management platform serving contractors, clients, and project teams.
  - OpenRating (Open Builders): Researcher, March 2023 to July 2025. TON ecosystem research and project ratings.
- **Education:** B.Sc. Computer Science, Kebbi State University of Science and Technology, Aliero (KSUSTA), 2016 to 2023. The school was renamed Abdullahi Fodio University of Science and Technology (AFUSTA) in 2024. Use KSUSTA by default because that was the name at graduation.
- **Contact:**
  - Email: hello@criptichood.com
  - Telegram: t.me/criptichood
  - Website: criptichood.com
  - GitHub: github.com/criptichood
  - LinkedIn: linkedin.com/in/emmanuel-g-3b7483bb
  - X: twitter.com/CripticHood

## 2. Voice and tone

- Plain, natural, and concise. Write like an engineer explaining their work to another person, not like an agency pitch.
- First person on personal pages: "I build...", "I led...". Use short sentences and active verbs.
- Specific beats clever. Name the thing, who it is for, and what it does.
- State status honestly: live, in progress, planned, or not deployed yet.
- Understate slightly rather than overclaim. Confidence comes from specifics, not adjectives.
- Short paragraphs. Cut any sentence that only adds emphasis.
- **No em dashes (U+2014) anywhere in user-facing copy or docs.** Use periods, commas, colons, or parentheses. Do not use en dashes (U+2013) in prose either. En dash is allowed only in date ranges such as `Mar 2023 – Jul 2025`, matching the resume.
- Avoid conversational resume-style greetings ("Hey, I'm...") and avoid "Let's build something amazing" calls to action.
- Use sentence case for buttons and form labels ("Send message", "View case study"). Section titles and page headings keep Title Case as already styled in `en.json` ("Selected Work", "Open Source").
- Use straight apostrophes inside JSON strings and escape them as needed. Do not use typographic curly quotes in source copy.

## 3. Words and phrases to avoid

Do not use these unless there is a literal, technical reason:

- leverage, seamless, robust, cutting-edge, next-generation, world-class, best-in-class, state-of-the-art, game-changing, revolutionary, transformative, disruptive
- supercharge, empower, unlock, elevate, revolutionise, 10x
- passionate, visionary, ninja, rockstar, guru, wizard
- "AI-powered" as a default label. Prefer the concrete mechanism ("AI-assisted takeoff", "Gemini for multimodal understanding"). Use "AI" only where it is accurate.
- production-ready, flagship, enterprise-grade, scalable solutions, end-to-end solutions, synergy, "at scale"
- "turn complex problems into simple solutions", "interfaces people actually love", "solid backends", "built to actually ship"
- Job titles: "AI Full-Stack Software Engineer", "AI Full-Stack Engineer", "Full Stack AI Engineer", "AI Web Developer", "Cybersecurity Engineer". Use `Software Engineer · Applied AI`, or the specific role title from the facts list.

## 4. Factual boundaries

- **Solidity:** do not list it as a current language or skill. Older Solidity work stays only on GitHub. The resume omits it because it has not been used recently.
- **iBuild3 and finance:** never claim project finance or financing features. Only claim blueprint and PDF takeoff, project management, daily logs, monorepo and shared packages, and role-based portals. Financing was not implemented; at most there was a small schedule-lag tracker, which does not belong in public copy.
- **AI takeoff:** do not say it replaces estimators or guarantees accuracy. Human review is part of the workflow; the interface exists so estimators can check and correct quantities.
- **Ingall Firewall:** in progress. Do not describe it as a finished, shipped firewall. Per-app blocking on macOS depends on a paid Apple Network Extension entitlement and is paused; Linux and Windows backends are implemented but not yet verified on real machines.
- **USBMode and LazyScreenRecorder:** use descriptions grounded in their READMEs. LazyScreenRecorder has no AI features; do not imply that it does.
- **Metrics:** stats use verifiable counts: 2 live products (GrowencyAI, iBuild3), 3 roles and research entries (GrowencyAI, iBuild3, OpenRating), and 4 public open-source repositories (USBMode, LazyScreenRecorder, DisplayControl, Ingall Firewall). Do not add new numbers, percentages, user counts, or speed claims without asking the owner for evidence. If a claim cannot be supported, remove the number and state what was built.
- **Tools page:** deferred. Do not build a tools page. Open-source repositories appear in the Open Source section on the home hub and in the Open Source section on `/portfolio`.
- **Languages:** only `en.json` exists. The language switcher uses Google Translate. Do not claim six hand-maintained translations or six dictionary files.
- **Work page:** the `outcome` field exists in `en.json` but the Work cards do not render it today. Keep it truthful anyway in case it is surfaced later.

## 5. File map: where copy lives

| Area | File(s) |
| --- | --- |
| Metadata, JSON-LD, social links in schema | `src/app/layout.tsx` |
| SEO keywords, site URL, OG constants | `src/lib/site.ts` |
| Manifest description | `src/app/manifest.ts` |
| Nav and social URLs | `src/lib/data.ts` |
| Portfolio copy: hero, about, roles, capabilities, work, case study, tech stack, GitHub section, FAQ, contact, footer, chatbot UI strings | `src/lib/dictionaries/en.json` |
| Home hub destinations and descriptions | `src/lib/apps.ts` |
| Home hub hero heading and description | `src/components/sections/hub-hero.tsx` |
| Home hub open-source section | `src/components/sections/hub-open-source.tsx` (reuses `dictionary.github`) |
| Open-source project detail copy | `src/lib/open-source.ts` |
| Home hub background metrics and text | `src/components/sections/hub-proof.tsx` |
| Chatbot system prompt and scope rules | `src/ai/flows/chatbot-flow.ts` |
| Portfolio page metadata | `src/app/portfolio/page.tsx` |
| Case study page metadata and labels | `src/app/work/[slug]/page.tsx` |
| README and docs | `README.md`, `docs/` |

## 6. Section-by-section rules

### Hero
- Eyebrow is the identity label: `Software Engineer · Applied AI`.
- Headline should say what he builds and for whom, in plain words. No "next generation" or "intelligent software".
- Description names the kinds of work. Company roles belong in About, so do not repeat GrowencyAI or iBuild3 in the hero. Keep it to two sentences.

### About
- Short biography in first person. Cover GrowencyAI, iBuild3, OpenRating, and the work range (full-stack web, applied AI, desktop software).
- Describe security as part of the architecture. Do not call him a cybersecurity engineer.
- Do not claim "remote-friendly" as a preference the owner has not stated beyond the existing chip; keep the existing chip text unless asked.

### Capabilities
- Four cards: Software Engineering, Applied AI, Application Security, Web3 & Research.
- Each bullet names a concrete activity or tool family. No "distributed systems" or "cryptographic implementations" claims unless the owner confirms them.

### Selected Work
- Cards show title, role, description, capability tags, and stack.
- Selected Work covers GrowencyAI and iBuild3. Open-source repositories stay in the Open Source section, not here.
- Descriptions explain what the product does in plain language. Avoid "flagship" and "production-grade".
- iBuild3 must not mention finance.
- Keep live links only when a real page exists. iBuild3 links to `/work/ibuild3`.

### Case study
- Structure: Problem, Approach, Architecture & Engineering, Stack, Outcome, What I'd Do Next.
- Write in first person about work the owner actually did. Do not invent benchmarks or adoption numbers.
- "What I'd Do Next" should be concrete and modest.

### Open Source
- List real repositories with accurate descriptions and URLs.
- Current four: USBMode, LazyScreenRecorder, DisplayControl, Ingall Firewall.
- Mark Ingall as in progress inside its description.
- Do not list the portfolio repository itself in the Open Source section.
- The home hub and `/portfolio` both show the four tools. The home hub also links to the GitHub profile.
- Each tool links to its project page under `/projects/[slug]` and to its GitHub repository.

### Tech Stack
- Group by purpose, not by hype. Six groups: Frontend, Backend & Data, AI & Automation, Desktop & Systems, Security & Infrastructure, Web3 & Blockchain.
- Only list tools he has used.

### FAQ
- Questions should be the ones a visitor would actually ask, not defensive statements.
- Answers are two or three sentences. No "not just a wrapper" language.
- Reference real projects and honest limits.

### Contact
- Plain invitation. No "Let's build something amazing".
- Keep email and Telegram; do not add a phone number.

### Footer
- One-line tagline matching the identity. No slogan stacking.

### Home hub
- Headline: "Build AI tools that do the work." is current. Keep it or make it plainer, never bigger.
- Description mentions live apps and what is on the way.
- Explore cards: Idea Board and SiteStories are live; Tools and Learn are planned. Keep their status accurate.
- Open Source section uses the `github` dictionary entries for USBMode, LazyScreenRecorder, DisplayControl, and Ingall Firewall, plus a link to the GitHub profile. Do not include the portfolio repository in the list.
- Tools page is deferred. Do not build a separate tools page.

### Metadata and SEO
- Title: `criptichood | Software engineer building practical AI tools` or similar.
- Description: one sentence naming the person, current role, and work range.
- JSON-LD `jobTitle`: `Software Engineer, Applied AI`.
- Do not keyword stuff.

### Chatbot prompt
- Keep the identity, scope, and tone rules aligned with this guide.
- The prompt already forbids em and en dashes in responses. Keep that rule.
- Update the prompt whenever facts change (roles, projects, limits).

## 7. Agent workflow

- Read this guide and `docs/portfolio-copy-brief.md` before editing.
- Work on the `dev` branch. Do not commit or push unless the user asks.
- Never read, print, or edit `.env.local` unless the user explicitly asks in the current request. See `.cursor/rules/env-local.mdc`.
- Do not add dependencies or restructure sections for a copy pass.
- After edits, run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` when dependencies are installed.
- If the dev server is running, check the affected pages at desktop and mobile widths and take screenshots before reporting done.
- The Next.js block at the top of `AGENTS.md` is generated by Next.js and contains em dashes. Leave it alone. This guide overrides it for product copy.
- When adding a project or capability, update the dictionary entry, the relevant component if needed, the GitHub section if it has a public repo, and the chatbot prompt.
- Keep `src/types/hub.ts` and the schemas in sync if the shape of `apps.ts` changes.
