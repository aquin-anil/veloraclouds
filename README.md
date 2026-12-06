# VeloraClouds

Next.js 16 (App Router) + Tailwind v4. Static pages, no backend: orders and payments happen on Discord.

- `npm install && npm run dev` / `npm run build && npm start`
- `lib/site.ts` links, nav, regions. `lib/data/*` plans, FAQ, legal, team.
- `components/` header, footer, order dialog, plan tables, forms.
- `app/globals.css` design tokens (paper/ink, cobalt accent). Dark sections use `data-theme="dark"`.
- Fonts are self-hosted via `@fontsource`. Old `*.html` URLs redirect (see `next.config.mjs`).
