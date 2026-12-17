# Portfolio release plan

## Visitor experience

- Show name, role, availability, selected work and résumé access in the first screen on desktop and phone.
- Serve project summaries, evidence, contact links and case studies as HTML. Keep interactions optional. Use the sample order to explain message handling and inventory, then link directly to the public product preview.
- Use recorded results for the Kubernetes investigation and gateway benchmark. Keep the unsuccessful diagnosis visible.

## Release checks

1. Run the verification sequence in the README. Check the narrowest phone layout, keyboard navigation, reduced motion, disabled JavaScript and résumé print output.
2. Verify share cards, sitemap and robots point at the production domain in `src/data/site.ts`. Check each external project link.
3. Review the branch build on the linked Vercel project and check the changes before promotion. Keep both existing remotes synchronized on main. The second remote, `hassnain-portfolioz`, is connected to Vercel.
4. For an explicit production deployment use `npx vercel@latest deploy --prod --yes` with valid project credentials. Check the production response and content after deployment. Keep the previous revision for rollback.

## Measurements

The production home page has a 200 KiB gzip limit for modern external scripts in its HTML. The checker reads the compiled scripts off disk. It excludes legacy polyfills and does not claim to measure total network transfer. Measure performance with a fresh production build. Historical phase-0 JSON files describe a previous design.

## Future evidence

A per-command replay needs real timestamps, sanitized tool output and evidence references. The available run summaries support comparisons between attempts. Never synthesize a tool timeline from aggregate counts.
