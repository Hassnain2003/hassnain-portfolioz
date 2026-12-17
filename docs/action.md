# Change log

## December 17, 2026

- Replaced the WebGL hero and project galaxy with server-rendered work, an SVG order walkthrough and a mobile navigation menu. Kept quick navigation, the chat assistant, the calendar link and a printable résumé.
- Added the public AgentDine preview, three case studies, a gateway benchmark and 30 recorded Kubernetes evaluation views. Removed the links to a missing sample trace and a relative Markdown path.
- Corrected the production metadata, share cards, sitemap and robots. Added a public one-page PDF without a telephone number.
- Replaced source-only link matching with checks on static HTML. Simplified Playwright server ownership and moved bundle checks off the development server. Replaced stale telemetry with CI Lighthouse artifacts.
- Earlier design history is preserved in Git through revision `5a50194`. Phase-0 reports predate this release.

## Production chat check

The initial live request returned a provider error. The server now falls back to labeled reference answers from the project facts and case studies if Gemini is unavailable. Regression tests exercise both provider success and failure. Questions beyond the reference material receive contact guidance.
