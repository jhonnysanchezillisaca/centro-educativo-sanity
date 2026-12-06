# AGENTS.md

## Repository

- This app lives in `studio/` of a repository that also holds the website (`../web`). Read the root `AGENTS.md` and `../docs/roadmap.md` (improvement plan; update it with the work) before larger changes. Run commands from `studio/`.

## Commands and verification

- Use npm only; do not reintroduce Yarn or a second lockfile. Commit the generated `package-lock.json` after installing/updating dependencies.
- `package.json` `overrides` pin patched versions of transitive CLI/build-tool dependencies flagged by `npm audit`/Dependabot (`js-yaml`, `smol-toml` under `@vercel/frameworks`; `tar` under `skills`; `minimatch` under `@oclif/core`; `ws`). After upgrading `sanity`, remove each override whose parent now depends on a patched version, and run `npm audit` and `npm run check`.
- `npm run dev` (or `npm start`) starts the Studio. Node 22.12+ is required; `.nvmrc` selects Node 24. On macOS, use `CHOKIDAR_USEPOLLING=true npm run dev` if Chokidar 5 crashes with `EMFILE`.
- `npm run typecheck` runs TypeScript validation. After schema changes also run `npx sanity schema validate` and `npx sanity documents validate -y` (read-only; checks existing content against the new rules). `npm run check` runs typecheck followed by a production build; there is no unit test or lint suite.
- `npm run build` writes the Vercel bundle to ignored `public/`, not the usual Sanity default `dist/`. Vercel deploys it from Root Directory `studio` on every push to `main` (skipped when `studio/` is unchanged).

## Architecture and content contracts

- This is Sanity Studio v6 with React 19 and TypeScript. `sanity.config.ts` is the entrypoint; register every schema in `schemas/index.ts`. The removed `sanity.json` and `part:` APIs were v2-only.
- The Next.js website in `../web` consumes schema type/field names through GROQ (`../web/lib/queries.js`); change both in the same commit. Preserve `post` (news, «Notícies»), `activity`, `socialAction`, `page`, `homePage`, `notification`, `siteSettings`, `contact`, and the section block types, and coordinate schema changes with its queries. Routes: activities `/activitats/[slug]`, social action `/accio-social/[slug]`, news `/noticies/[slug]`.
- All environments use project `dlz5307s`, dataset `production`; local edits affect live content. Vision is enabled only in development.

## Presentation and environments

- `presentation.ts` maps posts, activities, pages and the home page to frontend routes. The Next Pages Router integration reports Catalan URLs as `/ca/...`, so every route is listed with no prefix, `/ca` and `/es`; the generic `/:slug` routes must stay last. `SANITY_STUDIO_PREVIEW_URL` overrides the previewed website; otherwise it is `http://localhost:3000` in development and `https://www.bahaisabadell.org` in production builds (it is not set on Vercel).
- The frontend must provide `/api/draft-mode/enable`, `/api/draft-mode/disable`, draft-perspective queries, and Visual Editing. Follow `docs/presentation-migration.md` for the Pages Router implementation and verification checklist. The old `resolveProductionUrl.js` and shared `SANITY_PREVIEW_SECRET` flow are intentionally removed.
- `SANITY_STUDIO_*` values are embedded in the browser bundle. Never put API tokens or other secrets in them; local env files are ignored.

## Editor experience

- Editors are non-technical and work in Catalan: write type, field and menu titles and descriptions in Catalan (code and comments stay in English). The Studio UI uses `@sanity/locale-ca-es`.
- Localized fields that must be filled for each language in `availableLocales` use `rule.custom(requiredInPublishedLocales)` from `schemas/locale.ts`; images use `imageField()` (hotspot + localized `alt`, a warning only).
- `homePage`, `notification` and `siteSettings` are singletons with fixed IDs in `sanity.config.ts` (the website queries `siteSettings` by `_id`); delete, duplicate and unpublish are disabled for them. Add new singletons to `singletonTypeNames`.
- Page sections ("blocs") live in `schemas/sections.ts`; `homePage.sections` is an ordered array of them. Keep the set small and each block simple; the website renders them in `../web/components/sections/`.
- Publishing triggers a webhook to the frontend's `/api/revalidate`; when adding a document type that is rendered, add it to the webhook filter (see the roadmap).
