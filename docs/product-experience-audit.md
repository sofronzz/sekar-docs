# Sekar UI Website — Product Experience Audit

- **Website repository**: `sekar-docs` (checked out locally as `sekar-preview`)
- **Library repository**: `sekar-ui` (checked out locally as `sekar-ui`)
- **Audit date**: 2026-12-27
- **Installed library version**: `@sofronzz/sekar-ui@1.4.0` (`package.json` dependency `^1.4.0`)
- **Library repo HEAD**: `v1.4.1` (tag exists; `CHANGELOG.md` lists 1.4.1; release snapshot in website still lists 1.4.0)
- **Published site**: https://sofronzz.github.io/sekar-docs/#/
- **Baseline checks**: `bun run typecheck` passes; `bun test` passes (47 tests / 5 files)

---

## 1. Scope Inspected

- Application shell and routing: `src/App.tsx`, `src/main.tsx`, `src/site/SiteLayout.tsx`, `.github/workflows/deploy.yml`, `vite.config.ts`
- Landing page and sections: `src/site/LandingPage.tsx`, `src/site/sections/*`
- Docs center: `src/site/docs/*`, `src/site/content.ts`, `src/i18n.tsx`
- Preview dashboard: `src/dashboard/Shell.tsx`, `src/views/*` (routes only; components not modified)
- Visual system: `tailwind.config.js`, `src/index.css`, `src/components/Scene.tsx`, `public/*`, `docs/screenshots/*`, `docs/logo/*`
- SEO/meta: `index.html`, `public/site.webmanifest`
- Automation: `package.json` scripts, `scripts/*.mjs`, tests
- Library source for claim verification: `sekar-ui/packages/{react,ui,icons,tokens}`, `sekar-ui/CHANGELOG.md`, `sekar-ui/size-limits.json`, installed `node_modules/@sofronzz/sekar-ui`

---

## 2. Existing Strengths

### 2.1 Architecture (keep this)
- Vite + React 18 + `react-router-dom` `HashRouter`; GitHub Pages-compatible with `base: "./"` and `.nojekyll`.
- Clean split: public site (`/`), docs (`/docs/*`), preview dashboard (`/preview/*`), with legacy redirects for old dashboard paths.
- Lazy-loaded `Shell`, `DocsComponents`, `DocsReleasesPage`, and `ComponentDetailPage`; shared loading fallbacks.
- Reusable bilingual content model: `Localized { id, en }` in `content.ts` + `messages` in `i18n.tsx`; language persisted in `localStorage`; `document.documentElement.lang` synced.
- Releases are fetched at build time into `src/generated/releases.json`, refreshed live from GitHub with `sessionStorage` cache and snapshot fallback (`src/lib/releases.ts`). Deterministic first render.
- Component API reference is generated from the installed package types (`scripts/generate-component-api.mjs` → `src/generated/component-api.json`), so props tables track the published `.d.ts`.
- Tests cover routing smoke tests, releases helpers, component API extraction, and all docs guides.

### 2.2 Visual identity (distinctive and worth amplifying)
- Consistent cream (`#FFF8EC`), ink (`#1B1530`), single purple accent (`#7C4DFF`), 10px radii everywhere, hard offset "pop" shadows (`.k-panel`, `shadow-pop-*`).
- Fredoka display + Plus Jakarta Sans body, bundled with the library.
- Full-color Javanese woman mascot (`SekarLogo`) and consistent boxy decorative language (`Scene`, `k-dots`, square blocks).
- This is not a generic SaaS look; it should be explained explicitly on the homepage (currently it is only visible, not articulated).

### 2.3 Existing docs capability (stronger than typical early OSS docs)
- 14 content sections: Introduction, Design Tokens, Theming, Icons, Rich Text Editor, DataTable, Next.js, Vite, Dark Mode, Localization, Accessibility, Composition, Migration, Troubleshooting.
- 54 documented components with live previews, usage code (`COMPONENT_USAGE`), interactive playground for 16 components, generated props, accessibility/responsive metadata, and detail pages (`/docs/components/:id`).
- Docs utilities: Copy Page, View as Markdown, "Open in AI" actions, prev/next pager, sidebar searchable component list, `DocsReleasesPage` from GitHub.
- Real preview app: 54 component demos, icons browser, theme playground, dashboard, transactions, users, products, analytics, settings, CMS (posts/editor/categories/media), mail templates, page gallery (auth/error/etc.).
- 11 real product screenshots in `docs/screenshots/` (dashboard, transactions, transaction detail, users, products, analytics, components, mail welcome, CMS posts, CMS editor, theme playground). `products.png` and `transaction-detail.png` are imported but not used in the landing gallery.

### 2.4 Automation
- `bun run build` regenerates component API and release snapshot before Vite build.
- CI on push to `main`: install → typecheck → test → build → deploy Pages.

---

## 3. UX Problems (Homepage & Navigation)

1. **Homepage does not tell the product story.** Current order is Hero → Features → ComponentShowcase → LivePreview → PreviewGallery → DocsTeaser → Donate. Missing: explicit design philosophy, use cases, developer experience summary, open-source section, and a proper install-focused final CTA. The last impression is a donation request (`Donate`), not "install this".
2. **Getting started is buried.** The install snippet appears in the hero (`InstallCommand`), but the "Quick start" section (`DocsTeaser`) sits below a 560px-tall iframe and a 9-card gallery. A visitor must scroll a long way before seeing how to use the library.
3. **Similar interactive content repeated without a clear progression.** `ComponentShowcase` (4 live panels), `LivePreview` (iframe), and `PreviewGallery` (screenshots) all demonstrate look-and-feel. Their roles are not clearly differentiated in headings/copy.
4. **Weak section rhythm/hierarchy.** Every landing section uses the same small eyebrow + h2 + paragraph pattern with `gap-8` between sections. There is little visual variation to signal "story" vs "product" vs "action".
5. **Missing CTAs requested by product positioning:**
   - No "Explore Components" secondary hero CTA (hero currently has Get Started → `/docs` and Open Dashboard Preview → `/preview`).
   - Primary CTA goes to `/docs` overview rather than `/docs/getting-started` (installation).
   - No CTA to live preview at the end of the page.
6. **Component showcase is narrow.** Only Buttons/Badges, Form controls, Progress/Timeline, Tabs. No live representative examples from charts, date/time, overlay (Dialog/Dropdown), data management (DataTable), or RichTextEditor—even though these are the strongest differentiators.
7. **Dark/system theme and localization/RTL are invisible on the landing page.** These are headline 1.4 capabilities, documented under `/docs/dark-mode` and `/docs/localization`, but absent from landing features. The Theme Playground (`/preview/theme`) only exposes accent/radius/font, not light/dark/system mode.
8. **Navigation gaps.** Navbar only offers Home, Docs, Preview, npm, GitHub. No direct Components/Releases link on desktop; mobile menu has the same limited items.
9. **Footer is incomplete and partly hardcoded English.** Footer columns include hardcoded labels ("Components", "Theming", "Releases", "Dashboard", "Transactions", "Analytics", "Links") even in Indonesian mode. It does not surface Dark Mode, Localization, Releases, Contributing, Issues, or License.
10. **Duplicate link targets in gallery cards.** Each gallery card has two links to the same route (image link + "Open live preview" button), producing tab-stop duplication and repeated identical accessible names across cards.
11. **Keyboard focus visibility is inconsistent on custom buttons.** `InstallCommand` copy button and `LivePreview` reload button use `focus-visible:outline-none` without a replacement ring. Footer links and some inline links also lack a visible focus ring. (Most Sekar components include `focus-visible:ring-2`.)
12. **Hardcoded UI strings break localization.** Examples: `SiteLayout` (`aria-label="Navigasi utama"`), Hero visual (`"Dashboard"`, `"Revenue"`, `"Transactions"`, `"Active users"`), `ComponentShowcase` headings/labels (`"Button & Badge"`, `"Form"`, `"Progress & Timeline"`, `"Tabs"`, `"Secondary"`, `"Outline"`, `"Ghost"`, `"Danger"`), `PreviewGallery` badge `"Live"`, `DocsComponents` breadcrumb/title `"Components"`, `DocsReleasesPage`/`SiteFooter` literal labels.
13. **Loading behavior is functional but bare.** Lazy routes show `ContentState`; iframe is lazy; no skeleton for the landing sections (not critical). Ensure above-the-fold renders without layout shift.
14. **Hero visual is good but static-looking.** Uses `MetricCard` and `Sparkline` plus hand-styled bars. It is real Sekar components; keep it, but make its "live dashboard preview built with Sekar UI" framing explicit.

---

## 4. Branding Weaknesses

- The design philosophy (cream + ink + purple, hard pop shadows, Fredoka/Plus Jakarta Sans, 10px radii, component consistency, mascot) is never explained in words. New visitors see a style but are not told it is intentional and systematic.
- Product voice is inconsistent: some copy is documentary ("Sekar UI adalah library UI admin dashboard React yang opinionated…"), some is marketing-ish, some is placeholder-like (`"Live, bukan screenshot"`). There is no single positioning statement.
- Mascot/logo assets are present (`public/logo.svg`, `public/favicon.svg`, `SekarLogo`) but the mascot is not used as a narrative brand element beyond the logo.
- Donation section is visually the final "product card", which makes the project feel like a paid/fundraising project rather than an installable OSS library.
- No social proof / community section is possible without fabricating metrics; focus instead on verifiable facts: MIT license, GitHub repo, releases, issues, contributions, 54 components, 68 icons, 171 `--k-*` tokens, tree-shaking numbers from 1.4.0 changelog.

---

## 5. Content Inconsistencies & Inaccuracies

Verified against the installed package (`node_modules/@sofronzz/sekar-ui@1.4.0`, `dist/tokens.css`, `dist/index.d.ts`) and library source.

| Location | Current claim | Verification | Issue |
| --- | --- | --- | --- |
| `content.ts` → `DOC_SECTIONS` `"tokens"` list | "color — palet light-only…" | `packages/tokens/src/semantic.tokens.json` has `light` + `dark`; `dist/tokens.css` contains `[data-sekar-theme="dark"]` and `prefers-color-scheme` system mode | **Outdated (pre-1.4).** Must describe light + dark semantic tokens. |
| `content.ts` → `DOC_SECTIONS` `"theming"` description | "Sekar light-only secara default…" | `SekarProvider` supports `mode: "light" \| "dark" \| "system"`; `data-sekar-theme`; `getThemeInitScript` | **Outdated.** Contradicts the separate `/docs/dark-mode` section. |
| `content.ts` → `"getting-started"` Package exports table | Lists only root, `styles.css`, `tailwind-preset` | `packages/ui/package.json` exports also `./tokens.css`, `./base.css`, `./utilities.css` | Incomplete. |
| `content.ts` → `DOC_SECTIONS` `"tokens"` | "radius — semua 10px (termasuk full)" | `primitives.tokens.json`: all radii incl. `full` are `10px` | Accurate. |
| `content.ts` → `"icons"` | "50+ ikon SVG custom" | `packages/icons/src/icons.tsx`: 69 exported functions including `SekarLogo` → **68 icons** | Safe but understated; can be stated as 60+ or 68 (verified). |
| `content.ts` → hero / features | "50+ ikon custom" | Same as above | Safe. |
| `DocsHome.tsx` stat | `ICON_COUNT = "50+"`; tokens `"200+"` | 68 icons; `dist/tokens.css` has **171 unique `--k-*` variables** | Icon count safe; **"200+" tokens is not supported by the published token CSS** (171 unique). Needs correction or softer wording. |
| `DocsHome.tsx` stat | Components `COMPONENT_DOCS.length` (54) | `COMPONENT_DOCS` = 54; `packages/react/src/components` = 54 directories | Accurate. |
| `content.ts` → getting-started callout | "Baru di 1.4.0" | Library repo HEAD is `v1.4.1`; `releases.json` snapshot only contains v1.4.0 (`fetchedAt 2026-12-27T06:14:34Z`) | Stale until snapshot is refreshed from GitHub (when v1.4.1 release exists publicly). Do not hardcode. |
| `index.html` description | "40+ komponen accessible, 60+ ikon SVG custom…" | 54 components, 68 icons | Understated/confusing; "accessible" as an absolute claim is not proven (project has axe tests, not certification). Reword to the requested positioning and factual phrasing. |
| `index.html` JSON-LD | `"url": "https://github.com/sofronz"` (publisher & author), `sameAs` includes `https://github.com/sofronz/sekar-ui` | Actual repo is `https://github.com/sofronzz/sekar-ui` | **Broken URL typo (missing `z`).** |
| `index.html` structured data | `WebSite` has no `url`; `SoftwareApplication` has no `url`/`softwareVersion` | — | SEO gap. |
| `index.html` OG/Twitter | `og:image` and `twitter:image` are `"./og-image.png"`; no `og:url`, no canonical | Social crawlers require absolute URLs | SEO gap. |
| `content.ts` → `"accessibility"` | "Semua komponen interaktif dapat dioperasikan penuh dengan keyboard…" | Library has axe + Playwright accessibility suites (1.3.0/1.4.0 changelog) and per-component notes, but no conformance certification | Keep as commitment, not certification; already worded as commitment, but be careful in marketing copy. |
| `content.ts` → `"nextjs"` | Minimal App Router example (CSS import in layout + client page) | `getThemeInitScript`, `SekarProvider`, `SekarLocaleProvider` are exported (`provider.tsx`, `localization`) | Missing provider/setup guidance for App Router. |
| `content.ts` → `"migration"` | Only 1.3.x → 1.4.x | `CHANGELOG.md` has 1.4.1 (React 19 inert fix) | Add 1.4.1 note when published. |
| `content.ts` → `"theming"` | Only CSS variables + `SekarProvider` accent example | Dark/system mode and `getThemeInitScript` exist | Theming guide needs light/dark/system and practical customization examples. |
| `docs` modules | Duplicated `localStorage` default `en`, `lang` attr | `readInitialLang` defaults `"en"`, matches `index.html lang="en"` | Accurate. |
| `releases.json` | Snapshot has 1.4.0 as latest stable; `v1.4.1` tag exists in library repo | GitHub release may not yet be published | Verify at build time; run `bun run releases:fetch` when available. |

---

## 6. Documentation Inconsistencies

1. **Theming vs Dark Mode overlap and contradiction.** `/docs/theming` says light-only; `/docs/dark-mode` documents `light | dark | system`, `data-sekar-theme`, `getThemeInitScript`, and `scope="local"`. Theming should become the canonical guide for tokens + modes + customization, with Dark Mode kept as a focused route (routes must be preserved) and cross-linked.
2. **Design Tokens section describes only light palette.** Needs dark semantic token examples and the current token architecture (light/dark/system; 171 unique variables verified).
3. **Getting Started doesn't include mode/locale setup or split CSS entries** (`tokens.css`, `base.css`, `utilities.css`) even though `/docs/vite` and `/docs/migration` mention split entries.
4. **Next.js guide lacks App Router "Providers" pattern.** `"use client"` entry is documented, but users still need `SekarProvider`, `ToastProvider`, `TooltipProvider`, `SekarLocaleProvider`, and `getThemeInitScript` in `app/layout.tsx` for theme/no-flash and RTL.
5. **Docs navigation is a single long "Panduan" group.** 13 guide entries (tokens through troubleshooting) under one group. Not broken, but difficult to scan; consider sub-grouping (Design, Integration, Quality) while keeping all `to` routes unchanged. (Open decision for approval.)
6. **DocsHome stats not all verified** (tokens `"200+"`, icons hardcoded `"50+"`).
7. **Component API reference reflects installed 1.4.0.** If `1.4.1` is published, bump dependency and regenerate; otherwise keep and note version.
8. **No documentation of `data-sekar-theme` combined with custom theme**: e.g., `SekarProvider theme={...} mode="dark"` interplay, `createSekarTheme({ accent, mode: "dark" })` (provider exposes mode context). Add verified examples from library docs/tests.
9. **RTL coverage is only a row in the localization table** ("dir otomatis RTL untuk ar/he/fa/ur"). Practical example (`dir` attr, `useSekarLocale`) exists; could add a short RTL usage section and note that authoring your own layout should respect `dir`.
10. **DocsHome section headings** include mixed English labels inside Indonesian UI (`Components`, `Releases` are fine as product nouns, but `Docs · Components` h1 is awkward).

---

## 7. SEO & Discoverability Opportunities

1. **Rewrite `<title>` and meta description** to the product positioning:
   - Title: `Sekar UI — React UI Library for Admin Dashboards`
   - Description: `Build modern admin dashboards with Sekar UI, an opinionated React component library with a consistent design system, customizable themes, and interactive component previews.` (exact copy may be tuned; keep bilingual intent in app copy, metadata in English as primary).
2. **Fix JSON-LD GitHub URL typo** (`sofronz` → `sofronzz`) and add `url`, `softwareVersion`, `downloadUrl`, `license`, `sameAs` npm/GitHub/Ko-fi correctly.
3. **Add absolute OG/Twitter metadata**:
   - `og:url` / canonical: `https://sofronzz.github.io/sekar-docs/`
   - `og:image` / `twitter:image`: `https://sofronzz.github.io/sekar-docs/og-image.png`
   - Note GitHub Pages compatibility: absolute URLs are safe because deployment URL is fixed project site; verify in meta check. Preserve `HashRouter` (do not switch to BrowserRouter).
4. **Add `public/robots.txt`** and **`public/sitemap.xml`** with the single real entry (`https://sofronzz.github.io/sekar-docs/`); HashRouter routes are fragments and not separately crawlable. Optionally add a brief note in docs/README about this limitation.
5. **Heading hierarchy**: landing currently h1 → h2 groups → h3 cards is good; ensure new sections keep one h1 and sequential h2/h3. Docs pages h1 → h2 → h3 are fine. Fix `DocsComponents` h1 to a localized descriptive title.
6. **Link text & accessible names**:
   - Component article links `"Lihat dokumentasi →"` / `"Coba di preview →"` repeat without object; add visually hidden component name or `aria-label` including component name.
   - Gallery cards: make thumbnail link `aria-hidden`/tabIndex=-1 or remove duplicate link; keep one primary link per card with descriptive name.
   - Footer links should have descriptive labels (e.g., "Design Tokens", "Dark Mode", "Localization").
7. **Open Graph locale**: keep `id_ID` with alternate `en_US`, or update dynamically when language switches (optional; meta is static and primary content is bilingual). At minimum add `og:locale:alternate` (already present).
8. **Images**: real screenshots have width/height; OG image is 1200×630 (verified). Add `og:image:secure_url` optional; ensure alt text is localized/descriptive.
9. **No fabricated claims**: avoid `"accessible"` in meta as an absolute; use "keyboard-friendly components, tested with axe" only where verifiable in docs.

---

## 8. Redundant Sections / Overlap

- `ComponentShowcase` vs `LivePreview`: both show live Sekar components on the landing page. **Keep both** but differentiate clearly:
  - ComponentShowcase = "what the building blocks look like" (curated interactive examples across categories).
  - LivePreview = "a complete product built with them" (full dashboard via iframe).
- `PreviewGallery` overlaps with `LivePreview` (screenshots of the same pages). Reframe gallery as **Use Cases** using the real screenshots, or keep a slimmed gallery mapped to use cases (analytics, CMS, transactions, user management, internal tools, admin panels) and avoid duplicating entire page thumbnails already visible in the iframe tabs.
- `DocsTeaser` and `DocsHome` quick start duplicate the same `QUICK_START_SNIPPET`. That is fine if DocsTeaser is positioned as Developer Experience on the landing page, and the code block stays identical (single source `QUICK_START_SNIPPET`).

---

## 9. Recommended Improvements (Ranked)

### P0 — Must fix (trust, accuracy, positioning)
1. Correct outdated light-only descriptions in `tokens` and `theming`; explain light/dark/system accurately and link `/docs/dark-mode`.
2. Fix `index.html` JSON-LD typo (`sofronz` → `sofronzz`), remove unsupported token/accessibility wording, and rewrite title/description/OG copy to the new positioning.
3. Add absolute canonical/OG URLs, `robots.txt`, `sitemap.xml`; preserve HashRouter and GitHub Pages base.
4. Add homepage narrative sections with verified claims:
   - Design Philosophy (cream/ink/purple, pop shadows, typography, 10px radii, consistency, mascot).
   - Product Differentiators (verified: 54 components, 68 icons, light/dark/system, localization en-US/id-ID + RTL, theme customization, DataTable capabilities, tree-shaking 30 kB button-only from 1.4.0 changelog).
   - Component Showcase expanded to representative categories (forms, navigation, overlay, data, date/time, feedback, charts, rich text editing) — live where possible.
   - Use Cases (reuse real screenshots/routes).
   - Developer Experience (install, single package, TypeScript, Tailwind preset, Next.js, docs, playground — all verified).
   - Open Source (MIT, GitHub, Releases, Issues, feature requests, Contributing, support/Ko-fi).
   - Final CTA (install command + Get Started + Explore Components + Live Preview).
5. Refresh releases snapshot (`bun run releases:fetch`) when v1.4.1 is available on GitHub; bump `@sofronzz/sekar-ui` only if 1.4.1 is confirmed published on npm; otherwise leave 1.4.0 and note latest tag.
6. Fix hardcoded Indonesian/English strings in shared components and footer; keep ID/EN equivalent.
7. Fix focus-visible rings on `InstallCommand` copy, `LivePreview` reload, footer links.

### P1 — UX & information architecture
8. Reorder landing sections to: Hero → Design Philosophy → Features/Differentiators → Component Showcase → Live Preview → Use Cases → Developer Experience → Open Source → Final CTA (Donate either folded into Open Source support or placed before Final CTA).
9. Hero: primary CTA Get Started (`/docs/getting-started`), secondary Explore Components (`/docs/components`), tertiary/link Live Preview (`/preview`), install command with copy feedback. Ensure all three requested CTAs are present without crowding mobile.
10. Keep `LivePreview` iframe; improve intro copy to state clearly "This dashboard is built with Sekar UI itself" and add live/iframe accessibility (title, fallback link).
11. Expand `ComponentShowcase` with 8 representative categories using real components; avoid adding heavy dependencies; keep interactive and avoid duplicating hero visuals.
12. Reframe `PreviewGallery` as Use Cases with the existing screenshots/routes (wire `products` and `transactionDetail` screenshots if useful); single link per card.
13. Improve docs sidebar grouping (Design: tokens/theming/dark-mode/icons; Data: datatable/rich-text-editor; Integration: nextjs/vite/localization; Quality: accessibility/composition/migration/troubleshooting) while preserving all existing routes.
14. Expand Next.js App Router guide: root layout CSS import, client `Providers` component (SekarProvider, ToastProvider, TooltipProvider, SekarLocaleProvider), `getThemeInitScript` no-flash, `suppressHydrationWarning`.
15. Add dark/system mode to Theme Playground (`/preview/theme`) if it can be done safely with existing library props (`SekarProvider mode`) and preserve existing behavior/tests. (Needs approval as it touches preview view.)
16. Update getting-started package exports table with split CSS entries and mode/locale quick notes.
17. Add Release note for 1.4.1 in migration/troubleshooting if snapshot updated; do not invent release content — use GitHub release body.

### P2 — Polish & discoverability
18. Improve docs home stats from verified values (components dynamic 54, icons 60+ or 68, tokens 170+, releases dynamic).
19. Fix `DocsHome` h1/labels and breadcrumb heading casing; improve localized link labels.
20. Add alt text and `aria-label` for descriptive links; fix duplicate tab stops in gallery.
21. Add tests: new landing sections render, ID/EN switch toggles key landing copy, CTA hrefs valid, SEO meta presence, docs claims updated (no "light-only" string), releases snapshot refresh test if relevant.
22. Verify SEO metadata and GitHub Pages deploy config in final validation.
23. Optionally add `og:image:alt` localized/updated; ensure OG image matches new positioning (image exists; only replace if needed and approved).
24. Keep motion minimal: existing `Scene` float animation respects reduced motion; avoid adding new animations beyond existing hover translate.

---

## 10. Constraints Check for Implementation

- Do not rebuild the app or replace routing architecture.
- Do not modify Sekar UI library unless a doc compatibility issue requires explicit approval (none needed for Phase 2–4 planned work; library sources are read-only reference).
- Preserve routes: `/`, `/docs`, `/docs/:sectionId`, `/docs/components`, `/docs/components/:componentId`, `/docs/releases`, `/preview/*` (dashboard, cms, mail, pages, components, theme, etc.).
- Preserve `HashRouter`, `base: "./"`, `.nojekyll`, GitHub Pages workflow.
- Preserve bilingual ID/EN parity for all new content.
- Reuse existing Sekar UI components/tokens and assets; no unnecessary dependencies.
- Do not claim certifications, performance metrics, or features not verified in the library source/package.
- Do not report validation as passed unless executed.

---

## 11. Verification Commands Available

- `bun run typecheck`
- `bun test`
- `bun run build` (regenerates component API + release snapshot; network failure falls back to existing snapshot)
- `bun run generate:api`
- `bun run releases:fetch`
- `bun run preview` (manual route/iframe/mobile checks; not run indefinitely)

---

## 12. Open Questions for Approval

1. **Landing section order**: proposed `Hero → Design Philosophy → Features (Differentiators) → Component Showcase → Live Preview → Use Cases → Developer Experience → Open Source → Support (Donate) → Final CTA`. Approve or adjust (e.g., merge Donate into Open Source and put Final CTA last).
2. **Docs sidebar grouping**: keep one "Panduan" group as-is, or split into sub-groups (Design / Data / Integration / Quality) while keeping routes unchanged?
3. **Theme Playground dark/system toggle**: include in scope (touches `src/views/ThemePlayground.tsx` in preview app) or defer to keep preview code untouched?
4. **Version bump**: allow bumping `@sofronzz/sekar-ui` to `^1.4.1` and regenerating snapshot if `1.4.1` is confirmed published on npm/GitHub; otherwise keep `1.4.0` and mention 1.4.1 is not yet in the published snapshot.
5. **Icons/tokens claims**: use exact verified counts (68 icons, 171 tokens) or conservative ranges ("60+ icons", "170+ tokens")?
