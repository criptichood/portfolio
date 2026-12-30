# Portfolio Copy Brief

Date: 2026-12-30
Repo: https://github.com/criptichood/portfolio (cloned into `Documents/Projects/portfolio`)
Branch status: `main` and `dev` were both at `a25c462` when this pass started.

This file is the handoff for the next session. Read `WRITING_GUIDE.md` first. This brief lists what changed in the copy pass, what is still unverified, and what to check visually.

## What changed in this pass

### Identity and metadata
- Role label everywhere is now `Software Engineer · Applied AI` instead of `AI Full-Stack Software Engineer`, `AI Full-Stack Engineer`, or `AI full-stack engineer`.
- Metadata title and description rewritten in `src/lib/dictionaries/en.json`.
- JSON-LD `jobTitle`, description, and `knowsAbout` updated in `src/app/layout.tsx`.
- SEO keywords updated in `src/lib/site.ts`.
- Manifest description updated in `src/app/manifest.ts`.
- LinkedIn URL in `src/lib/data.ts` and `src/app/layout.tsx` changed to the profile the owner supplied: `https://www.linkedin.com/in/emmanuel-g-3b7483bb/`.

### Portfolio page copy
- Hero: new eyebrow, headline, description, CTAs, and stat labels.
- About: shorter first-person bio covering GrowencyAI, iBuild3, OpenRating, and work range. No em dashes. No "intelligent systems" or "production-ready" phrasing.
- Roles: iBuild3 role now `Lead Developer, App`.
- Capabilities: replaced "Product Engineering" card with "Applied AI". Four cards remain: Software Engineering, Applied AI, Application Security, Web3 & Research. The `LayoutGrid` icon is reused for Applied AI; check it visually.
- Selected Work: all six project entries rewritten in plain language. Removed "flagship", "elevated", "production system" wording. No finance or financing claims for iBuild3. The AI takeoff entry now describes a review workflow instead of claiming accuracy.
- Case study: rewritten Problem, Approach, Architecture, Outcome, and Next sections. No em dashes or hype.
- Open Source: replaced the old four profile-linked placeholder entries with real repositories: USBMode, LazyScreenRecorder, Ingall Firewall, and Portfolio. Ingall is marked in progress.
- Tech Stack: description simplified and a sixth group added: Desktop & Systems (Rust, Go, Tauri v2, ScreenCaptureKit, FFmpeg). SQLite and MCP added to existing groups.
- FAQ: four rewritten questions and answers. Replaced the defensive "Are you a cybersecurity engineer?" question with "How do you approach security?".
- Contact: title changed to "Get in Touch", description and form labels/placeholders simplified, toast copy updated.
- Footer tagline rewritten.

### Home hub
- `src/components/sections/hub-hero.tsx`: description updated; headline kept as "Build AI tools that do the work."
- `src/components/sections/hub-proof.tsx`: section label changed to "Background", heading changed to "More about my engineering work", description simplified, metric labels adjusted.
- `src/lib/apps.ts`: Idea Board description tightened; Tools and Learn descriptions no longer use em dashes and now state status honestly.
- Tools page remains deferred. No tools were added to the hub.

### Chatbot and docs
- `src/ai/flows/chatbot-flow.ts`: identity updated, scope expanded to include applied AI and desktop software, and explicit limits added: no finance claims for iBuild3, no Solidity listed as current, ingall-in-progress status left to the data.
- `README.md`: rewritten for accuracy. Removed claims about six hand-maintained dictionaries, corrected the i18n description to Google Translate, updated identity, added security notes.
- `docs/portfolio-upgrade-plan.md`: banner added marking it as historical and warning that its old identity is outdated.
- `docs/blueprint.md`: banner added marking it as the early blueprint.
- `AGENTS.md`: appended a short pointer to `WRITING_GUIDE.md`.

## Verification done

- `src/lib/dictionaries/en.json` parsed as valid JSON.
- No em dashes remain in edited source files (`en.json`, `apps.ts`, `hub-hero.tsx`, `hub-proof.tsx`, `layout.tsx`, `site.ts`, `manifest.ts`, `data.ts`, `chatbot-flow.ts`, `README.md`, `WRITING_GUIDE.md`, this brief).
- No finance or financing claims remain in the site copy.
- No Solidity mentions remain in the site copy.

## Verification still needed (could not run here)

The sandbox had no outbound network from the shell, so `npm install` could not run and the dev server was not started. When you open the next session:

```bash
cd /Users/criptichood/Documents/Projects/portfolio
npm install
npm run typecheck
npm run lint
npm test
npm run build
npm run dev
```

Then check these pages visually at desktop and mobile widths, in light and dark themes:

- `/` (home hub): hero description length, roadmap cards, background section.
- `/portfolio`: hero two-line headline, About paragraph length, four capability cards (check the Applied AI icon), six Selected Work cards, Open Source cards with longer repository names like LazyScreenRecorder, six tech stack groups (two rows of three on desktop), FAQ, contact section.
- `/work/ai-construction-takeoff`: case study copy and spacing.
- Open the chatbot and confirm it still answers from the updated dictionary and follows the no-dash rule.

Fluid layout risks to watch:
- The hero headline `Software engineer building` / `practical AI tools.` replaced a longer old headline; verify line length and wrapping with `font-display-lg`.
- Hero stat pills: value `Applied AI` with label `Core focus` replaced `LLM` / `Specialist`; check pill width on mobile horizontal scroll.
- About stats: value `Applied AI` is longer than `AI/Web3`; check card sizing.
- Capability cards: titles are now Software Engineering, Applied AI, Application Security, Web3 & Research; verify the `LayoutGrid` icon reads fine for Applied AI.
- GitHub showcase card names: LazyScreenRecorder is long; check wrapping at medium widths.
- Tech Stack grid has six groups instead of five; verify the last row balance with `lg:grid-cols-3`.
- Chatbot home body grew slightly; check the chat home card.

## Open questions for the owner

1. **Metrics.** "5+ years", "40+ projects", and "12+ languages and tools" remain on the hero and about stats. The resume summary deliberately avoids the 5+ years claim because the visible role dates add up to under four years. Confirm whether these numbers are accurate and supportable, or replace them with something verifiable (for example "3 open-source desktop tools", "2 live products").
2. **LinkedIn URL.** Updated to the profile the owner supplied (`emmanuel-g-3b7483bb`). Confirm it is the current public profile.
3. **Tools page.** Deferred. When it is built, decide whether it reads from Supabase CRM or a static file, and whether LazyScreenRecorder, USBMode, and Ingall should also appear on the home hub.
4. **iBuild3 takeoff vs iBuild3 platform.** There are two separate project cards, "iBuild3" and "AI Construction & Takeoff Platform", plus a case study only on the latter. Decide whether they should be merged or kept distinct.
5. **`outcome` field.** Present in `en.json` for each project but not rendered by the Work cards. Either render it later or leave it as a content reserve.
6. **Docs cleanup.** `docs/portfolio-upgrade-plan.md` and `docs/blueprint.md` are historical and still contain old positioning, em dashes, and bullet lists that no longer match the current site. Consider archiving or deleting them once no longer useful.
7. **Old `.env` in git history.** See below. This is urgent.

## Security warning: rotate the old Gemini key

The public repository history includes an old `.env` file:

- Added: commit `dff129c` on 2025-09-15, containing a `GEMINI_API_KEY` value.
- Removed: commit `4cfd41d` on 2026-11-26 ("fix: remove tracked .env file and update gitignore").

Removing the file does not remove it from git history. Because the repository is public, do this now:

1. Go to Google AI Studio, find the key that starts with the value from that old file, and delete or revoke it.
2. Create a new key and put it only in `.env.local` locally and in Cloudflare/Wrangler secrets for production.
3. Optional: purge the old `.env` blob from history with `git filter-repo` or BFG and force-push both `main` and `dev`. Rotating the key is the step that matters most; history cleanup is extra.

No other secret file was found in history (`.env.local`, `.dev.vars`, and `service-account.json` were never committed). `wrangler.jsonc` contains only the public Supabase URL. Keep `.env.local` ignored.

## Public vs private recommendation

Keep the repository public. It is proof of work for job and fellowship applications, and no live secret is in the current tree. Rotate the old Gemini key first. If the owner does not want to rotate and clean history, making it private is the fallback, but that gives up a useful public code sample. Never store service-role keys, real client contracts, or private CRM data in this repo; keep those in server-side secrets or a separate private repo.

## Local git state

The repo was downloaded as a tarball because the shell had no network, then unpacked at `Documents/Projects/portfolio`. A git repo was initialized locally with remote `origin` set to `https://github.com/criptichood/portfolio.git`, branch `dev`, and no commits. Nothing was committed or pushed in this pass.

When the next session has network, attach the remote history without overwriting these edits:

```bash
cd /Users/criptichood/Documents/Projects/portfolio
git fetch origin
git reset --mixed origin/dev
git status
```

`--mixed` updates the index from the remote branch and leaves the working tree alone, so `git status` will show only the changes from this pass. Review them, then commit on a branch as usual.

The offline `npm ci` attempt failed because `youch-core-0.3.3` was not in the local npm cache. No `node_modules` folder was left behind.
