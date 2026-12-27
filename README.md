# Sekar UI — Documentation & Interactive Preview

The documentation and interactive preview website for **Sekar UI**, an opinionated React UI library for admin dashboards. This repo consumes the published [`@sofronzz/sekar-ui`](https://www.npmjs.com/package/@sofronzz/sekar-ui) package from npm and renders bilingual (Indonesian/English) docs, API references, release notes, and live component previews.

- **Live site:** https://sofronzz.github.io/sekar-docs/
- **Library repository:** https://github.com/sofronzz/sekar-ui
- **npm package:** https://www.npmjs.com/package/@sofronzz/sekar-ui

## Stack

- React 18 + TypeScript
- Vite (build & dev server)
- Bun (package manager, test runner, script runner)
- Tailwind CSS (+ `tailwindcss-animate`)
- `react-router-dom` v7 with `HashRouter` (static-host friendly routing on GitHub Pages)

## Local development

```bash
bun install
bun run dev
```

Prerequisites: Bun and Node.js 22 (the CI workflow uses Bun `1.4.4` and Node 22).

## Scripts

All scripts are defined in `package.json`:

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite` | Start the Vite dev server. |
| `build` | `node scripts/generate-component-api.mjs && node scripts/fetch-releases.mjs && node scripts/sync-sekar-version.mjs --index && vite build` | Regenerate the component API JSON, refresh the release snapshot, sync `softwareVersion` in `index.html` to the installed package version, then build to `dist/`. |
| `preview` | `vite preview` | Serve the production build locally. |
| `test` | `bun test` | Run the test suite (Happy DOM preloaded via `bunfig.toml`). |
| `typecheck` | `tsc -p tsconfig.json --noEmit` | Type-check without emitting. |
| `generate:api` | `node scripts/generate-component-api.mjs` | Regenerate `src/generated/component-api.json`. |
| `releases:fetch` | `node scripts/fetch-releases.mjs` | Fetch GitHub Releases and write `src/generated/releases.json`. |
| `releases:sync-package` | `node scripts/sync-sekar-version.mjs` | Update the `@sofronzz/sekar-ui` dependency range in `package.json` to the latest stable GitHub release. Run manually, then `bun install`. |

### Version sync helper

`scripts/sync-sekar-version.mjs` has two modes:

- `--index` (used by `build`): reads the installed `@sofronzz/sekar-ui` version from `node_modules/@sofronzz/sekar-ui/package.json` (falling back to the dependency range in `package.json`) and rewrites the `"softwareVersion"` value in `index.html` in place. Idempotent and offline; no dependencies beyond Node builtins.
- no flag (used by `releases:sync-package`): syncs the `package.json` dependency range to the latest stable GitHub release.

## Generated files (do not hand-edit)

- `src/generated/component-api.json` — generated from the installed package's `dist/index.d.ts` by `scripts/generate-component-api.mjs`. Powers props tables, variants, and sizes in the API reference; keeps docs aligned with the published types.
- `src/generated/releases.json` — release snapshot fetched from GitHub Releases by `scripts/fetch-releases.mjs`. Refresh only when a new release exists. If the fetch fails (offline/rate limit) and a snapshot already exists, the script logs a warning and exits 0 so the build still succeeds.

## Deployment

Deployed to **GitHub Pages** by `.github/workflows/deploy.yml`:

- Triggered on pushes to `main` and via `workflow_dispatch`.
- Build job: checkout, Bun `1.4.4` + Node 22, cached `bun install --frozen-lockfile`, then `bun run typecheck`, `bun test`, and `bun run build`.
- Uploads `dist/` with `actions/upload-pages-artifact@v3` and deploys via `actions/deploy-pages@v4` in a separate `deploy` job (Pages permissions + concurrency group `pages`).

## Project structure

```
sekar-preview/
├─ index.html               # HTML shell, SEO meta, Open Graph, JSON-LD (softwareVersion synced at build)
├─ public/                  # Static assets: logos, favicon, og-image, manifest, robots.txt, sitemap.xml
├─ scripts/
│  ├─ generate-component-api.mjs   # @sofronzz/sekar-ui/dist/index.d.ts -> src/generated/component-api.json
│  ├─ fetch-releases.mjs           # GitHub Releases -> src/generated/releases.json
│  ├─ sync-sekar-version.mjs       # Sync package.json range / index.html softwareVersion
│  └─ capture-screenshots.mjs      # Utility to capture preview screenshots
├─ src/
│  ├─ site/                 # Landing page, docs layout/pages, content & sections
│  │  ├─ content.ts         # Bilingual static content (Localized { id, en })
│  │  └─ docs/              # Docs pages, sidebar, markdown rendering, API/release views
│  ├─ views/                # Interactive dashboard/CMS/theme/component previews
│  ├─ components/, data/, lib/, dashboard/, generated/
│  ├─ i18n.tsx              # Language provider & message keys
│  └─ main.tsx, App.tsx     # Entry point & routing (HashRouter)
├─ test/setup.ts            # Test bootstrap (Happy DOM)
├─ .github/workflows/deploy.yml
└─ docs/                    # Internal product/audit notes (not part of the site build)
```

## Authoring documentation

Docs content is bilingual. Static content lives in `src/site/content.ts` using the `Localized` shape:

```ts
export interface Localized {
  id: string;
  en: string;
}
```

Use the local `L(id, en)` helper to author entries for both languages. UI chrome strings use keys defined in `src/i18n.tsx` and are consumed via the `useLanguage()` hook; add new keys to `messages` so `MessageKey` stays accurate.

## License

MIT — see [LICENSE](./LICENSE).
