# AGENTS.md

This repository holds two independent apps that share one Sanity project:

- `web/`: the public website (Next.js 16 Pages Router, JavaScript). Read `web/AGENTS.md` before changing it.
- `studio/`: the Sanity Studio used by editors (Sanity v6, TypeScript). Read `studio/AGENTS.md` before changing it.
- `docs/roadmap.md`: the multi-step improvement plan. Read its Status table before larger changes, follow its ground rules, and update it in the same commit as the work.

## Working across both apps

- There are no npm workspaces: each app has its own `package.json`, lockfile and `node_modules`. Run npm commands inside the app directory (or `npm --prefix web …`). The root `package.json` only has convenience scripts; `npm run check` checks both apps.
- The schema in `studio/schemas` is the content API of `web/lib/queries.js`. Change both in the same commit. Prefer additive schema changes and migrations that keep the deployed website working (see the roadmap's ground rules).
- There is one dataset (`production`), also used locally. Studio edits, migrations and `sanity documents …` commands affect live content.

## Deployment

- Two Vercel projects deploy from this repository on every push to `main`: the website (Root Directory `web`) and the Studio (Root Directory `studio`). **Pushing to `main` deploys to production.**
- Each app's `vercel.json` has an `ignoreCommand` that skips the build when nothing in that app's directory changed since its last successful deployment. Root-level files (`docs/`, this file) never trigger a deploy. Changing something shared outside `web/` or `studio/` requires a manual redeploy.
