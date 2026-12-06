# Centro Educativo SBD Studio

Sanity Studio v6 for the Centro Educativo SBD website. It lives in `studio/`; the Next.js website it feeds is in [`../web`](../web).

## Requirements

- Node.js 22.12 or newer (`.nvmrc` selects Node 24)
- npm
- Sanity credentials with access to project `dlz5307s`

> **Production data:** every workspace uses the `production` dataset, including local development. Editorial changes made locally affect live content.

## Setup

```bash
nvm use
npm install
cp .env.example .env.local
npm run dev
```

`SANITY_STUDIO_PREVIEW_URL` optionally overrides the website that Presentation previews. Without it the Studio uses `http://localhost:3000` in development and `https://www.bahaisabadell.org` in production builds. It is public configuration, not a secret.

## Commands

```bash
npm run dev        # Start the Studio development server
npm start          # Alias for npm run dev
npm run typecheck  # TypeScript validation
npm run build      # Build into public/
npm run check      # Typecheck, then create a production build
```

There is no unit test suite. Run `npm run check` before deploying changes.

On macOS, Chokidar 5 can exhaust file watchers with `EMFILE: too many open files`. If that occurs, use `CHOKIDAR_USEPOLLING=true npm run dev`; the production build is unaffected.

The initial bilingual content migration is `localizeContent`. Back up the dataset, dry-run it, and then apply it as described in [`docs/localization.md`](docs/localization.md). A local dataset export can be checked without mutations with:

```bash
node --experimental-strip-types scripts/verifyLocalizeContent.ts <export.tar.gz>
```

## Content model

`schemas/index.ts` registers these document types. Their names and fields are part of the frontend's content API and must remain coordinated with its GROQ queries:

- `homePage`: home-page sections and activity references
- `post`: "Notícies" (news, ordered by date) rendered at `/noticies/[slug]`
- `activity`: "Activitats educatives" rendered at `/activitats/[slug]`
- `socialAction`: "Acció social" rendered at `/accio-social/[slug]`
- `notification`: site-wide banner with an on/off toggle and optional time window
- `page`: generic page built from section blocks, rendered at `/[slug]` (and `/es/[slug]`)
- `siteSettings`: singleton "Configuració del web" (fixed ID `siteSettings`): site name, description, sharing image, footer contacts (`contact` objects)

Migrating from Studio v2 did not change these names or require a Content Lake data migration.

The site is bilingual. Catalan and Spanish content is stored together in `localeString` and `localePortableText` fields, while slugs, images, dates, and references remain shared. Each localized document has an `availableLocales` field that controls which language versions are complete enough to display. See [`docs/localization.md`](docs/localization.md) for the content model, migration commands, and Presentation routes.

## Presentation preview

`sanity.config.ts` enables Presentation and `presentation.ts` maps documents to frontend routes. The Studio can be deployed independently, but Presentation requires frontend draft-mode endpoints, draft-perspective queries, and Visual Editing.

See [`docs/presentation-migration.md`](docs/presentation-migration.md) for the frontend-specific implementation and verification checklist. Set `SANITY_STUDIO_PREVIEW_URL` in the deployed Studio environment; do not reuse the removed v2 `SANITY_PREVIEW_SECRET`/`resolveProductionUrl.js` integration.

## Production deployment

The Studio's Vercel project builds from this repository with Root Directory `studio` on every push to `main`. Its `ignoreCommand` skips the build when nothing in `studio/` changed since the last successful deployment. `vercel.json` pins the build to `npm run build` and the output directory to `public/`, and rewrites application routes to `index.html`. Generated output is ignored by Git.

## Roadmap

Planned improvements and their status are tracked in [`../docs/roadmap.md`](../docs/roadmap.md).
