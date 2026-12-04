# AGENTS.md

## Commands and verification

- Use Node.js 24+ (`.nvmrc`) and npm (`package-lock.json`): `npm ci`, then `npm run dev` for http://localhost:3000.
- Run `npm run lint` and `npm run format:check` after changes. `npm run check` runs those plus `npm run build`; `npm run format` fixes formatting.
- `next build` fetches live Sanity content and needs valid public environment variables, network access, and compatible dataset content. There is no automated test suite.
- This is Next.js 16 with React 19, JavaScript, Tailwind CSS 4, and the Pages Router—not the App Router or TypeScript.

## Sanity and routing

- Create `.env.local` from `.env.local.example`. `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` configure reads; `SANITY_API_TOKEN` enables draft previews; `SANITY_PREVIEW_SECRET` protects Draft Mode. Never expose the latter two through `NEXT_PUBLIC_*` variables or browser code.
- GROQ queries are centralized in `lib/queries.js`. `/` uses `homePage`, `post`, and `notification`; `/posts/[slug]` uses `post`; `/activitats/[slug]` uses the Sanity type `activity` despite the Catalan route.
- The Sanity Studio is separate from this repository. `schemas/schema.js` is a legacy, incomplete reference; editing it does not deploy changes. The site also requires `homePage`, `activity`, and `notification`, so align changes with the real Studio schema.
- Pages use ISR with `revalidate: 60`; dynamic routes use `fallback: 'blocking'` and `notFound` for missing documents.
- Keep authenticated clients in `lib/sanity.server.js`; `lib/sanity.js` is browser-safe. Draft Mode uses `perspective: 'drafts'`; normal rendering uses `published`, and both bypass the Sanity API CDN for ISR freshness.
- `next/image` uses `sanityImageLoader` to request correctly sized images directly from `cdn.sanity.io`. Preserve the asset URL/LQIP projections in `lib/queries.js` and the `key`/`placeholder` behavior in `CoverImage`; changing routes must not briefly reuse the previous post's bitmap.

## Preview and styling gotchas

- `/api/preview?secret=<SANITY_PREVIEW_SECRET>&slug=<slug>` accepts both posts and activities and requires nonempty server credentials. It enables Next.js Draft Mode; drafts are fetched on the server on each request/refresh, with no browser live subscription.
- `resolveProductionUrl.js` is a template for the separate Studio. Replace `MY_SECRET` and `projectUrl` before use; do not commit real secrets.
- Tailwind theme customizations live in `styles/index.css` using `@theme`. Source detection is automatic. CSS modules that use `@apply` need `@reference "../styles/index.css"` with the correct relative path.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
