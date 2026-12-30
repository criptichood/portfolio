# Improvements and Discovery Plan

Date: 2026-12-30

This is the working backlog for portfolio improvements, SEO, performance, content, and the future database path. It also keeps the verified descriptions for every project in one place.

## 1. Repository and licensing

- [x] Add MIT `LICENSE` and set `"license": "MIT"` in `package.json`.
- [x] Note in the README that source code is MIT while personal copy, images, and project descriptions remain the owner's.
- [ ] Rotate the old Gemini API key that appeared in the public repository history. Do this before anything else. Making the repository private does not revoke an exposed key.
- [ ] Enable GitHub secret scanning and push protection.
- [ ] Add a GitHub repository description and topics: `portfolio`, `nextjs`, `typescript`, `applied-ai`, `supabase`, `cloudflare`.
- [ ] Optional: clean the old `.env` blob from history with `git filter-repo` or BFG after the key is rotated.
- [ ] Keep the repository public as proof of work. Put any proprietary product or client code in a separate private repository.

## 2. Database and content management

Project data currently lives in:

- `src/lib/dictionaries/en.json` for portfolio copy, selected work, case studies, and open-source repos.
- `src/lib/apps.ts` for the home hub Explore cards.
- `src/components/sections/hub-hero.tsx` and `hub-proof.tsx` for home copy and metrics.

Available keys right now:

- Supabase publishable key (safe for browser and client use only with Row-Level Security).
- Gemini API key for the chatbot.

There is no service-role key in the project, and one should not be added to the browser or committed.

Recommended path:

1. Keep content static in JSON and TypeScript for now. It is fast, versioned, and needs no admin backend.
2. When a dashboard is needed later, create a Supabase `projects` table with RLS:
   - Public read for published rows.
   - Writes only from an authenticated admin user.
   - Supabase Auth session plus RLS policy, using the publishable key. This avoids needing a service-role key in the client.
3. If a server-side admin route is needed, store its secret in Cloudflare environment variables, never in the repo.
4. Keep the current static files as fallback and seed data for the first database migration.

## 3. Project copy bank

Descriptions below are grounded in the project READMEs and current site content.

### Idea Board

- **URL:** https://ideas.criptichood.com
- **Repo:** https://github.com/criptichood/Idea-board
- **Short description:** A spatial corkboard for turning ideas into ordered steps, with MCP access for AI coding agents.
- **Longer description:** Capture text, images, links, and voice notes on an infinite board, wire them into ordered steps, and let an AI agent read or update the board through MCP.
- **Notes:** Live. Supabase persistence, real-time sync, board status progression, capture dock, and MCP server. Source: `Documents/Projects/Idea-board/README.md`.

### SiteStories

- **URL:** https://sitestories.criptichood.com
- **Agent skill:** https://github.com/criptichood/sitestories-skill
- **Short description:** Visual progress walks for construction sites.
- **Longer description:** Turn construction site photos, daily logs, and Friday packs into room-by-room walks. Clients pin notes on the exact spot, approve items, and see what's next.
- **Notes:** Live. Based on the current site copy and the `criptichood` profile README.

### USBMode

- **URL:** https://github.com/criptichood/usbmode
- **Short description:** Share an Android phone's internet and VPN over USB, and transfer files between Android and macOS, Linux, or Windows.
- **Longer description:** A cross-platform desktop app that shares Android mobile data and the phone's active VPN over USB, with file transfer built in. No phone app required.
- **Notes:** MIT licensed. Source: `Documents/usbmode/README.md`.

### LazyScreenRecorder

- **URL:** https://github.com/criptichood/lazyscreenrecorder
- **Short description:** Native screenshot annotation studio and screen recorder with dual 16:9 and 9:16 export.
- **Longer description:** A local-first desktop capture tool for snips, annotations, and screen recordings, built with Rust and Tauri. Records once and exports both desktop and mobile aspect ratios.
- **Notes:** macOS is the feature-complete target; Windows and Linux builds require FFmpeg for recording and export. No AI features are implemented. Source: `Documents/Projects/screentool/README.md`.

### DisplayControl

- **URL:** https://github.com/criptichood/displaycontrol
- **Short description:** A macOS app and CLI that turns off the built-in display while keeping the lid open.
- **Longer description:** Switch displays off at the OS level from the desktop app, menu bar, or `displayctl` CLI, with profiles and automatic recovery if the external monitor disconnects.
- **Notes:** macOS 13+. Verified on Intel hardware; Apple Silicon is supported by the architecture and community testing is welcome. Linux and Windows currently use a synthetic backend. Source: `Documents/Projects/displaytool/README.md`.

### Ingall Firewall

- **URL:** https://github.com/criptichood/ingall
- **Short description:** A cross-platform firewall with a Rust policy daemon and desktop UI. In progress.
- **Longer description:** A macOS application firewall with packet-level rules, flow observation, per-app usage accounting, and MCP access for local agents. Linux and Windows backends are implemented in source but not yet verified on real machines.
- **Notes:** Per-app blocking on macOS requires a paid Apple Network Extension entitlement; PF backend isolation is best-effort. Source: `Documents/Projects/ingall/README.md`.

### Portfolio

- **URL:** https://github.com/criptichood/portfolio
- **Short description:** This site: Next.js, TypeScript, Tailwind CSS, and a Gemini-powered assistant.

## 4. SEO and discovery

- [ ] Add a permanent redirect from `/work/ai-construction-takeoff` to `/work/ibuild3`.
- [ ] Use `notFound()` in the dynamic work route so unknown slugs return a real 404.
- [ ] Add project detail pages for USBMode, LazyScreenRecorder, DisplayControl, and Ingall Firewall.
- [ ] Add notes or guides under Learn: RLS in Postgres and Supabase, MCP tools, Tauri desktop apps, AI security.
- [ ] Improve page titles. Example: `Emmanuel Galadima | Software Engineer, Applied AI` and iBuild3 case study title with role context.
- [ ] Add `ProfilePage` schema on `/portfolio`, `BreadcrumbList` on case studies, and `SoftwareSourceCode` for open-source repos.
- [ ] Verify Search Console and Bing Webmaster Tools, submit the sitemap, and add privacy-friendly analytics.
- [ ] Add `rel="me"` to social links in the footer.
- [ ] Create unique Open Graph cards for each project and case study.

## 5. Performance and optimization

- [ ] Add Cloudinary transformations (`w_1200,q_auto,f_auto`) to large preview and profile images.
- [ ] Review `images.unoptimized: true` in `next.config.js` and the effect on LCP.
- [ ] Audit Framer Motion usage and respect `prefers-reduced-motion`.
- [ ] Check Core Web Vitals on mobile for the home hub, portfolio, and case study.

## 6. Design and UX

- [ ] Add real preview screenshots or short demo clips to open-source and selected work cards.
- [ ] Tighten mobile spacing and check both themes at small widths.
- [ ] Build a shared project-detail template so every case study and open-source tool has the same layout.
- [ ] Check focus states, contrast, and keyboard navigation across the site.
- [ ] Optional: prototype one section in vanilla HTML/CSS/JS before production changes (for example, the home project shelf or project-detail page).
