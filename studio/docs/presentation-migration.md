# Presentation migration checklist

## Current status

The Studio v6 deployment includes Presentation and document-to-route mapping. The Next.js frontend (now `web/` in this repository) still uses the legacy preview flow, so Presentation will not work until the frontend changes below are deployed.

Studio configuration:

- Preview origin: `SANITY_STUDIO_PREVIEW_URL`, defaulting to `http://localhost:3000`
- Enable draft mode: `GET /api/draft-mode/enable`
- Disable draft mode: `GET /api/draft-mode/disable`
- Post routes: `/posts/:slug`
- Activity routes: `/activitats/:slug`
- Home page: `/`

The old shared `SANITY_PREVIEW_SECRET` was nonfunctional and is not used by the new Studio. Presentation generates short-lived signed secrets; do not put a replacement secret in `SANITY_STUDIO_*` variables.

## 1. Update the frontend dependencies

In the frontend (`web/`):

```bash
npm install @sanity/visual-editing @sanity/react-loader @sanity/preview-url-secret styled-components
```

The frontend already uses `@sanity/client` directly, so the larger `next-sanity` integration is not required. Follow Sanity's [Next.js Pages Router guide](https://www.sanity.io/docs/visual-editing/visual-editing-with-next-js-pages-router), not the App Router guide.

## 2. Configure environment variables

Frontend:

- Keep `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`.
- Keep the server-only `SANITY_API_TOKEN` with Viewer/read access to drafts.
- Add `NEXT_PUBLIC_SANITY_STUDIO_URL` with the deployed Studio URL.
- Remove `SANITY_PREVIEW_SECRET` only after the new flow is verified.

Studio deployment (Vercel):

```text
SANITY_STUDIO_PREVIEW_URL=https://<frontend-production-origin>
```

For local development, leave it as `http://localhost:3000`. Use the actual site origin without a path or trailing slash.

## 3. Replace the legacy preview endpoints

Add `pages/api/draft-mode/enable.js`:

- Accept GET only.
- Call `validatePreviewUrl()` with the server-only Sanity client and `req.url`.
- Return 401 for an invalid/expired signature.
- On success, call `res.setDraftMode({enable: true})` and redirect to the validated `redirectTo` (default `/`).

Add `pages/api/draft-mode/disable.js`:

- Accept GET only.
- Call `res.setDraftMode({enable: false})`.
- Redirect to `/`.

The existing `pages/api/preview.js` and `pages/api/exit-preview.js` use incompatible `secret`/`slug` parameters and cannot be reused by only changing their paths.

## 4. Enable draft content and Visual Editing

Update the frontend's Sanity fetching and rendering:

- Configure stega with `NEXT_PUBLIC_SANITY_STUDIO_URL` for draft renders.
- Continue using `perspective: 'published'` and no token for normal published requests.
- In draft mode, use the server-only token, `perspective: 'drafts'`, `useCdn: false`, and stega.
- Add a dynamically imported Visual Editing wrapper in `pages/_app.js`, rendered only when `pageProps.draftMode` is true. The existing pages already pass `draftMode`.
- Use `VisualEditing` from `@sanity/visual-editing/next-pages-router`.
- Add a disable-draft link shown only outside the Presentation iframe.

For seamless live updates, migrate the home, post, and activity pages from direct `client.fetch()` calls to `@sanity/react-loader`:

- Configure `loadQuery`/`setServerClient` for `getStaticProps`.
- Pass the returned `initial` data to `useQuery` in each page component.
- Enable `useLiveMode` in the preview-only wrapper.
- Keep the existing GROQ projections and ISR `revalidate` behavior for published pages.

Without loaders, draft mode can still render, but updates require a refresh rather than updating seamlessly.

## 5. Allow the two applications to communicate

- Add the frontend origin to the Sanity project's CORS settings.
- Do not add `X-Frame-Options: DENY` or a CSP `frame-ancestors` rule that blocks the Studio origin. The current frontend does not set either.
- If Vercel Deployment Protection is enabled, configure Sanity's Vercel protection bypass.
- Keep API tokens server-only; never rename them to `NEXT_PUBLIC_*` or `SANITY_STUDIO_*`.

## 6. Verify before removing legacy code

Local:

1. Start the frontend on port 3000 and the Studio on port 3333.
2. Open Presentation and confirm draft mode activates.
3. Edit a post, activity, and home-page field; verify their mapped routes and draft content.
4. Verify click-to-edit overlays, navigation sync, live updates, and disable-draft behavior.

Production:

1. Deploy the frontend changes and required frontend environment variables.
2. Set the Studio's production `SANITY_STUDIO_PREVIEW_URL` and redeploy the Studio if the value changed.
3. Repeat the same checks from the deployed Studio.

After verification, remove the frontend's legacy `pages/api/preview.js`, `pages/api/exit-preview.js`, `resolveProductionUrl.js`, and `SANITY_PREVIEW_SECRET` documentation/configuration.
