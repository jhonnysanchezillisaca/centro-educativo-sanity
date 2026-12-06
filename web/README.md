# Centro educativo

A Catalan and Spanish educational centre website built with Next.js 16 (Pages Router), React 19, Tailwind CSS 4, and Sanity. Catalan is the default language.

## Requirements

- Node.js 24 or newer (see `.nvmrc`)
- A Sanity project and dataset
- The Sanity Studio in [`../studio`](../studio) for managing content

## Setup

```bash
nvm use
npm ci
cp .env.local.example .env.local
```

Fill in `.env.local`:

| Variable                        | Purpose                                                                                      |
| ------------------------------- | -------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID used for content and images                                                |
| `NEXT_PUBLIC_SANITY_DATASET`    | Dataset name; defaults to `production`                                                       |
| `NEXT_PUBLIC_SANITY_STUDIO_URL` | Optional Studio origin for Visual Editing links; defaults to `https://cms.bahaisabadell.org` |
| `NEXT_PUBLIC_SITE_URL`          | Public site origin used for canonical and hreflang URLs                                      |
| `SANITY_API_TOKEN`              | Server-only read token used for draft previews                                               |
| `SANITY_REVALIDATE_SECRET`      | Server-only secret of the Sanity revalidation webhook                                        |

Then start the development server:

```bash
npm run dev
```

Open http://localhost:3000. `SANITY_API_TOKEN` is server-only and must never use the `NEXT_PUBLIC_` prefix.

## Commands

```bash
npm run dev           # Development server
npm run lint          # ESLint
npm run format        # Format files with Prettier
npm run format:check  # Check formatting without writing
npm run build         # Production build; fetches the live Sanity dataset
npm start             # Serve the production build
npm run check         # Lint, formatting check, and production build
```

## Content and rendering

The frontend expects these Sanity document types:

- `homePage`: home-page sections and selected activities
- `post`: news, listed at `/noticies` and rendered at `/noticies/[slug]` (old `/posts/[slug]` URLs redirect)
- `activity`: educational activities, rendered at `/activitats/[slug]`
- `socialAction`: social action and community life, rendered at `/accio-social/[slug]`
- `notification`: optional site-wide notification
- `siteSettings`: singleton (`_id == "siteSettings"`) with the site name, description, sharing image and the footer contacts

The site serves Catalan at the unprefixed URLs and Spanish under `/es`. Slugs, images, dates, and activity references are shared between languages. Sanity stores localized text in `localeString` and `localePortableText` objects, and every localized document has an `availableLocales` array. The frontend only renders a language listed in that array, so incomplete translations stay private.

GROQ projections live in `lib/queries.js`. Keep them aligned with the Studio schema in [`../studio/schemas`](../studio/schemas).

Pages use incremental static regeneration with a 60-second revalidation interval as a fallback. A signed Sanity webhook calls `/api/revalidate` on publish, which regenerates every page in both languages so changes appear within seconds; setup is in [`docs/roadmap.md`](../docs/roadmap.md#13-deployment-actions-manual-once). The Sanity API CDN is disabled so regenerations read from the origin. Dynamic routes use blocking fallback rendering and return a real 404 when a slug does not exist. A production build therefore needs network access and valid public Sanity configuration, but does not need the preview token.

## Draft Mode and Presentation

The Studio (`../studio`) is configured for Presentation with `/api/draft-mode/enable` and `/api/draft-mode/disable`. The enable endpoint validates Sanity's short-lived signed preview secret, so no shared `SANITY_PREVIEW_SECRET` is used.

For local preview:

1. Set `NEXT_PUBLIC_SANITY_STUDIO_URL=http://localhost:3333` and `SANITY_API_TOKEN` in this app's `.env.local`.
2. Set `SANITY_STUDIO_PREVIEW_URL=http://localhost:3000` in the Studio.
3. Start both applications and open the Studio's Presentation tool.

Published requests use the `published` perspective and server-only data fetching. Draft requests use the token and `drafts` perspective on the server. Loader snapshots power live updates through Presentation, and Visual Editing is loaded only in Draft Mode. Use `/api/draft-mode/disable` to leave Draft Mode.

For production, set `NEXT_PUBLIC_SANITY_STUDIO_URL` to the deployed Studio URL, set the Studio's `SANITY_STUDIO_PREVIEW_URL` to this site's origin, and allow the frontend origin in the Sanity project's CORS settings.

## Roadmap

Planned improvements and their status are tracked in [`docs/roadmap.md`](../docs/roadmap.md).
