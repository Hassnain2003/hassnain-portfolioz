# Working instructions for this portfolio repo

## Environment
- Working directory: `/home/xaidi/Desktop/my Portfolio`
- Node v22.22.1, npm
- Local E2E uses installed Chrome. CI uses Playwright Chromium.
- Remote repo: `https://github.com/Hassnain2003/hassnain-portfolio` (origin, public, MIT)
- Second remote: `https://github.com/Hassnain2003/hassnain-portfolioz` (Vercel-linked)
- Vercel production URL: `https://hassnain-portfolioz.vercel.app/` (HTTP 200)
- `GEMINI_API_KEY` set on Vercel production; NOT committed to repo

## Stack
- Next.js 15.5.29, React 18.3.1, TypeScript, Tailwind CSS v4 (`@tailwindcss/postcss`), ESLint 8.57.1
- Self-hosted fonts vendored to `public/fonts/`; `@font-face` in `src/app/globals.css`; `next/font` removed
- Server mode with statically generated work pages and a server-side chat endpoint

## Key files

- `src/app/page.tsx` — homepage, selected work, experience, skills, about and contact
- `src/components/order-flow.tsx` — illustrative order walkthrough
- `src/components/evidence.tsx` — product preview and benchmark graphics
- `src/components/run-view.tsx` — shareable Kubernetes evaluation summaries from `src/data/evaluations.json`
- `src/data/facts.ts` — identity, projects, experience, skills, links and leadership
- `src/data/case-studies.ts` — case-study narratives and sources
- `src/app/globals.css` — typography, responsive layouts, motion and print rules
- `src/app/resume/page.tsx` — printable view. See README for the public PDF export.

## Commands

Run these from the repository root.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run check:links
npm run test:e2e
```

For development use `npm run dev`. Stop development before building in the same checkout. The build checks facts, unresolved markers, recorded evaluations and the 200 KiB gzipped initial script budget on disk.

## Git workflow (always do both)
1. `git add -A`
2. `git commit -m "..."`
3. `git push origin main`
4. `git push hassnain-portfolioz main`

## Vercel deployment
1. Push to `main` on both remotes
2. `npx vercel@latest deploy --prod --yes` (from repo root)
3. Verify: `curl -s -o /dev/null -w "%{http_code}" https://hassnain-portfolioz.vercel.app/` → expect `200`
4. Do NOT use `vercel prod` (unknown command in CLI v65); use `deploy --prod`

## E2E notes

Playwright starts the production server on port 3200 after a successful build. Set PLAYWRIGHT_BASE_URL to use a running server. The suite checks mobile and desktop navigation, JavaScript-disabled content, the résumé PDF, dialog and chat controls, evaluation permalinks, missing runs and share metadata.

## Conventions
- No `agent.os` / `AGENT.OS` / `Agent OS` references anywhere (removed)
- All project data lives in `src/data/facts.ts`; run `npm run facts:sync` to update `facts.md`
- Strict TODO guard rejects unresolved source markers.
- No comments added to code unless asked
- Never commit secrets; `GEMINI_API_KEY` only on Vercel
