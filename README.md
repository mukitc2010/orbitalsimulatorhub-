# Orbital Simulator Hub

Free educational orbit simulator. It is a Vite + React single-page app: lessons, a 3D orbit sandbox, a blog, and research notes. The site renders in the browser. There is no prerender or server-rendered HTML step.

## Quick start

Node.js 22 or newer.

```bash
npm install
npm run dev
```

Vite serves the site at http://localhost:3000 and the API listens on port 3001.

Optional `.env` values are listed in `.env.example`. The app runs without a database.

## Scripts

```bash
npm run test:run
npm run build
npm run build:client
npm run agents:check
```

`build` typechecks the server and builds the client. `build:client` regenerates the RSS feed and builds the static client for Netlify.

## Layout

- `client/` — React 19, Tailwind, and Three.js
- `server/` — Express API
- `shared/` — shared constants
- `supabase/migrations/` — community schema `001`–`003`, plus unnumbered `seed.sql` and `full-setup.sql`. `006_drop_main_site_tables.sql` is sandbox-only. Do not run it against production until the owner approves it. Numbers `004` and `005` are left for other work.
- `drizzle/` — optional MySQL schema
- `docs/` — research notes
- `scripts/` — blog, sitemap, RSS, and news tools

The separate `mobile/`, `community/`, and `ai-astronaut-simulator/` apps are not in this branch. The robot lab that ships is the page inside `client/`.

## Blog

Canonical posts live in `client/src/data/canonicalPosts.json`. Dated duplicates 301 to the kept slug. `scripts/auto-post-blog.js` skips a topic that already exists.
