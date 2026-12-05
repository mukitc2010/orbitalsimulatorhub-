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

If `DATABASE_URL` is not set, the app still runs; satellite and ground-station persistence stays in memory when the database is unavailable.

Daily streaks and lab completion stay in the browser. To turn on the optional handle leaderboard or magic-link accounts, set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_DAILY_LEADERBOARD=true` or `VITE_ACCOUNTS_ENABLED=true`. Use the anon key only. Apply `supabase/migrations/004_learner_progress.sql` and `005_profile_privacy.sql` in the Supabase SQL editor. Without those variables the pages still work and the leaderboard stays hidden.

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
- `supabase/migrations/` — community schema `001`–`003`, `seed.sql`, `004_learner_progress.sql`, `005_profile_privacy.sql`, and `full-setup.sql`. `006_drop_main_site_tables.sql` is sandbox-only. Do not run it against production until the owner approves it.
- `drizzle/` — optional MySQL schema
- `docs/` — research notes
- `scripts/` — blog, sitemap, RSS, and news tools

The separate `mobile/`, `community/`, and `ai-astronaut-simulator/` apps are not in this branch. The robot lab that ships is the page inside `client/`.

## Blog

Canonical posts live in `client/src/data/canonicalPosts.json`. Dated duplicates 301 to the kept slug. `scripts/auto-post-blog.js` skips a topic that already exists.
