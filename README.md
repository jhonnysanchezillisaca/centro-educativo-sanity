# Institut Bahá'í: website and Studio

Bilingual (Catalan/Spanish) website for the Institut Bahá'í per a la Capacitació i Desenvolupament Comunitari in Sabadell, with the Sanity Studio its editors use.

| Directory | What                                     | Docs                                   |
| --------- | ---------------------------------------- | -------------------------------------- |
| `web/`    | Website, Next.js 16 (Pages Router)       | [`web/README.md`](web/README.md)       |
| `studio/` | Sanity Studio v6 for editing the content | [`studio/README.md`](studio/README.md) |
| `docs/`   | Improvement roadmap                      | [`docs/roadmap.md`](docs/roadmap.md)   |

## Quick start

```bash
nvm use               # Node 24
npm run install:all   # installs web/ and studio/ separately
cp web/.env.local.example web/.env.local   # then fill it in
npm run dev:web       # http://localhost:3000
npm run dev:studio    # http://localhost:3333
npm run check         # lint, format check and build both apps
```

## Deployment

Every push to `main` deploys both Vercel projects (website from `web/`, Studio from `studio/`). A project is skipped when its directory did not change since its last successful deployment.
