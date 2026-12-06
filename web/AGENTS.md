# AGENTS.md

## Repository

- This app lives in `web/` of a repository that also holds the Sanity Studio (`../studio`). Read the root `AGENTS.md` and `../docs/roadmap.md` (improvement plan; update it with the work) before larger changes. Run commands from `web/`.

## Commands and verification

- Use Node.js 24+ (`.nvmrc`) and npm (`package-lock.json`): `npm ci`, then `npm run dev` for http://localhost:3000.
- Run `npm run lint` and `npm run format:check` after changes. `npm run check` runs those plus `npm run build`; `npm run format` fixes formatting.
- `next build` fetches live Sanity content and needs valid public environment variables, network access, and compatible dataset content. There is no automated test suite.
- This is Next.js 16 with React 19, JavaScript, Tailwind CSS 4, and the Pages Router—not the App Router or TypeScript.

## Sanity and routing

- Create `.env.local` from `.env.local.example`. `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` configure reads; `NEXT_PUBLIC_SANITY_STUDIO_URL` optionally overrides the Studio used by overlays (default `https://cms.bahaisabadell.org` in `lib/config.js`; stega throws without one, so Draft Mode returned 500 on Vercel before that default); server-only `SANITY_API_TOKEN` enables draft previews. Never expose the token through `NEXT_PUBLIC_*` variables or browser code.
- GROQ queries are centralized in `lib/queries.js`. `/` uses `homePage` and `post`; news (Sanity type `post`) is at `/noticies` and `/noticies/[slug]` (old `/posts/*` URLs redirect in `next.config.js`); `/activitats/[slug]` uses `activity` and `/accio-social/[slug]` uses `socialAction`, both through `components/programme-page.js`. Every page also loads the shared `layoutFields` (`siteSettings` singleton by `_id`, home title fallback, active `notification`) and passes it to `Layout` as `site`; new pages must do the same.
- Generic pages (`page` type) render at `/[slug]` and `/es/[slug]` via `pages/[slug].js`; fixed routes win, and the Studio refuses reserved slugs (`../studio/schemas/page.ts`). Keep that list in sync when adding top-level routes.
- The home page renders `homePage.sections` with `components/sections/index.js` (Sanity `_type` → component; each gets `{section, posts, site}`). To add a block type: schema in `../studio/schemas/sections.ts`, a branch in `sectionsProjection` (`lib/queries.js`), a component, and an entry in `sectionComponents`.
- `/sitemap.xml` and `/robots.txt` are `getServerSideProps` pages; add new routes to `sitemapQuery` and `pages/sitemap.xml.js`.
- The Sanity Studio lives in `../studio` (separate Vercel project). Change its `schemas/` and these queries in the same commit. Image fields store `alt` as `{ca, es}`; the shared image projection resolves `alt[$locale]`.
- `pages/api/revalidate.js` receives a signed Sanity webhook (`SANITY_REVALIDATE_SECRET`) and regenerates every page in every locale; add new routes to it.
- Pages use ISR with `revalidate: 60` as a fallback; dynamic routes use `fallback: 'blocking'` and `notFound` for missing documents.
- Keep authenticated clients and `loadQuery` setup in `lib/sanity.server.js`. Pages combine server snapshots with `useQuery`; `lib/sanity.live.js` is an unauthenticated browser client loaded only for Presentation live updates. Draft Mode uses `perspective: 'drafts'`; normal rendering uses `published`, and both bypass the Sanity API CDN for ISR freshness.
- `next/image` uses `sanityImageLoader` to request correctly sized images directly from `cdn.sanity.io`. Preserve the asset URL/LQIP projections in `lib/queries.js` and the `key`/`placeholder` behavior in `CoverImage`; changing routes must not briefly reuse the previous post's bitmap.

## Preview and styling gotchas

- Presentation uses `/api/draft-mode/enable` with `validatePreviewUrl` and `/api/draft-mode/disable`; there is no shared preview secret. The Studio needs `SANITY_STUDIO_PREVIEW_URL`, while this app needs `NEXT_PUBLIC_SANITY_STUDIO_URL` and `SANITY_API_TOKEN`.
- `components/sanity-visual-editing.js` enables overlays and `useLiveMode` only in Draft Mode. Preserve dynamic import in `pages/_app.js` so preview dependencies stay out of normal rendering. The legacy `/api/preview`, `/api/exit-preview`, and `resolveProductionUrl.js` flow is removed.
- Dynamic post/activity content is keyed by `slug` so same-route navigation cannot reuse the previous loader snapshot. Use `stegaClean` for values rendered into `<head>` or image `alt` attributes, but leave visible text encoded for overlays. Fields used by code (language codes, links, options) are excluded from stega in `lib/config.js` (`stegaIgnoredKeys`); add new machine-readable fields there, or the comparison silently fails only in the preview.
- Design (roadmap step 4): tokens and component classes live in `styles/index.css` (`@theme`; fonts via `@theme inline` from the `next/font` variables set in `pages/_app.js`). Use the tokens (`text-ink`, `bg-teal-deep`, `bg-lime-tint`, `heading-lg`, `btn`, …), not raw grays or hex values. Lime and gold are for fills and markers only; they fail contrast as text on white. The logo is `public/logo.png`.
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
