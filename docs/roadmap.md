# Improvement roadmap

Living plan for the website (`centro-educativo-sanity`, this repo) and the Sanity Studio (`../centro-educativo-sbd-cms`). It is written so that work can resume from this file alone: read **Status**, then the first step that is not done. Update the status and the step's checklist in the same commit as the work.

## Goals

- Present what the Institut does (programmes, community life) and its inspiration to interested people.
- Make content management easy for non-technical editors, who work in Catalan/Spanish.
- Keep the site easy to extend (schedules, events, contact form, extra pages).

## Status

| Step | Scope                                                             | State                                               |
| ---- | ----------------------------------------------------------------- | --------------------------------------------------- |
| 1    | Editor quick wins, validation, alt text, instant publishing       | Code done, **deployment actions pending** (see 1.3) |
| 2    | `siteSettings` singleton, footer, contact as fields, sitemap      | Not started                                         |
| 3    | Home page as reorderable blocks, generic `page` type, model fixes | Not started                                         |
| 4    | Visual redesign                                                   | Not started                                         |
| 5    | Merge both repos into one, Sanity TypeGen, two Vercel projects    | Not started                                         |

Step 5 can be done earlier: steps 2 and 3 each change the schema and the queries together, which is easier in one repository.

## Ground rules

- Both repos deploy to Vercel on every push to `main`. **A commit to `main` is a production deploy.** Use a branch for preview deployments when a change needs checking first.
- There is one dataset (`production`), also used locally. Schema changes are safe to deploy at any time; **data migrations are not**: back up first (`npx sanity dataset export production ./backups/production-$(date +%Y%m%d).tar.gz` in the Studio repo), dry-run, then run.
- Prefer additive changes: add new fields, migrate data, deploy a frontend that reads both shapes, and only then remove the old fields. The frontend must never break if the Studio is deployed first, or vice versa.
- Studio labels and descriptions are written in Catalan for the editors; code, comments and docs stay in English.
- Verify with `npm run check` in each repo, `npx sanity schema validate` and `npx sanity documents validate -y` in the Studio.

## Step 1: editor quick wins (code done)

### 1.1 Studio (`../centro-educativo-sbd-cms`)

- Catalan Studio UI (`@sanity/locale-ca-es`); editors can switch language from their profile menu.
- All type, field and menu labels in Catalan with descriptions. Studio menu: Pàgina d'inici, Avís, Activitats (Què fem), Publicacions (Vida comunitària), Autors/es. Type names (`post`, `activity`, …) are unchanged.
- Translation completeness: `requiredInPublishedLocales` (`schemas/locale.ts`) requires each localized field in every language ticked in `availableLocales`. Required: title, slug, cover image, excerpt and content for posts and activities; title for the home page; text for the notification. All 16 existing documents pass.
- Images: `imageField()` adds a localized `alt` description (a warning, never blocking). Rich text now accepts images with `alt` and `caption` (the frontend already rendered them).
- Home page: the numbered fields are grouped into collapsible sections that say where each appears (still the same field names, no migration).
- Singletons (home page, notification): delete, duplicate and unpublish actions removed; they cannot be created from the "new document" menu.
- Notification: `enabled` toggle (missing value = shown), optional `startsAt`/`endsAt`, link accepts relative paths (`/posts/…`), `mailto:` and `tel:`.

### 1.2 Website (this repo)

- `lib/queries.js`: image projection resolves `"alt": alt[$locale]`; the notification is filtered by `enabled != false` and the time window.
- `components/hero-image.js` uses the image description before falling back to the title.
- `pages/api/revalidate.js`: signed Sanity webhook endpoint; regenerates every page in both locales (~28 pages) so published changes appear within seconds. ISR `revalidate: 60` stays as a fallback.
- Removed the stale v2 `schemas/schema.js`.

### 1.3 Deployment actions (manual, once)

1. Generate a secret: `openssl rand -hex 32`.
2. Vercel → website project → Settings → Environment Variables: add `SANITY_REVALIDATE_SECRET` (Production, and Preview if wanted).
3. Push the website, then the Studio, to `main` (either order works).
4. sanity.io/manage → project `dlz5307s` → API → Webhooks → Create webhook:
   - URL: `https://<production domain>/api/revalidate`
   - Dataset: `production`; Trigger on: Create, Update, Delete
   - Filter: `_type in ["post", "activity", "homePage", "notification"]`
   - Projection: `{_type, "slugs": [before().slug.current, after().slug.current]}`
   - HTTP method: POST; API version: `v2025-02-19`; Drafts: off
   - Secret: the value from step 1
5. Check: publish a small change and confirm the site updates within seconds; the webhook's attempt log in sanity.io/manage shows `{"revalidated": N, "failed": []}`.
6. Optional: ask editors to fill in image descriptions (the Studio shows them as warnings).

### 1.4 Leftovers found during step 1

- The dataset contains an orphan `alert` document (published + draft) from an old schema type. Delete it when convenient: `npx sanity documents delete 85982ecc-22f5-44c1-9555-e3b7fe8bf436 drafts.85982ecc-22f5-44c1-9555-e3b7fe8bf436` (after a backup).
- No post has a `date`, so ordering falls back to `_updatedAt` and **editing a post moves it to the top**. The same applies to "more activities". Fixed in step 3 (manual ordering).

## Step 2: site settings, footer, contact details

Goal: one place for information that is now hardcoded (`lib/i18n.js` `defaultTitle`/`defaultDescription`) or typed as rich text (the "Contacte" section).

Studio:

- New singleton `siteSettings`, fixed document ID `siteSettings` (use the ID in the structure, like the other singletons; add it to `singletonTypeNames`). Fields: `siteName` (localeString), `description` (localeString), `address` (text), `email`, `phone`, `whatsapp` (phone in international format), `instagramUrl`, `mapUrl`, `defaultImage` (`imageField`), optional `footerNote` (localeString). Use `availableLocalesField` only if needed; settings are always shown.
- Presentation: map `siteSettings` to `/` and `/es`.

Website:

- One shared `layoutProjection` in `lib/queries.js` (`settings`, `notification`) used by every page query, replacing the duplicated `pageTitle`/`notification` sub-queries.
- `components/footer.js` with address, contact links (`mailto:`, `tel:`, `https://wa.me/<number>`), Instagram, map link. Render from `Layout`.
- `Meta`/`Header` read `settings.siteName`/`description`/`defaultImage`, with `lib/i18n.js` defaults only as a last fallback.
- `pages/sitemap.xml.js` (getServerSideProps writing XML, cached) listing `/`, `/es` and every post/activity per available locale; `public/robots.txt` pointing to it. Requires `NEXT_PUBLIC_SITE_URL` (already used for canonicals).
- Revalidation already covers all pages; no change needed in `pages/api/revalidate.js`, but add `siteSettings` to the webhook filter.

Content: an editor copies the contact details into Site settings once (no migration). The "Contacte" home section can stay until step 3 replaces it with a `contactBlock` that reads `siteSettings`.

## Step 3: home page as blocks, pages, model fixes

Goal: editors can add, remove and reorder home sections; new pages need no code.

Block types (keep to this small set; each with a Catalan title, icon and preview):

| Block           | Fields                                                    | Replaces                  |
| --------------- | --------------------------------------------------------- | ------------------------- |
| `textBlock`     | title, text (localePortableText)                          | section1 (Qui som)        |
| `activityGrid`  | title, activities (ordered references)                    | section2 (Què fem)        |
| `textWithImage` | title, text, image, image side (left/right)               | section3 (Missió i visió) |
| `quoteBlock`    | quote (localeText), attribution                           | quote inside section3     |
| `columnsBlock`  | 2 × {title, text}                                         | sections 4 + 5            |
| `contactBlock`  | title, intro text; contact data comes from `siteSettings` | section5 (Contacte)       |
| `postGrid`      | title; lists posts in manual order                        | moreStoriesTitle + list   |

Migration plan (additive, no downtime):

1. Studio: add `sections` (array of the blocks above) to `homePage`; keep the old fields but move them to a collapsed "Antic (no s'utilitza)" group once the migration runs.
2. `migrations/homeSections.ts` (pattern: `migrations/localizeContent.ts`): build `sections` from the numbered fields, preserving Portable Text keys. Backup, dry-run, run.
3. Website: `components/sections/*` + a `SectionRenderer` mapping `_type` to component; `homeQuery` projects `sections[]` with a `select()` per type; render `sections` when present, otherwise the legacy layout.
4. After deploying and checking, remove the legacy fields from the schema and `unset` them with a second migration; delete the legacy rendering.

Also in this step:

- Generic `page` type (localized title, slug, `sections`) at `/[slug]` and `/es/[slug]`, with `getStaticPaths`, Presentation route mapping and the revalidate endpoint updated. Use it for e.g. "Inspiració" or "Horaris". Reserve slugs `posts`, `activitats`, `api`, `es`.
- Manual ordering for activities and posts: `@sanity/orderable-document-list` (`orderRank` field) and order queries by `orderRank`; the migration initializes `orderRank`.
- Make the activity excerpt plain text like the post excerpt: new `localeText` type (`text` per locale), migration with `pt::text()` / `toPlainText`, then simplify `components/activity-card.js`.
- Decide on `author`: either render it or remove the field and the type (it is not shown today).
- Optional: give singletons readable fixed IDs (`homePage`, `notification`) by copying and deleting the documents, then query by `_id` instead of `order(_updatedAt desc)[0]`.

## Step 4: visual redesign

Constraints agreed with the owner:

- No generic "AI" aesthetics: no purple/blue gradients, glassmorphism, emoji icons, generic rounded-shadow cards, and **not** the cream + terracotta/coral palette.
- Avoid the overused faces: Inter, Fraunces, Instrument Serif, Space Grotesk, Playfair. Candidates for headings: Literata, Source Serif 4. Self-host with `next/font`; check `l·l`, accents and `’`.
- Colours: one accent sampled from the Institut's own logo/photos plus a quiet neutral; define them as tokens in `styles/index.css` `@theme` and remove the Vercel starter tokens (`accent-*`, `cyan`, `success`).

Direction:

- Real photos lead: larger, less frame and shadow, no stock imagery.
- The inspiration quote becomes a full-width typographic section (`quoteBlock`).
- Programmes shown as an age path (5–10 → 11–15 → 15+ → adults); the whole card is the link (drop the four grey "Saber més" buttons).
- Actionable contact: WhatsApp/email/map buttons and the footer from step 2.
- Consistent alignment and one heading scale (replace underlined `h2`s and `tracking-tighter` giant titles from the blog starter).

Process: first 2–3 static HTML mock-ups of the home page with real content (scratch folder, not committed) for the owner to choose from, then implement on the block components from step 3. Check accessibility (contrast, focus states) with Lighthouse.

## Step 5: one repository

Goal: schema and query changes in the same commit; typed GROQ.

Layout (no npm workspaces needed; each app keeps its own lockfile, which matches how Vercel builds them today):

```
/web      ← this repo's current contents
/studio   ← ../centro-educativo-sbd-cms
/docs     ← roadmap and shared docs
AGENTS.md
```

Procedure (keeps both histories):

1. In this repo on a branch: `git mv` everything into `web/` (except `.gitignore` adjustments, `docs/`).
2. `git remote add studio ../centro-educativo-sbd-cms && git fetch studio`, then `git merge --allow-unrelated-histories studio/main` on a branch in which the studio files were first moved into `studio/` (or use `git subtree add --prefix=studio studio main`).
3. Merge `AGENTS.md`/README files; update paths in docs.

Vercel (both projects already exist):

- Website project: Settings → Build & Deployment → Root Directory = `web`.
- Studio project: Settings → Git → connect to the merged repository; Root Directory = `studio`; output stays `public` (from `studio/vercel.json`).
- Both: enable "Skip deployments when there are no changes to the root directory", or set the Ignored Build Step to `git diff --quiet HEAD^ HEAD -- .`, so a website-only commit does not redeploy the Studio.
- Set the root-directory change and the push in quick succession; until both are done, pushes to `main` build from the wrong directory. Archive the old Studio repository afterwards.

TypeGen:

- In `studio/`: `sanity schema extract` and `sanity typegen generate` with `sanity-typegen.json` pointing `path` at `../web/lib/**/*.js` and `generates` at `../web/lib/sanity.types.ts`.
- Wrap queries with `defineQuery` from `groq` so TypeGen finds them; the website stays JavaScript and can use the types through JSDoc (`@type {import('./sanity.types').HomeQueryResult}`) and `// @ts-check`.
- Add `npm run typegen` and run it in `check`.

## Future features (after step 3)

- Schedules on activities: structured `schedule[]` (weekday, start/end time, place, age range) shown on cards and activity pages.
- Events: `event` type (dates, place, linked activity), a list on the home page and an `.ics` link.
- Volunteer/contact form: Next API route + transactional email provider, with spam protection; recipient email in `siteSettings`.
- Scheduled dataset backups: GitHub Action running `sanity dataset export` weekly, stored as an artifact or in private storage.
