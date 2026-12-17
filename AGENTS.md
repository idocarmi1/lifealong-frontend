# LifeAlong frontend guidelines

Ido Carmi is the sole developer and product owner. Communicate with Ido in
Hebrew. Write code, comments and repository documentation in English.

## Scope

- Follow [DESIGN.md](DESIGN.md) for visual and accessibility decisions.
- Keep this course edition limited to four Hebrew, right-to-left screens.
- Ask Ido before changing product behavior, the design system or architecture.
- Use React, Vite, JSX and ES modules. Keep shared components in
  `src/components/`, page components in `src/pages/` and fictional examples in
  `src/data/`. Define shared design values in `src/styles/globals.css`.

## Privacy and safety

- Use fictional examples only. Never commit personal data, submission forms,
  environment files, credentials or private project materials.
- Do not connect to a backend or persist user reports. The text size preference
  is the only setting stored by the application.
- Keep reported intake distinct from medical instructions. Never infer a dose,
  diagnose a condition or provide medical advice.

## Development and review

- Use a separate `work` branch for future changes. Keep `main` for reviewed work.
- Work on one component or page at a time. Check the result in the browser,
  including at 375px, with keyboard input and at 200% text size.
- Run `npm run lint` and `npm run build`. Inspect tracked and untracked files
  and present the changes, results and limitations before committing.
- Obtain explicit approval for commits, pushes, releases or changes to visibility.
