# Localization

The site is available in Catalan (`ca`, default) and Spanish (`es`). Content uses field-level localization: one document contains both language versions, and publishing it publishes both languages together.

## Content model

Localized fields use two reusable object types:

- `localeString`: `{ca: string, es: string}`
- `localePortableText`: `{ca: Portable Text, es: Portable Text}`

These fields are localized:

- `post`: `title`, `excerpt`, `content`
- `activity`: `title`, `subtitle`, `excerpt`, `content`
- `homePage`: every section title/content field and `moreStoriesTitle`
- `notification`: `content`

These fields remain shared between languages:

- Slugs
- Images
- Dates
- Authors
- The home page's activity references
- Notification URLs

Every localized document also has `availableLocales`, an array of language IDs. The frontend only renders a document in a language listed there. Keep a language unchecked until its content is complete; this prevents half-translated documents from appearing publicly.

The existing Spanish-only post is migrated in the opposite direction: its original Spanish content is stored under `es`, and the migration adds a Catalan translation under `ca`.

## Frontend routes

The frontend keeps one shared slug per document and distinguishes language by route prefix:

- Catalan: `/`, `/posts/:slug`, `/activitats/:slug`
- Spanish: `/es`, `/es/posts/:slug`, `/es/activitats/:slug`

Catalan remains the default language and keeps its existing unprefixed URLs.

## Initial content migration

`migrations/localizeContent.ts` wraps the current scalar and Portable Text values into locale objects and adds the initial Spanish translations (plus Catalan for the already-Spanish post). It preserves document IDs, slugs, images, dates, authors, references, Portable Text keys, marks, list items, and links.

The translation strings live in `migrations/contentTranslations.ts`. Portable Text translations are keyed by the source span `_key`, so only text changes and the rich-text structure remains identical.

Before running the migration against production:

1. Log in with the Sanity CLI:

   ```bash
   npx sanity login
   ```

2. Create a dataset backup:

   ```bash
   npx sanity dataset export production ./backups/production-$(date +%Y%m%d).tar.gz
   ```

3. Dry-run the migration:

   ```bash
   npx sanity migrations run localizeContent
   ```

4. Apply it only after reviewing the dry run:

   ```bash
   npx sanity migrations run localizeContent --no-dry-run
   ```

A local export can be checked without contacting the Content Lake:

```bash
node --experimental-strip-types scripts/verifyLocalizeContent.ts ./backups/production-export.tar.gz
```

The verification script fails if any non-empty Portable Text span lacks a translation.

## Presentation

`presentation.ts` maps both language routes to the same shared document:

- `/posts/:slug` and `/es/posts/:slug` resolve the same post
- `/activitats/:slug` and `/es/activitats/:slug` resolve the same activity
- `/` and `/es` resolve the same home page

Locations are offered only for languages listed in `availableLocales`.
