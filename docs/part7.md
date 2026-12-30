# LifeAlong | Backend walkthrough, Part 7

## Step 20. Validate the development environment

The working directory uses Vite's local environment file `.env.local` for the two project-specific values. It serves the course's `.env` purpose and keeps local settings out of the source archive. Do not overwrite an existing configuration. For a fresh copy, follow [account setup](authentication.md).

- [The client](../src/lib/supabase.js) reads `import.meta.env.VITE_SUPABASE_URL` and `import.meta.env.VITE_SUPABASE_ANON_KEY`. This project uses the current publishable key with the course variable name. Neither value is hardcoded in the application.
- Anything beginning with `VITE_` is browser-visible after bundling. Never put a privileged key, password or SMTP credential there. The publishable key is not an authorization boundary. Keep grants, constraints and row policies in force.
- Run `git check-ignore .env .env.local .env.production` and `git ls-files ".env*"`. The first should list all three ignored paths. The second should list at most the empty template. Restart Vite after changing settings.
- Both the production bundle and local settings stay out of the source ZIP. The public home page, accessibility statement and privacy page can be used with no configuration. Login will report that configuration is missing.
- The hosted practice service answered its health check. Email signup requires confirmation. Anonymous zero-row read requests for all six tables returned HTTP 401 with database code 42501. This checks anonymous privileges only. No records or account settings were changed.

## Product additions approved separately from Step 20

Guests see the public introduction and story at `/`. The demo operates in component memory, uses only sample choices and resets when unmounted. Logged-in visitors opening `/` enter the dashboard. Private data is queried separately by [the existing workspace](part6.md). Audio storage was added later in [Part 8](part8.md).

The accessibility control supports five text sizes, reduced motion, Escape and keyboard focus return. The browser remembers the preferences. Account and workspace links to the information pages open separately so drafts stay in place. At signup the user sees the operator, contact, purpose, optional nature of registration, provider and access/correction channel before entering details.

## Verification and remaining review

- Run `npm run lint`, `npm run build`, `node --test tests/*.test.mjs` and the isolated [database tests](../supabase/tests/). These do not seed the hosted project.
- In Chromium, check the five public and four private routes at 320, 375, 390, 768, 1024, 1280, 1366, 1440, 1920 and 2560 CSS pixels. Repeat at 100% and 200% text. The checks cover horizontal overflow on selected elements, not every possible visual overlap.
- Try pain intensity 0, reset, try 10 and a location, then refresh. Inspect network activity and confirm no report is submitted. Test the mobile menu, keyboard dismissal, preference restoration, protected addresses, sign-in, sign-out and returning from the information pages. The automated browser sign-in tests use simulated responses. Hosted verification above is separate.
- Automated accessibility scans are limited to the tested states. Complete manual screen reader, voice control, keyboard and browser testing before claiming conformity. Check applicability, operator details, lawful processing, retention, deletion, data location, access and incident procedures with qualified Israeli advisers before accepting any real health data. Confirm the public contact channel works end to end. No clinical use, legal certification or production deployment is implied.

Reference material for review includes [the Israeli Privacy Protection Authority's notice guidance](https://www.gov.il/he/pages/duty_to_notify), [the accessibility statement guidance](https://www.gov.il/he/pages/declaration_website_accessibility?chapterIndex=2), [Supabase API keys](https://supabase.com/docs/guides/api/api-keys) and [Vite environment variables](https://vite.dev/guide/env-and-mode).
