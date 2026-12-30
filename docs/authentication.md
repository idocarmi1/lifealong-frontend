# LifeAlong | Backend walkthrough, Part 4

## Local setup on Windows

Use a separate directory. Run these commands in CMD with Node 24 and npm 11 installed.

    npm ci
    if not exist .env.local copy .env.example .env.local
    notepad .env.local

Use the Connect panel in the dedicated development project. Put its HTTPS Project URL in VITE_SUPABASE_URL and the sb_publishable_ key in VITE_SUPABASE_ANON_KEY. This is the variable name used by the course. Keep database passwords, secret keys, service-role credentials and mail credentials out of the browser and source control.

    npm run dev -- --port 3000 --strictPort

Open http://localhost:3000/login. This port matches the project's current Site URL. Use a confirmed test account. The configured database already has the profile trigger and policies. Do not rerun the database setup. Update the allowed confirmation redirects for the exact frontend origin before deploying anywhere else.

## Behavior

- The public home page at / links to /login and /signup. /signup collects a display name, email and password. A successful registration with a session opens /dashboard. With confirmation enabled the page prompts the user to check email. The built-in mailer restricts delivery to authorized team addresses. External signup requires a configured mail provider.
- Session events drive navigation and the browser keeps its session across reloads. The client confirms identity using Auth and fetches only display_name for that user. RLS remains the database authorization boundary.
- The four existing pages load after authentication. Sign out ends the current browser session and returns to /login. Text and motion preferences remain. Part 6 writes fictional reports to the practice database.
- Keep email confirmation enabled. No login notifications, mail credentials or access to any business inbox are part of this implementation.

## Recheck on the development project

1. In a signed-out browser visit /dashboard, /pain, /intake and /medications#history. Each should redirect to /login.
2. Verify required fields, keyboard navigation, a rejected password and the visibility control. Use an authorized test address for a confirmation link only when email delivery is intended.
3. Sign in with a confirmed demo account. Verify the greeting, refresh the dashboard, and try all four routes.
4. Sign out, try Back, and revisit a protected URL. Check the sidebar logout at desktop width and the header logout on mobile.
5. Run npm run lint and npm run build. Check both entry screens at 375px and 1440px with text at 100% and 200%.

The earlier Part 4 walkthrough used a disposable fourth account with an automatically created profile. No reports were recorded. The three pre-existing demo accounts and their fixtures were retained. The temporary registration exercise ended with email confirmation enabled. Confirmation mail delivery and clicking a real email link have not been tested.
