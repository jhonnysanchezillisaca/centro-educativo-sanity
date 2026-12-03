# Centro educativo

A Catalan educational centre website built with Next.js 16 (Pages Router), React 19, Tailwind CSS 4, and Sanity.

## Requirements

- Node.js 24 or newer (see `.nvmrc`)
- A Sanity project and dataset
- A separate Sanity Studio for managing content; the Studio is not contained in this repository

## Setup

```bash
nvm use
npm ci
cp .env.local.example .env.local
```

Fill in `.env.local`:

| Variable                        | Purpose                                                        |
| ------------------------------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID used for content and images                  |
| `NEXT_PUBLIC_SANITY_DATASET`    | Dataset name; defaults to `production` when omitted            |
| `SANITY_API_TOKEN`              | Server-only read token used for draft previews                 |
| `SANITY_PREVIEW_SECRET`         | Server-only secret shared with the Studio preview URL resolver |

Then start the development server:

```bash
npm run dev
```

Open http://localhost:3000. The token and preview secret must never use the `NEXT_PUBLIC_` prefix.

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
- `post`: news/posts, rendered at `/posts/[slug]`
- `activity`: activities, rendered at `/activitats/[slug]`
- `notification`: optional site-wide notification
- `author`: post author reference

GROQ projections live in `lib/queries.js`. Keep them aligned with the actual Studio schema. The checked-in `schemas/schema.js` is only a legacy starter reference and does not describe every document type used by the site.

Pages use incremental static regeneration with a 60-second revalidation interval, and the Sanity API CDN is disabled so regenerations read from the origin. Dynamic routes use blocking fallback rendering and return a real 404 when a slug does not exist. A production build therefore needs network access and valid public Sanity configuration, but does not need the preview token or secret.

## Draft Mode

Copy `resolveProductionUrl.js` into the separate Studio and replace its preview secret and site URL placeholders. It sends editors through:

```text
/api/preview?secret=<secret>&slug=<document-slug>
```

The endpoint accepts both posts and activities, enables Next.js Draft Mode, and redirects to the correct route. Drafts are fetched on the server at request time; refresh the page to see newer edits. Use `/api/exit-preview` to leave Draft Mode.
