# Hassnain Abbas · Engineering portfolio

[Portfolio](https://hassnain-portfolioz.vercel.app/) · [Résumé](https://hassnain-portfolioz.vercel.app/resume) · [Kubernetes evaluation](https://hassnain-portfolioz.vercel.app/projects/kube-triage/replay)

A Next.js 15 App Router portfolio for my work on restaurant operations, Kubernetes diagnostics and inference infrastructure. Built with React, TypeScript and Tailwind CSS. Inter and JetBrains Mono are served locally under their included licenses.

## Local development

Use Node 22 and npm. Install dependencies with `npm ci` and run `npm run dev`. The portfolio and the recorded runs work without credentials. Only the optional server-side chat endpoint needs `GEMINI_API_KEY`. Keep it out of version control. If Gemini is unavailable, the assistant matches common questions to portfolio facts and labels the answer accordingly.

## Content

- Edit `src/data/facts.ts` and run `npm run facts:sync` to regenerate `src/data/facts.md`. The homepage, printable résumé and assistant use the typed facts.
- Edit `src/data/case-studies.ts` for the long-form project notes. Data and screenshots are described in [the evidence notes](docs/results.md).
- The order walkthrough is illustrative. The Kubernetes explorer reads recorded evaluations from `src/data/evaluations.json`. A URL ending in `/crashloop_bad_config/1` points to the second run, using a zero-based index.
- After changing résumé content, print `/resume` from Chrome at A4 size with headers and footers off. Replace `public/Hassnain-Abbas-Resume.pdf` and verify pagination, links and personal details.

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run check:links
npm run test:e2e
```

The build checks facts synchronization, unresolved markers, evaluation data and the compressed script budget using the built files. The link check walks static HTML and resolves internal routes, assets and anchors. Check external links separately.

Playwright starts a production server on port 3200 and uses installed Chrome locally or Chromium in CI. Set `PLAYWRIGHT_BASE_URL` to test a running server. CI uploads Lighthouse reports and failed browser traces. For deployment notes see [the release plan](docs/plan.md).
