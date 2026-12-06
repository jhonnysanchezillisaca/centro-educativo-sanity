# Improvement roadmap

Living plan for the website (`web/`) and the Sanity Studio (`studio/`) in this repository. It is written so that work can resume from this file alone: read **Status**, then the first step that is not done. Update the status and the step's checklist in the same commit as the work.

## Goals

- Present what the Institut does (programmes, community life) and its inspiration to interested people.
- Make content management easy for non-technical editors, who work in Catalan/Spanish.
- Keep the site easy to extend (schedules, events, contact form, extra pages).

## Status

| Step | Scope                                                             | State                                               |
| ---- | ----------------------------------------------------------------- | --------------------------------------------------- |
| 1    | Editor quick wins, validation, alt text, instant publishing       | Code done, **deployment actions pending** (see 1.3) |
| 2    | `siteSettings` singleton, footer, contact as fields, sitemap      | Code done, **content actions pending** (see 2.3)    |
| 3    | Home page as reorderable blocks, generic `page` type, model fixes | Done                                                |
| 4    | Visual redesign                                                   | Done: A with B's age path and callout (4.2)         |
| 5    | Merge both repos into one, two Vercel projects (done before 2)    | Done (both Vercel projects deploy from `main`)      |
| 6    | Acció social type and block, posts become news (`/noticies`)      | Done (migrated 2026-12-06); editor follow-ups (6.3) |

Order agreed with the owner: 1 → 5 → 2 → 3 → 4. The repo merge came first because steps 2 and 3 change the schema and the queries together.

## Ground rules

- Both Vercel projects (website from `web/`, Studio from `studio/`) deploy on every push to `main`. **A push to `main` is a production deploy.** Use a branch for preview deployments when a change needs checking first.
- There is one dataset (`production`), also used locally. Schema changes are safe to deploy at any time; **data migrations are not**: back up first (`npx sanity dataset export production ./backups/production-$(date +%Y%m%d).tar.gz` in `studio/`), dry-run, then run.
- Prefer additive changes: add new fields, migrate data, deploy a frontend that reads both shapes, and only then remove the old fields. The frontend must never break if the Studio is deployed first, or vice versa.
- Studio labels and descriptions are written in Catalan for the editors; code, comments and docs stay in English.
- Verify with `npm run check` at the root (both apps), plus `npx sanity schema validate` and `npx sanity documents validate -y` in `studio/` after schema changes.

## Step 1: editor quick wins (code done)

### 1.1 Studio (`studio/`)

- Catalan Studio UI (`@sanity/locale-ca-es`); editors can switch language from their profile menu.
- All type, field and menu labels in Catalan with descriptions. Studio menu at the time: Pàgina d'inici, Avís, Activitats (Què fem), Publicacions (Vida comunitària), Autors/es (see step 6 for the current one). Type names (`post`, `activity`, …) are unchanged.
- Translation completeness: `requiredInPublishedLocales` (`schemas/locale.ts`) requires each localized field in every language ticked in `availableLocales`. Required: title, slug, cover image, excerpt and content for posts and activities; title for the home page; text for the notification. All 16 existing documents pass.
- Images: `imageField()` adds a localized `alt` description (a warning, never blocking). Rich text now accepts images with `alt` and `caption` (the frontend already rendered them).
- Home page: the numbered fields are grouped into collapsible sections that say where each appears (still the same field names, no migration).
- Singletons (home page, notification): delete, duplicate and unpublish actions removed; they cannot be created from the "new document" menu.
- Notification: `enabled` toggle (missing value = shown), optional `startsAt`/`endsAt`, link accepts relative paths (`/posts/…`), `mailto:` and `tel:`.

### 1.2 Website (`web/`)

- `lib/queries.js`: image projection resolves `"alt": alt[$locale]`; the notification is filtered by `enabled != false` and the time window.
- `components/hero-image.js` uses the image description before falling back to the title.
- `pages/api/revalidate.js`: signed Sanity webhook endpoint; regenerates every page in both locales (~28 pages) so published changes appear within seconds. ISR `revalidate: 60` stays as a fallback.
- Removed the stale v2 `schemas/schema.js`.

### 1.3 Deployment actions (manual, once)

1. Generate a secret: `openssl rand -hex 32`.
2. Vercel → website project → Settings → Environment Variables: add `SANITY_REVALIDATE_SECRET` (Production, and Preview if wanted).
3. ~~Push both apps~~ (done 2026-12-05).
4. sanity.io/manage → project `dlz5307s` → API → Webhooks → Create webhook:
   - URL: `https://<production domain>/api/revalidate`
   - Dataset: `production`; Trigger on: Create, Update, Delete
   - Filter: `_type in ["post", "activity", "socialAction", "homePage", "notification", "siteSettings", "page"]`
   - Projection: `{_type, "slugs": [before().slug.current, after().slug.current]}`
   - HTTP method: POST; API version: `v2025-02-19`; Drafts: off
   - Secret: the value from step 1
5. Check: publish a small change and confirm the site updates within seconds; the webhook's attempt log in sanity.io/manage shows `{"revalidated": N, "failed": []}`.
6. Optional: ask editors to fill in image descriptions (the Studio shows them as warnings).

### 1.4 Leftovers found during step 1

- The dataset contains an orphan `alert` document (published + draft) from an old schema type. Delete it when convenient: `npx sanity documents delete 85982ecc-22f5-44c1-9555-e3b7fe8bf436 drafts.85982ecc-22f5-44c1-9555-e3b7fe8bf436` (after a backup).
- No post has a `date`, so ordering falls back to `_updatedAt` and **editing a post moves it to the top**. The same applies to "more activities". Fixed in step 3 (manual ordering).

## Step 2: site settings, footer, contact details (code done)

Paths in steps 2–4 are relative to `web/` (website) or `studio/` (Studio).

### 2.1 Studio

- New singleton `siteSettings` ("Configuració del web", fixed document ID `siteSettings`) in `schemas/siteSettings.ts`, in the Studio menu and in Presentation. Groups: General (`siteName`, `description`, `defaultImage`) and Contacte i peu de pàgina (`contacts[]`, `footerNote`).
- `contact` object (reusable, e.g. for a future `contactBlock`): localized `name` and `address`, `mapUrl`, `email`, `phone`, `whatsapp` (boolean: the phone has WhatsApp), `instagramUrl`. There are two contacts today: the Institut and the Comunitat Bahá'í de Sabadell.
- Settings are not gated by `availableLocales`: they always show; Catalan is required, Spanish falls back to Catalan in the editor's hands.
- `migrations/siteSettingsFromHome.ts` creates `drafts.siteSettings` from the home page (title, first sentence of "Qui som", main image) and the contact details that were typed into the "Contacte" section. Idempotent.

### 2.2 Website

- `lib/queries.js`: shared `layoutFields` (`settings`, `homeTitle` fallback, `notification`) embedded in the post and activity queries and exposed as `layoutQuery` for the home and 404 pages. Replaces the old `pageTitle`/`notificationQuery`.
- `components/layout.js` takes `site` (`{settings, homeTitle, notification}`), renders the header (`showHeader={false}` on the home page), meta tags and `components/footer.js`. Site name fallback: `settings.siteName` → home title → `lib/i18n.js` `defaultTitle`.
- `components/meta.js`: `<title>` is "Page · Site" (just the site name on the home page), `og:site_name`, `og:type`; description and sharing image fall back to the settings.
- `pages/sitemap.xml.js` (all pages per available locale with hreflang alternates) and `pages/robots.txt.js`, rendered on request and CDN-cached for an hour. Origin: `NEXT_PUBLIC_SITE_URL`, else the request host.
- The 404 page loads the layout data (footer, site name) with `getStaticProps`.

### 2.3 Content actions (once, after deploying)

1. ~~Back up, then run the migration from `studio/`: `npx sanity migrations run siteSettingsFromHome --no-dry-run`~~ (done 2026-12-05 after the backup `studio/backups/production-20261205-1311.tar.gz`; `drafts.siteSettings` exists and validates).
2. In the Studio, open "Configuració del web", review (especially the WhatsApp switch and the map link), and publish. Until then the site uses the home page title and shows a footer with the name only.
3. Add `siteSettings` to the revalidation webhook filter (1.3 lists the updated filter).
4. Optional: set `NEXT_PUBLIC_SITE_URL` in the website's Vercel project to the production origin (canonical URLs and hreflang already depend on it) and submit `/sitemap.xml` in Google Search Console.
5. The "Contacte" home section duplicates the footer; leave it until step 3 replaces it with a `contactBlock` that reads `siteSettings.contacts`.

## Step 3: home page as blocks, pages, model fixes

Split into phases that each ship safely on their own:

- **3a** home page sections as blocks (additive, then remove the legacy fields)
- **3b** generic `page` type using the same blocks
- **3c** manual ordering, plain-text activity excerpt, author removal, orphan cleanup

### 3a status

Done in code:

- Studio: `schemas/sections.ts` (7 block types, `sectionsField`), `localeText` type, `homePage.sections`. The legacy numbered fields are hidden in the Studio once a document has `sections`.
- `migrations/homeSections.ts`: builds `sections` from the legacy fields (quote split out of "Missió i visió" into a `quoteBlock`; "Contacte" kept as the second column of a `columnsBlock`). Verified locally by rendering the dry-run output through the real query: same text as the legacy page in both languages.
- Website: `sectionsProjection` in `lib/queries.js`, `components/sections/*` (renderer in `index.js`), `pages/index.js` renders `sections` when present and `LegacySections` otherwise. Rich-text links: bare email addresses become `mailto:` (the "Contacte" text had one), external links open in a new tab.

Done on 2026-12-05:

1. `homeSections` ran after the backup `studio/backups/production-20261205-1322.tar.gz`; the live home page renders the sections in both languages.
2. Legacy fields removed from the schema and the website (`LegacySections`, legacy `homeQuery` projections); `migrations/removeLegacyHomeFields.ts` unsets their data (run after the deploy, see the commit history).
3. ESLint now reports unused variables (`no-unused-vars`); it did not before.

Remaining, optional, by an editor: once "Configuració del web" is published, replace the "Contacte" column with a `contactBlock` (it reads the contacts from the settings).

### 3b status (done)

- Studio: `schemas/page.ts` ("Pàgina": localized title, slug, optional description, `sections`), listed as "Pàgines"; slugs that collide with routes are refused (`reservedPageSlugs`). Presentation maps `/:slug` and `/es/:slug`.
- `siteSettings.menu`: ordered references to pages, rendered in the top bar by `web/components/site-menu.js` (only pages published in the current language).
- Website: `pages/[slug].js` (`pageQuery`, `pageSlugsQuery`; posts only loaded when the page has a `postGrid`), pages added to `/sitemap.xml` and `pages/api/revalidate.js`.
- Webhook filter must include `page` (1.3 lists the updated filter).
- No page exists yet. Suggested first pages for editors: "Inspiració" (quotes and the "why") and "Horaris".

### 3c status

- Manual ordering: `@sanity/orderable-document-list` for activities and posts (drag and drop in the Studio lists; new posts go first, new activities last). `migrations/initialOrderRank.ts` sets ranks matching the current site (activities in the home grid order, posts in the current order). The website orders by `orderRank` (documents without a rank last).
- Activity excerpt is plain text (`localeText`) like the post excerpt; `migrations/activityExcerptToText.ts` converts the data. The website accepts both shapes.
- Orphan `alert` documents (a 2021 banner from before `notification`) deleted.
- Authors removed (owner's decision, 2026-12-05): `migrations/removeAuthors.ts` unset the references after the backup `studio/backups/production-20261205-2006.tar.gz`, the two `author` documents were deleted, and the field/type are gone.
- Presentation fix 3: activities were hidden in the preview because stega encoded `availableLocales` (so `includes('ca')` failed); `web/lib/config.js` now excludes machine-readable fields from stega. "Manca un document principal per a /ca/": Visual Editing reports Catalan URLs with the `/ca` prefix; `presentation.ts` lists `/ca` variants and keeps the generic `/:slug` route last (it was matching `/es`).
- Presentation fix 2: in Draft Mode every page returned 500 on Vercel (`config.studioUrl must be defined`) because `NEXT_PUBLIC_SANITY_STUDIO_URL` is not set there; `web/lib/config.js` now defaults `studioUrl` to `https://cms.bahaisabadell.org`. Verified with a manually created preview secret: enable → 307 with the draft cookie → pages render in Draft Mode with Visual Editing.
- Presentation fix: the deployed Studio previewed `http://localhost:3000` because `SANITY_STUDIO_PREVIEW_URL` is not set on Vercel; production builds now default to `https://www.bahaisabadell.org`.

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
- Optional: give singletons readable fixed IDs (`homePage`, `notification`) by copying and deleting the documents, then query by `_id` instead of `order(_updatedAt desc)[0]`.

## Step 4: visual redesign

### 4.1 Status

- Logo colours (sampled from `web/public/favicon/android-chrome-512x512.png`): teal `#0090B0`, lime `#A0C008`, gold `#F8B800`. Teal (3.7:1) and lime fail text contrast on white: use darker derived tones for text (e.g. teal `#0A6378`/`#00718A`) and keep lime/gold for fills, rules and markers. A higher-quality logo will be provided by the owner.
- Mock-ups with real content: `docs/design/mockups/index.html` (open in a browser; the switcher at the bottom changes direction; `#a`, `#b`, `#c` in the URL):
  - **A · Barri**: editorial; Literata + Source Sans 3; white page, deep teal text, lime markers; the quote on a full-width dark teal band; programmes as an age path with large serif ages.
  - **B · Estrella**: logo-led; Atkinson Hyperlegible Next; teal header/hero band, programmes on a pale lime band joined by a four-colour line, gold pill buttons.
  - **C · Quadern**: quiet; Source Serif 4 + IBM Plex Sans labels; centred hero, programmes as list rows, colours only in a thin three-colour rule and small dots.
- The hero headline in the mock-ups is placeholder copy; on the site it comes from the home page title/subtitle.
- Next: the owner picks a direction (or a mix), then implement it with `next/font` (self-hosted), tokens in `web/styles/index.css`, and the section components.

### 4.2 Implemented (direction A + B's "Què fem" and "Col·labora")

- Owner's choice: **A · Barri**, plus B's age path and call-to-action card, restyled with A's ethos (serif headings, square corners, no pills, calm spacing).
- Tokens in `web/styles/index.css` (`ink`, `muted`, `teal`, `teal-deep`, `teal-logo`, `lime`, `lime-tint`, `gold`, `line`, `mist`; utilities `page-wrap`, `heading-xl`, `heading-lg`, `section-label`, `btn`, `btn-primary`, `btn-light`). Fonts self-hosted with `next/font` in `pages/_app.js` (Literata, Source Sans 3) and mapped with `@theme inline`.
- Shell: `site-header.js` (logo `public/logo.png` — replace this file with the high-quality logo; also `public/favicon/*` and `public/favicon.ico`), notification bar, language switcher, menu, footer.
- Sections render full width with their own wrapper and use `_key` as anchor id. Home hero (`intro.js`): subtitle as eyebrow, title, settings description as lead, WhatsApp / "Com arribar" buttons from the first contact.
- Content model additions: `activity.ages` ("Edats", shown large in the age path) and the `calloutBlock` section ("Crida a l'acció": title, text, button label + link). `migrations/designContent.ts` set the ages and replaced the "Col·labora | Contacte" columns with a callout (button to `#contacte`) and a `contactBlock` (contacts from the settings).
- Deployed 2026-12-05; `designContent` ran after the backup `studio/backups/production-20261205-1532.tar.gz`. Lighthouse on the live home page: Accessibility 100, Best Practices 100, SEO 100.
- Possible follow-ups: higher-quality logo (owner: replace `web/public/logo.png` and the favicons), optional vertical age line on mobile.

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

## Step 5: one repository (code done)

### 5.1 What changed

- The website repository (`centro-educativo-sanity`) is now the monorepo. Website files moved to `web/` (history kept, `git log --follow` works); the Studio was imported into `studio/` with `git subtree add` from its `master` branch (full history).
- No npm workspaces: each app keeps its own lockfile and `node_modules`. The root `package.json` only has convenience scripts (`install:all`, `dev:web`, `dev:studio`, `check`).
- `web/vercel.json` and `studio/vercel.json` have `ignoreCommand: [ -n "$VERCEL_GIT_PREVIOUS_SHA" ] && git diff --quiet "$VERCEL_GIT_PREVIOUS_SHA" HEAD -- . || exit 1`. It skips the build (exit 0) only when the app's folder is unchanged since the last successful deployment of that branch; with no previous SHA, an unknown SHA (shallow clone, other repo) or any error it builds.
- Root `AGENTS.md`/`README.md` describe the layout; each app keeps its own `AGENTS.md`/`README.md`.
- TypeGen was tried and **not adopted**: TypeGen reads the localization pattern `field[$locale]` as an array filter, so every localized field gets a wrong type, and it exits 0 on GROQ syntax errors. `next build` already runs every query against the dataset. Revisit only if queries stop using `[$locale]` (e.g. `coalesce(select(...))`) or the website moves to TypeScript.

### 5.2 Vercel switch-over (manual, once)

The website project already builds from this repository; the Studio project builds from the old `centro-educativo-sbd-cms` repository (branch `master`). Until these settings change, a push of the merged `main` makes the website build fail (no Next.js app at the root), which is harmless: production keeps serving the last good deployment.

1. ~~Website project Root Directory `web`, push, Studio project reconnected~~ (done 2026-12-05). Remaining: steps 5 and 6.
1. Website project → Settings → Build and Deployment → Root Directory: `web` → Save.
1. Push the merged `main`. The website builds from `web/`.
1. Studio project → Settings → Git → disconnect `centro-educativo-sbd-cms`, connect `centro-educativo-sanity`; Production Branch: `main` (was `master`). Settings → Build and Deployment → Root Directory: `studio`. Keep the environment variable `SANITY_STUDIO_PREVIEW_URL`.
1. Studio project → Deployments → Redeploy the latest `main` commit (or push any change in `studio/`).
1. Check both production URLs, then a docs-only push: both projects should show the deployment as skipped/canceled.
1. Archive `centro-educativo-sbd-cms` on GitHub (Settings → Archive) and delete or keep the local clone (`../centro-educativo-sbd-cms`; its `backups/` were copied to `studio/backups/`).

## Step 6: Acció social and news (owner feedback, 2026-12-06)

Feedback: home order Qui som → Activitats educatives → **Acció social i vida comunitària** (intro + Classes de guitarra i trobades musicals, Grup de dones, Aprenentatge de llengües, Espais de pau i meditació, Festivals de famílies, Casals) → Missió i visió → Col·labora → Contacte. Most posts were these programmes rather than news. Owner's decisions: merge the two language posts into "Aprenentatge de llengües"; "Suport a l'estudi" and "Col·loquis" also go to Acció social; the agent writes the section intro; news gets both a menu link and a home block.

### 6.1 Studio

- New document type `socialAction` ("Acció social", `schemas/socialAction.ts`): like `activity` without `ages`; manual order (`orderRank`); route `/accio-social/:slug`.
- New block `socialActionGrid` (title, `intro` rich text, ordered `items` references).
- `post` is now "Notícia": `date` is required (defaults to now), ordered by date; `orderRank` removed. `postGrid` ("Notícies") has an optional `limit` (with a limit, the block links to `/noticies`).
- Menu accepts `menuLink` objects (text + link) besides pages.
- Studio list: Activitats educatives, Acció social, Notícies. Reserved page slugs: `accio-social`, `noticies`. Presentation routes for `/noticies` and `/accio-social` (helper `slugLocations`).

### 6.2 Website

- `/accio-social/[slug]` (shared `components/programme-page.js` with activities), `/noticies` (all news, newest first) and `/noticies/[slug]` (moved from `/posts/[slug]`).
- `next.config.js` redirects (308): the moved post slugs to their Acció social item, any other `/posts/:slug` to `/noticies/:slug`, `/posts` to `/noticies`.
- `components/sections/social-action-grid-section.js` (title and intro side by side, then 3-column cards); `post-grid-section.js` honours `limit`; news cards show the date; the menu renders `menuLink`s.
- Sitemap and `/api/revalidate` include `/accio-social/*`, `/noticies` and `/noticies/*`. The webhook filter in 1.3 now includes `socialAction`.

### 6.3 Content migration

Run on 2026-12-06 after the backup `studio/backups/production-20261206-2248.tar.gz`. `studio/migrations/newsAndSocialAction.ts` (run with `npx sanity exec … --with-user-token`, dry run by default, `-- --apply` to write; one transaction), after the code deploy:

- Copies the programme posts to `socialAction` documents with IDs `accio-social-<slug>` (Moments de pau → Espais de pau i meditació; Castellà + Conversa en català merged under two headings into Aprenentatge de llengües), deletes those posts.
- Creates **drafts** for Classes de guitarra i trobades musicals and Casals (editors complete and publish them; they appear on the website once published). The block's references are weak (`weak: true` in the schema), otherwise the home page could not be published while they are drafts.
- Gives the remaining post (volunteers call) a `date` and removes its `orderRank`.
- Home sections: Qui som, Activitats educatives, Acció social (new, with intro), Missió i visió, quote, Col·labora, Últimes notícies (`limit` 3, key `noticies`), Contacte.
- Menu: «Notícies» → `/noticies` on `siteSettings` and its unpublished draft.

Editor follow-ups: complete Guitarra and Casals; the Col·labora text still says «Segueix llegint a la propera secció…», which no longer fits the new order.

## Future features

- Schedules on activities: structured `schedule[]` (weekday, start/end time, place, age range) shown on cards and activity pages.
- Events: `event` type (dates, place, linked activity), a list on the home page and an `.ics` link.
- Volunteer/contact form: Next API route + transactional email provider, with spam protection; recipient email in `siteSettings`.
- Scheduled dataset backups: GitHub Action running `sanity dataset export` weekly, stored as an artifact or in private storage.
