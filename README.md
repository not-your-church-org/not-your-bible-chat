# Not Your Bible Chat

Free, local-library Bible reflection web, PWA, and Capacitor mobile app by **Constantin Daniel Ziegler**.

- **Live Website:** https://not-your-church-org.github.io/not-your-bible-chat/
- **Companion Site:** https://not-your-church-org.github.io/not-your-church-en/
- **Contact:** `11constantindan@gmail.com`

## How it works

- **No AI backend:** Responses come from the curated local library inside the app.
- **No paid tiers or subscriptions:** Everything is free, with no Stripe checkout, no quotas, and no cloud sync.
- **Local-only data:** Journal entries, reading progress, and preferences stay in your browser / device `localStorage`.
- **No public admin panel:** Content is edited directly through GitHub repository commits.

## Scripts

- `npm test` — runs the local-only launch & legal consistency checks.
- `npm run test:e2e` — runs the Playwright browser E2E checks.
- `npm run sync:surfaces` — syncs shared legal docs, brand tokens, and content across `www/`, `public/`, and `mobile/`.
- `npm run check:launch:strict` — verifies zero legacy AI/payment references and zero placeholders.
- `npm run check:store` — verifies Capacitor mobile packaging readiness.
