# Sekar UI — Product Experience Implementation Plan (v2)

- **Based on**: `docs/product-experience-audit.md`
- **Status**: Approved and implemented (2026-12-27). See "Implementation Verification" at the end of this document.
- **Goal**: Turn the existing site into a mature open-source product website while preserving architecture, routes, visual identity, localization, and GitHub Pages deployment.

---

## 1. Ringkasan & Pendekatan Teknis

### Positioning
Use a stronger version of the suggested copy, kept factual:

> **Headline**: Build better admin interfaces. Without building everything from scratch.
>
> **Supporting**: Sekar UI is a React UI library built for modern admin dashboards. Reusable components, design tokens, custom icons, data tables, charts, and complete dashboard patterns work together in one consistent design system.

Indonesian equivalent will mirror this tone (not word-for-word), since the site is bilingual.

### Approach
- **Additive, not a rewrite.** Keep `HashRouter`, `/preview/*` dashboard, `/docs/*` content engine, `content.ts` + `i18n.tsx`, `SiteLayout`, `Scene`, and all existing components/design tokens.
- **Compose homepage from small section components** under `src/site/sections/`, reusing the existing `k-panel` / `k-panel-alt` / eyebrow / h2 visual grammar.
- **Single source of truth for facts**: counts and version derive from `COMPONENT_DOCS`, `releases.ts`, and verified package data where possible; avoid new hardcoded counters.
- **Docs accuracy first**: fix light-only wording, expand theming/Next.js/mode/locale guidance, and keep API reference generated from the installed package types.
- **No new dependencies.** Use only existing Sekar UI components/icons and React Router.
- **SEO without breaking GitHub Pages**: static meta in `index.html`, absolute canonical/OG URLs for the fixed Pages site, `robots.txt` + `sitemap.xml` in `public/`. HashRouter limitation documented, not worked around with a router swap.
- **Minimal motion**: reuse existing hover states/pop shadows; no new animation libraries, gradients, glassmorphism, or floating clutter.

### Trade-offs
- Keeping the existing iframe `LivePreview` preserves real interactivity but costs scroll length; we shorten the page by moving the gallery into a focused Use Cases section and placing Developer Experience earlier.
- Keeping `Donate` as its own section vs merging into Open Source: recommended merge visually into "Open Source & Support" so the page ends with an install CTA (still exposing the Ko-fi link). Can revert if the owner prefers a dedicated Donate section.
- Do not refresh the release snapshot from a possibly unpublished tag: only run `releases:fetch` / bump dependency after verifying 1.4.1 exists on GitHub Releases/npm.

---

## 2. Daftar File Terdampak

### 2.1 Baru (landing sections & docs)

| File | Responsibility |
| --- | --- |
| `src/site/sections/DesignPhilosophy.tsx` | Cream/ink/purple story, pop shadows, Fredoka + Plus Jakarta Sans, 10px radii, consistency, mascot. Uses color/token swatches with Sekar primitives. |
| `src/site/sections/Differentiators.tsx` | Curated capability cards (not 6+ repeated cards): component ecosystem, DataTable, theme modes + customization, localization/RTL, custom SVG icons, live playground. Verified claims only. |
| `src/site/sections/UseCases.tsx` | Analytics, CMS, transaction management, user management, internal tools, admin panels — driven by `GALLERY`/real screenshots and preview routes. |
| `src/site/sections/DeveloperExperience.tsx` | Install steps, single package exports, TypeScript, Tailwind preset, Next.js, docs, playground. Reuses `QUICK_START_SNIPPET` + `InstallCommand`. |
| `src/site/sections/OpenSource.tsx` | MIT license, GitHub repo, Releases, Issues, feature requests, Contributing, support (Ko-fi) — combines current `Donate` benefits/CTA; keeps `id="donate"` anchor for compatibility. |
| `src/site/sections/FinalCta.tsx` | Strong install-focused closing block: install command, Get Started, Explore Components, Live Preview. |
| `public/robots.txt` | Allow all crawlers; point to sitemap. |
| `public/sitemap.xml` | Single canonical URL for the HashRouter site. |
| `docs/product-content-review.md` | Claim-by-claim verification against library source/package (deliverable). |
| `docs/product-experience-audit.md` | Audit (done). |
| `docs/product-experience-plan.md` | This plan. |

### 2.2 Diubah

| File | Changes |
| --- | --- |
| `src/site/LandingPage.tsx` | New section order: Hero → DesignPhilosophy → Differentiators → ComponentShowcase → LivePreview → UseCases → DeveloperExperience → OpenSource (support) → FinalCta. Keep `Donate` file/component if reused or remove import and reuse content in OpenSource. |
| `src/site/sections/Hero.tsx` | Copy per new positioning; primary CTA → `/docs/getting-started`; secondary "Explore Components" → `/docs/components`; link to `/preview`; keep `InstallCommand`; make "built with Sekar UI" framing explicit; localize visual labels. |
| `src/site/sections/Features.tsx` | Either replace with `Differentiators` or update content/icon set to verified capabilities (remove generic "accessible" absolute claim; add dark/system, localization/RTL, tree-shaking from 1.4 changelog; keep card count restrained, e.g. 6). |
| `src/site/sections/ComponentShowcase.tsx` | Expand to 8 representative categories: form controls, navigation/breadcrumbs, overlays (Dialog/Dropdown/Popover), data management (DataTable or compact demo), date/time (DateCalendar/DateInput), feedback (Alert/Toast/Progress/Timeline), charts (Sparkline/Bar or Chart), rich text editing (RichTextEditor preview). Interactive where cheap; avoid duplicating hero. |
| `src/site/sections/LivePreview.tsx` | Copy clarifying "this dashboard is built with Sekar UI itself"; fix reload button focus ring; optional small a11y fallback link. Keep iframe tabs/routes. |
| `src/site/sections/PreviewGallery.tsx` → reframed | Convert/rename usage into `UseCases`; single link per card; wire `products` and `transactionDetail` screenshots; keep `GALLERY` data updated. |
| `src/site/sections/DocsTeaser.tsx` | Either fold into `DeveloperExperience` (reusing `QUICK_START_SNIPPET`) or keep with updated copy; avoid duplicate quick start on the landing page. |
| `src/site/sections/Donate.tsx` | Fold into `OpenSource` support block or keep as support sub-section; keep Ko-fi URL and `id="donate"`. |
| `src/site/SiteLayout.tsx` | Localize all labels; expand footer columns (Docs: Introduction, Components, Design Tokens, Theming, Dark Mode, Localization, Releases; Preview: Dashboard, Transactions, Analytics, CMS; Project: GitHub, Releases, Issues, Contributing, npm, Support). Add `aria-label`s and focus rings; add nav links for Components/Releases if space allows (desktop + mobile). |
| `src/site/components/InstallCommand.tsx` | Add `focus-visible:ring-2 focus-visible:ring-accent-strong`; optional `role="status"`/`aria-live` for "Copied!" feedback. |
| `src/site/content.ts` | New/reworked bilingual landing content objects; fix `tokens`/`theming` descriptions; add split CSS exports; update `getting-started` callout logic stays dynamic; remove/avoid hardcoded light-only statements; extend `UI` labels (i18n split between `content.ts` and `i18n.tsx` kept: marketing copy in content.ts, app/dashboard messages in i18n.tsx). |
| `src/i18n.tsx` | Add any new labels needed by shared components/landing (or move new landing copy into `content.ts` `Localized` to avoid duplication). Ensure ID/EN parity. |
| `src/site/docs/DocsHome.tsx` | Fix `ICON_COUNT` claim (60+ or exact verified), tokens stat (170+ verified, not 200+), h1/labels; maybe add link to Dark Mode/Localization topics (already generated from `DOC_SECTIONS`). |
| `src/site/docs/*` & component detail | Improve link accessible names (include component name), fix hardcoded "Components" breadcrumb/labels, keep routes. |
| `src/site/docs/componentDocsMeta.ts` | Only if review finds overclaims; keep commitment-style accessibility text (no certification claims). |
| `src/views/ThemePlayground.tsx` | **Approval-gated**: add light/dark/system mode control using `SekarProvider mode`, update generated snippet, keep existing accent/radius/font behavior + i18n labels. |
| `index.html` | New title/description; absolute `og:url`, canonical, `og:image`/`twitter:image`; fix `sofronz` → `sofronzz`; add `softwareVersion`/`url`; remove unverified claims ("40+", "accessible") and align with verified positioning. |
| `public/site.webmanifest` | Update description to match positioning; verify name/short_name. |
| `src/site/docs/componentDocs.test.tsx`, `src/App.smoke.test.tsx` | Update/add tests for new landing sections, i18n switch, CTA hrefs, docs claim fixes, SEO meta strings where feasible. |
| `docs/product-content-review.md` | Claim → source → verdict → planned change (deliverable). |
| `package.json` | Only if version bump approved (`^1.4.1`) after confirming npm publish; no new runtime deps. |

### 2.3 Explicitly untouched
- `src/views/*` dashboard views (except approval-gated Theme Playground), `src/dashboard/Shell.tsx` routes, `src/data/*`.
- `sekar-ui` library sources (read-only reference).
- Routing structure/hash paths, `vite.config.ts` base, `.github/workflows/deploy.yml` (unless a docs-only CI note is needed).

---

## 3. Langkah Eksekusi Detail (Bernomor)

### Step 0 — Pre-flight (no code)
1. Confirm open questions (section order, sidebar grouping, Theme Playground scope, version bump, count wording).
2. If approved, verify package availability:
   - `npm view @sofronzz/sekar-ui version` (network may require permission).
   - If `1.4.1` is published, bump `package.json` to `^1.4.1`, run `bun install`, `bun run generate:api`, `bun run releases:fetch`.
   - If not, keep `1.4.0`; run `bun run releases:fetch` only if GitHub Releases contains 1.4.1, otherwise leave snapshot and avoid stale manual highlights.
3. Run baseline `bun run typecheck && bun test` (already green).

### Step 1 — Fix documentation accuracy (highest trust impact)
1. `src/site/content.ts`:
   - Update `tokens` description: "light + dark semantic palettes; dark mode overrides semantic color tokens; `--k-*` variables stay the same".
   - Replace light-only list item with accurate note about light/dark token sets and mention `data-sekar-theme="dark" | "system"`.
   - Update `theming` description and content: default light; supports light/dark/system via `SekarProvider mode` or `data-sekar-theme`; customization via CSS variables and `SekarProvider theme`; practical examples:
     - Override accent + radius via CSS variables.
     - `createSekarTheme({ accent })` / explicit theme keys.
     - `SekarProvider mode="system"` with `getThemeInitScript` for SSR.
     - Cross-link `/docs/dark-mode`.
   - Update `getting-started` package exports table to include `tokens.css`, `base.css`, `utilities.css`, and add a short "Providers" checklist (SekarProvider optional for themes/mode, ToastProvider, TooltipProvider, SekarLocaleProvider optional).
   - Verify radius claim remains accurate.
2. `src/site/content.ts` → `nextjs` guide:
   - Expand App Router steps: import `styles.css` in `app/layout.tsx`; server layout + client `Providers` component wrapping `SekarProvider`, `ToastProvider`, `TooltipProvider`, `SekarLocaleProvider` (from library exports); `getThemeInitScript` in `<head>` + `suppressHydrationWarning` on `<html>`; use `"use client"` in interactive components (package entry already has `"use client"`; avoid redundant instructions that contradict).
   - Verify every import name exists in installed `dist/index.d.ts` before writing.
3. `src/site/content.ts` → `migration`: add 1.4.1 note only if source confirms (React 19 `inert` fix from `CHANGELOG.md`); otherwise leave and mention in review.
4. `src/site/docs/DocsHome.tsx`: replace `"200+"` tokens with verified `"170+"` (or compute/derive) and icon claim with verified number (68 icons → display "60+" or "68"); keep component count dynamic.
5. Ensure no remaining "light-only" strings in docs/landing (`grep`).

### Step 2 — SEO & meta
1. Rewrite `index.html` title/description/keywords/OG/Twitter to positioning; keep bilingual meta intent minimal (English metadata is fine; `og:locale` id_ID + en_US).
2. Add absolute URLs: canonical, `og:url`, `og:image`, `twitter:image` (`https://sofronzz.github.io/sekar-docs/...`), `og:image:alt`.
3. Fix JSON-LD URLs (`sofronzz`), add `url`, `softwareVersion`, `downloadUrl`, `issueTracker`? (only schema-supported fields), `license` remains MIT.
4. Create `public/robots.txt` with `Sitemap: https://sofronzz.github.io/sekar-docs/sitemap.xml`.
5. Create `public/sitemap.xml` with root URL.
6. Verify `base: "./"` doesn't alter static `public/` asset URLs; assets referenced from `/` become relative when built (check `dist/index.html` after build for `./og-image.png` etc. and confirm absolute meta URLs remain intact).

### Step 3 — Landing information architecture
1. Update `LandingPage.tsx` section order per approved plan.
2. **Hero** (`Hero.tsx`):
   - New headline/supporting description in `content.ts` (`HERO`).
   - Primary CTA: Get Started → `/docs/getting-started`; secondary: Explore Components → `/docs/components`; tertiary: Live Preview → `/preview` (or button-like link). Keep install command + copy.
   - Localize visual labels via `Localized` values (e.g., `HERO.visualDashboard`, `visualRevenue`, `visualTransactions`, `visualUsers`).
   - Keep existing MetricCard/Sparkline visual; no stock imagery.
3. **Design Philosophy** (`DesignPhilosophy.tsx`):
   - Explain cream + ink + purple, hard pop shadows, Fredoka display + Plus Jakarta Sans, 10px radii + spacing, component consistency, Sekar mascot.
   - Show real swatches/typography/shadow samples using existing tokens/components; not decorative AI visuals.
4. **Differentiators** (`Differentiators.tsx` or rework `Features.tsx`):
   - 6 cards max with verified claims (see content review): complete admin component ecosystem (54 components), advanced DataTable (sorting/filtering/selection/pagination, controlled & server-side, multi-sort/column visibility/virtualization since 1.4), theme customization + light/dark/system, localization en-US/id-ID + RTL, custom SVG icons, interactive playground/docs. Optional tree-shaking mention in DevEx/differentiator footnote citing 1.4.0 changelog (~30 kB button-only; verified in changelog/size limits).
   - Avoid generic "accessible" certification claims; phrase as "keyboard & ARIA patterns, axe-tested" only where docs already claim commitment.
5. **Component Showcase** (`ComponentShowcase.tsx`):
   - Extend to 8 compact live cards with a responsive grid. Candidate components (verify imports exist in installed package):
     - Form: `Input`, `Label`, `SearchField`, `Switch`, `Select` or `Checkbox`.
     - Navigation: `Tabs`, `Breadcrumb`, `NavigationItem` or `Pagination`.
     - Overlay: `Button` + `Dialog` or `DropdownMenu` (e.g., "Open dialog" interactive demo) — use local state.
     - Data: `DataTable` with 3–4 rows OR `Badge`/`Pagination` compact — DataTable demo may be visually heavy; decide based on layout, keep simple columns.
     - Date/time: `DateInput` or `DateCalendar` (read-only/month preview) / `TimeInput`.
     - Feedback: `Alert`, `Progress`, `Timeline`.
     - Charts: `Sparkline`/`LineChart`/`BarChart` (check exports) or `MetricCard` + sparkline; avoid duplicating hero.
     - Rich text: `RichTextEditor` read-only-ish compact instance or preview card with formatted content `k-prose`.
   - Keep all labels bilingual and interactive states keyboard-accessible; avoid duplicated visuals with hero.
6. **Live Preview** (`LivePreview.tsx`):
   - Improve eyebrow/title/subtitle to explain dashboard is built with Sekar UI itself; keep tabs/iframe/reload.
   - Fix reload button focus ring; keep `loading="lazy"`; ensure iframe `title` localized.
7. **Use Cases** (`UseCases.tsx` replacing `PreviewGallery`):
   - Map use cases to real preview routes/screenshots: Analytics dashboards, CMS applications, Transaction management, User management, Internal business apps, Admin panels.
   - Use existing screenshots (`dashboard`, `analytics`, `cms-posts`, `cms-editor`, `transactions`, `users`, `products`, `transaction-detail`, `mail-welcome`, `components`, `theme-playground`).
   - One link per card with descriptive label/aria-label; no duplicate tab stops.
   - Optionally limit to 6 cards to avoid repeating everything; link "See all preview pages" → `/preview`.
8. **Developer Experience** (`DeveloperExperience.tsx`):
   - Install command + quick start snippet, package exports summary, TypeScript, Tailwind preset, Next.js, docs, interactive playground.
   - Link to `/docs/getting-started`, `/docs/components`, `/preview/components/button` (or similar verified route).
   - Reuse `InstallCommand` and `QUICK_START_SNIPPET`; avoid duplicating `DocsTeaser` if removed.
9. **Open Source & Support** (`OpenSource.tsx`, folding `Donate`):
   - MIT License, GitHub repository, Releases, Issues, feature requests link (GitHub issues), Contributing (`https://github.com/sofronzz/sekar-ui/blob/main/CONTRIBUTING.md` — verify file exists, it does), Ko-fi support.
   - Show verified version from `useLatestVersion()`.
   - Keep `id="donate"` on support block for legacy anchors.
10. **Final CTA** (`FinalCta.tsx`):
    - Headline + install command copy + buttons Get Started / Explore Components / Live Preview.
11. Remove old `DocsTeaser`/`Donate` from `LandingPage` only after their content is represented (or keep `DocsTeaser` if not redundant).
12. Ensure consistent section spacing/transitions: use existing `flex flex-col gap-8` or refined spacing; no new animations.

### Step 4 — Navigation, footer, localization, accessibility
1. `SiteLayout.tsx`:
   - Move all literal labels into bilingual `Localized` or i18n messages.
   - Footer columns: Docs, Preview, Project (GitHub/Releases/Issues/Contributing/npm/Support). Add focus-visible rings to all links and buttons.
   - Navbar: add "Components" (`/docs/components`) and maybe "Releases" (`/docs/releases`) to desktop nav; ensure mobile menu includes the same. Keep brand/logo/version badge/language switch.
2. Fix hardcoded strings in `Hero`, `ComponentShowcase`, `PreviewGallery/UseCases`, `DocsComponents` breadcrumb/h1, `DocsReleasesPage` (already mostly translated), etc.
3. Focus-visible fixes on `InstallCommand` copy button, `LivePreview` reload, footer links, gallery/section links.
4. Descriptive link text: component article "Read docs"/"Try in preview" get `aria-label` including component name; UseCase cards one link; DocsPager fine.
5. Confirm `LanguageSwitch` behavior remains; ID/EN content pairs complete.

### Step 5 — Docs navigation & component pages
1. Keep `DOC_NAV` order but consider grouping (approval-gated): `start` (Overview, Introduction), `design` (Tokens, Theming, Dark Mode, Icons), `data` (DataTable, Rich Text Editor), `integration` (Next.js, Vite, Localization), `quality` (Accessibility, Composition, Migration, Troubleshooting), `reference` (Releases, Components). All existing `to` paths unchanged; pager order updates accordingly.
2. `DocsComponents.tsx`: localize breadcrumb/title (e.g., `t("nav.docs") · Components` or proper sentence), ensure links have per-component accessible names.
3. `ComponentDetailPage.tsx`: ensure generated props reflect installed version (2.1 script already); add "Also accepts" etc. unchanged.
4. Verify `DocsHome` topics list picks up changed descriptions and new labels; fix stats.
5. Ensure `DocsReleasesPage` and release fallback continue working; no route changes.

### Step 6 — Optional: Theme Playground mode control (approval-gated)
1. Add `mode` state (`"light" | "dark" | "system"`) in `ThemePlayground.tsx`, pass `mode` to `SekarProvider`, reflect `mode` in generated snippet.
2. Add localized labels in `i18n.tsx` (`theme.mode`, `theme.mode.light/dark/system`).
3. Keep existing accent/radius/font/reset behavior unchanged; ensure nested `SekarProvider` doesn't leak mode globally outside preview (it sets `data-sekar-theme` on document root—verify behavior and scope; if it affects global document while inside preview Shell, acceptable for preview, but test theme test route; use `scope` if needed).

### Step 7 — Tests & validation
1. Update/add tests:
   - Landing smoke test: new sections exist (headings for Design Philosophy, Developer Experience, Open Source, Final CTA).
   - Hero CTA hrefs: `/docs/getting-started`, `/docs/components`, `/preview`.
   - Install copy interaction still works (existing component behavior; add focused test if practical with clipboard mock).
   - Language switch toggles at least one landing heading/copy ID ↔ EN (test `localStorage`/switch).
   - Docs claim regression tests: `tokens`/`theming` content no longer contains "light-only" in EN (`light-only`) and mentions dark/system.
   - Releases smoke test remains (1.3.0 text expectation may need to accept latest snapshot; verify after snapshot refresh).
   - Use Case links have single link per article / no duplicate? Reasonable to check route links exist.
   - SEO meta: a simple script/test (or manual check) verifying title, canonical, absolute OG image, JSON-LD valid JSON, no `sofronz` typo.
2. Run:
   - `bun run typecheck`
   - `bun test`
   - `bun run build`
   - Inspect `dist/index.html` for meta/canonical/og absolute and asset paths.
   - `grep` for stale claims ("light-only", "semua 10px"? verify, "40+", "sofronz/", "200+", hardcoded footer labels).
   - Manual `bun run preview` checks (request user/terminal if allowed): routes `/`, `/docs`, `/docs/getting-started`, `/docs/theming`, `/docs/dark-mode`, `/docs/localization`, `/docs/components`, `/docs/components/button`, `/docs/releases`, `/preview`, `/preview/transactions`, `/preview/cms/posts`, `/preview/cms/posts/post-1`, `/preview/theme`, iframe tabs, language switch, copy button, mobile/desktop layout, console errors, broken images/links.
   - If browser automation is unavailable, state clearly what was not executed.
3. Do not claim a check passed unless it was actually executed.

### Step 8 — Content review deliverable
1. Maintain `docs/product-content-review.md` as the claim → source → status → change log while editing.
2. At the end, summarize changes, pages modified, validation results, remaining limitations (HashRouter indexability, preview iframe, no accessibility certification, release snapshot freshness).

---

## 4. Analisis Risiko & Edge Case

1. **Localization regression**: moving copy into `content.ts` vs `i18n.tsx` can create duplicate keys; keep a single location per string, preserve `pick()`/`t()` usage, ensure all new strings have both `id` and `en`. Test switching.
2. **HashRouter & SEO**: canonical/OG point to the root URL; fragment routes are not separately indexable. Do not switch to `BrowserRouter` (breaks GitHub Pages). Document limitation.
3. **GitHub Pages base paths**: new `public/robots.txt` and `sitemap.xml` are copied to `dist/`; absolute URLs avoid base issues. Verify built `dist/index.html`; Vite may rewrite relative asset paths—check canonical/OG stay absolute.
4. **Iframe preview**: `LivePreview` builds iframe `src` from `window.location` + hash; changing anchors/ids must not break tab switching. Ensure iframe title/labels localized and `loading="lazy"` remains. Avoid full-page reload loops.
5. **Theme mode leakage in Theme Playground** (if implemented): `SekarProvider` writes `data-sekar-theme` to `document.documentElement`, potentially affecting the preview shell and the iframe chrome. Test switching modes and reset; use `scope="local"` if available/suitable (verify library API) so only the playground subtree changes, or accept preview-level behavior only if scoped correctly.
6. **Dark theme contrast**: new landing sections must use semantic tokens (`bg-surface`, `text-content`, etc.) and avoid hardcoded colors so they work if the site later supports dark mode via `data-sekar-theme`/provider. (The website currently stays light; still avoid hardcoded hex values.)
7. **Bundle size**: adding showcase demos (DataTable, RichTextEditor, charts) pulls more components into the landing chunk. Mitigate by importing only used components and verifying `bun run build` chunk sizes; consider lazy-loading heavier demos (DataTable/RTE/Calendar) with `React.lazy` or a "Show demo" toggle if the main chunk grows significantly. No new dependencies.
8. **Releases snapshot freshness**: `bun run releases:fetch` may be rate-limited/offline; script is fail-safe. Do not fabricate 1.4.1 content. `App.smoke.test.tsx` expects `/v1\.3\.0/` text; verify tests after snapshot update and adjust to a stable expectation (e.g., any release tag) rather than hardcoding version.
9. **Component API version drift**: if bumping to `1.4.1`, regenerate `component-api.json` and re-run component docs tests; imports added in showcase must exist in installed `.d.ts` (verify via TypeScript compile).
10. **Duplicate/ambiguous links**: ensure one primary action per card; repeated "Read docs" links get component-specific `aria-label`; avoid invalid nested interactive elements (links inside links/buttons).
11. **Heading hierarchy**: new sections must use `h2` for section titles and `h3` for cards; Hero remains the only `h1` on landing. Docs pages keep their own `h1`.
12. **Accessibility of new interactive demos**: preserve keyboard operability, focus rings, `aria-label`s; do not add unlabeled icon-only buttons or overly decorative motion. Respect reduced motion.
13. **i18n parity check**: add a test or manual checklist ensuring every new `Localized` object has both `id` and `en` (compile-time type enforces both; `satisfies`/type typing already does).
14. **Build/test environment**: tests use happy-dom; avoid browser-only APIs during render (use effects/listeners like existing code).
15. **Deploy compatibility**: no changes to `deploy.yml` required unless adding meta verification; do not remove `.nojekyll`.
16. **Donate/support expectations**: moving Donate must not remove the Ko-fi link; keep support discoverable in the footer after the page reorder.
17. **Fabricated claims**: every new claim must trace to `docs/product-content-review.md` (source file/changelog). Avoid absolute accessibility claims, invented metrics, or claims about SSR performance.

---

## 5. Definition of Done

- Homepage tells the full story: what/why/how, design identity, differentiators, live components, live dashboard, use cases, developer experience, open source, final CTA.
- All existing routes still work; `/preview/*` untouched (except approved Theme Playground option).
- Documentation no longer states light-only; tokens/theming/dark-mode/localization/Next.js guides are consistent and verified.
- Title/meta/OG/canonical/JSON-LD corrected; robots/sitemap added; GitHub Pages deploy config preserved.
- ID/EN parity preserved; hardcoded strings reduced.
- `bun run typecheck`, `bun test`, `bun run build` pass; manual checks executed or explicitly reported as not executed.
- `docs/product-experience-audit.md`, `docs/product-experience-plan.md`, `docs/product-content-review.md` complete.

---

## 6. Implementation Verification (2026-12-27)

### Delivered
- Homepage narrative in order: Hero → Design Philosophy → Differentiators → Component Showcase (8 live categories) → Live Preview → Use Cases → Developer Experience → Open Source & Support → Final CTA.
- Hero CTAs: Get Started (`/docs/getting-started`), Explore Components (`/docs/components`), Live Preview (`/preview`); install copy interaction with announced status.
- Docs corrections: light/dark/system tokens & theming, split CSS exports, DataTable 1.4, Next.js App Router providers + `getThemeInitScript`, localization/RTL note, migration 1.4.1, docs stats (`60+` icons, `170+` tokens), sidebar grouped (routes unchanged).
- SEO: new title/description, canonical + absolute OG/Twitter, fixed JSON-LD URL typo, `softwareVersion` 1.4.1, `robots.txt`, `sitemap.xml`, manifest description.
- Theme Playground: light/dark/system mode control + generated snippet.
- Library sync: snapshot refreshed from GitHub Releases (`v1.4.1` latest), `@sofronzz/sekar-ui` bumped to `^1.4.1` (npm latest 1.4.1), component API regenerated (155 components / 115 interfaces).
- Regression tests added in `src/site/productExperience.test.tsx`.

### Executed checks
- `bun run typecheck` — pass.
- `bun test` — 57 pass / 0 fail (6 files).
- `bun run build` — pass (Vite build; generated API + release snapshot).
- `bun run releases:fetch` — succeeded; snapshot contains `v1.4.1`.
- `npm view @sofronzz/sekar-ui version` — `1.4.1`.
- Headless Chrome (playwright-core + system Chrome) against production preview:
  - 28 site/docs/preview hash routes render an `h1` (except known `#/preview/icons` issue noted below) with 0 horizontal overflow on site/docs pages.
  - Responsive widths 390 / 768 / 820 / 1024 / 1280: 0 horizontal overflow and 0 header overflow on landing.
  - Landing hero links, new section headings, iframe title/src, `v1.4.1` on releases page, and lazy-loaded use-case screenshots (load correctly once in viewport) verified.
  - Landing console: 0 errors; docs pages: 0 errors.
- Verified against installed `1.4.1`: `dist/index.js` starts with `"use client"`, `.k-panel-glow` exists, `171` unique `--k-*` tokens, `68` icon exports + `SekarLogo`.

### Remaining limitations (honest reporting)
- `HashRouter` means only the root URL is separately crawlable/indexable; canonical/OG/sitemap point to the site root by design. A static `<noscript>` fallback with heading, description, install command, and links was added for no-JS crawlers, but hash sub-routes remain uncrawlable as independent URLs.
- No formal WCAG conformance certification is claimed; the Accessibility guide now explicitly states the library runs axe-core and Playwright tests as part of its test suite and that apps should run their own audit.
- Visual QA was performed by automated headless Chrome screenshot capture and inspection (landing desktop/mobile, docs theming, Theme Playground); no manual human user testing was performed.

### Follow-up fixes completed after initial report
- Fixed pre-existing `#/preview/icons` bug: `IconsPage` now renders only the 68 known icon exports (was rendering every exported function/component as an icon, causing 32 console errors and an empty heading). Verified in headless Chrome: h1 "Icons", 68 tiles, 0 console errors. Regression test added.
- Fixed preview `#/preview/*` mobile overflow at 390px: topbar now wraps (`flex-wrap`, `min-w-0` search) with action group wrapper; Shell `<main>` and Overview table container use `min-w-0` so DataTable's `overflow-x-auto` contains the table. Verified all preview routes now 0 horizontal overflow at 390px.
- Fixed Vite chunk warning: `manualChunks` now splits `react`, `router`, `radix`, `sekar-ui`, and remaining `vendor`. Build produces no >500 kB chunk warning (largest: radix ~352 kB, index ~285 kB, sekar-ui ~224 kB, react ~142 kB).
- Added static `<noscript>` fallback content in `index.html` for no-JS crawlers while preserving `HashRouter` and GitHub Pages compatibility.
- Added explicit "Testing status" callout in the Accessibility docs clarifying no formal WCAG certification claim.
- Validation re-run after fixes: `bun run typecheck` pass; `bun test` 58 pass / 0 fail; `bun run build` pass without chunk-size warning; headless Chrome checks for icons page and preview overflow pass.
