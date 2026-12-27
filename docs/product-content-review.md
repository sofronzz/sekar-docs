# Sekar UI — Product Content Review

- **Review date**: 2026-12-27
- **Scope**: All marketing, documentation, and SEO copy claims against the Sekar UI library source/package.
- **Website dependency**: `@sofronzz/sekar-ui@^1.4.0`, installed `1.4.0` (`node_modules/@sofronzz/sekar-ui`).
- **Library reference**: `sekar-ui` repo HEAD `v1.4.1`; `CHANGELOG.md` documents 1.4.1 (React 19 `inert` fix) and 1.4.0 (dark/system themes, localization, 14 new components, quality tooling).
- **Method**: Read `sekar-ui/packages/{react,ui,icons,tokens,localization}`, `CHANGELOG.md`, `size-limits.json`, installed `dist/index.d.ts`, `dist/tokens.css`, and `sekar-preview` source copy. No claim below is marked "verified" unless the source/package evidence exists.

> **Legend**: ✅ verified accurate · ⚠️ verified but should be reworded/understated · ❌ inaccurate/outdated · ❓ unverifiable/needs check

---

## 1. Product Facts (verified reference sheet)

| Fact | Verified value | Evidence |
| --- | --- | --- |
| Package name | `@sofronzz/sekar-ui` | `sekar-ui/packages/ui/package.json`, `index.html` |
| Latest released version in snapshot | `1.4.0` | `src/generated/releases.json` (fetchedAt `2026-12-27T06:14:34Z`) |
| Latest version in library repo | `1.4.1` (git tag `v1.4.1`, CHANGELOG entry) | `sekar-ui` `git log` / `CHANGELOG.md` |
| Installed preview version | `1.4.0` | `node_modules/@sofronzz/sekar-ui/package.json` |
| License | MIT | `sekar-ui/package.json`, `LICENSE` |
| Peer dependencies | React ≥18, React DOM ≥18 | `packages/ui/package.json` |
| Documented components | 54 | `src/views/components/registry.tsx` (`COMPONENT_DOCS.length`), `packages/react/src/components` = 54 dirs |
| Component docs list (registry groups) | Layout, Primitive, Kontrol, Overlay, Data, Feedback, plus app/project demos | `src/views/components/registry.tsx` |
| Custom icons | 68 icons + `SekarLogo` (69 exported functions) | `packages/icons/src/icons.tsx` |
| CSS `--k-*` tokens | 171 unique variables in published `dist/tokens.css` | `node_modules/@sofronzz/sekar-ui/dist/tokens.css` |
| Radii | All radii (incl. `--k-radius-full`) are `10px` | `packages/tokens/src/primitives.tokens.json`, `dist/tokens.css` |
| Fonts | Fredoka (display) + Plus Jakarta Sans (body), bundled | `packages/tokens`, docs content, library CSS |
| Theme modes | `light`, `dark`, `system` | `packages/ui/src/provider.tsx` (`SekarThemeMode`, `data-sekar-theme`, `prefers-color-scheme`) |
| Theme init script | `getThemeInitScript` exported | `packages/ui/src/provider.tsx`, installed `dist/index.d.ts` |
| Theme helpers | `SekarProvider`, `themeToCssVars`, `createSekarTheme`, `deriveAccentTokens`, color helpers | `packages/ui/src/index.ts`, `provider.tsx`, `color.ts` |
| Localization | `SekarLocaleProvider`, `useSekarLocale`; built-in locales `en-US`, `id-ID`; `dir` auto RTL for ar/he/fa/ur | `packages/react/src/localization/*`, `packages/react/src/index.ts` |
| DataTable capabilities | sorting, global search, column filters, selection/bulk, pagination, controlled & server-side modes, multi-sort, column visibility/order/resize, row expansion, sticky columns, optional virtualization | `sekar-ui/CHANGELOG.md` 1.3.0/1.4.0, docs content |
| Dark/system + localization release | Added in 1.4.0 | `packages/react/src/components`, `CHANGELOG.md` 1.4.0 |
| Tree-shaking evidence | 1.4.0 changelog: Button-only ~30 kB (10 kB gzip), DataTable-only ~161 kB (54 kB gzip); `size-limits.json` budgets: button-only max 34,816 B raw / 13,312 B gzip | `CHANGELOG.md` 1.4.0 Phase 8, `size-limits.json` |
| AI docs actions | Copy Page, View as Markdown, Open in v0/ChatGPT/Claude/Scira | `DocsPageActions.tsx` |
| Interactive playground | 16 component configs | `ComponentPlayground.tsx` (`CONFIGS` count) |
| Preview routes | `/preview`, `/preview/transactions`, `/users`, `/products`, `/analytics`, `/settings`, `/icons`, `/components`, `/pages`, `/mail`, `/cms/*`, `/theme` | `src/dashboard/Shell.tsx` |
| Screenshots | 11 real screenshots; `products.png` and `transaction-detail.png` imported but unused in landing gallery | `docs/screenshots/*`, `src/site/screenshots.ts`, `GALLERY` |
| SEO files | No `robots.txt` / `sitemap.xml` in `public/`; no canonical; `og:image` relative | `public/`, `index.html` |
| JSON-LD URL | Currently `https://github.com/sofronz` (typo, missing final `z`) in publisher/author and `sameAs` | `index.html` lines ~68, 85, 88, 94 |

---

## 2. Landing Page Copy Review

### 2.1 `HERO` (`src/site/content.ts`)

| Current copy (EN) | Verdict | Notes / action |
| --- | --- | --- |
| `v1.4.0 · MIT License · React 18+` (eyebrow) | ✅ (version dynamic) | Version is dynamic from snapshot; React 18+ / MIT verified. Keep. |
| `Build polished admin dashboards without the setup.` + highlight `Sekar UI` | ⚠️ | Accurate but generic; replace with positioning: "Build better admin interfaces. Without building everything from scratch." (Indonesian equivalent tuned). |
| "One package ships React components, 50+ custom icons, design tokens, fonts, and compiled CSS…" | ⚠️ | Verified: 68 icons (so "50+" is safe but understated); components count 54. Rewrite to supporting message referencing components, tokens, data tables, charts, dashboard patterns, themes, localization. Avoid implying Tailwind isn't needed if using utilities? Actually `styles.css` bundles compiled utilities; "No Tailwind setup required" is supported by docs/getting-started; keep accurate. |
| `ctaDocs`: "Get Started" → `/docs` | ⚠️ | Change target to `/docs/getting-started` for installation; add "Explore Components" → `/docs/components`; keep `/preview` CTA. |
| Hero visual labels: "Dashboard", "Revenue", "+12.5%", "Transactions", "Active users", `Rp 125.400.000` | ⚠️ | It is demo data; fine as illustration, but hardcoded English strings need localization for ID mode. Keep number as sample dashboard data, not a product metric. |

### 2.2 `FEATURES` (`src/site/content.ts`)

| Card | Verdict | Notes / action |
| --- | --- | --- |
| Single package, zero setup | ✅ | `styles.css`, `tokens.css`, `base.css`, `utilities.css` verified in `packages/ui/package.json`; "no Tailwind setup required" matches Vite guide. |
| Complete admin kit (buttons, forms, DataTable, charts, Accordion, Alert, Carousel, Collapsible, CodeBlock, overlay, tabs, timeline, toast, etc.) | ✅ | All named components exist. Verify `Carousel`, `Collapsible`, `CodeBlock` exports (yes in registry/changelog 1.2.0). |
| Custom icon set: "50+ hand-tuned SVG icons plus the Sekar mascot…" | ⚠️ | Verified 68 icons; "50+" safe; consider "60+" (two-digit safe) or exact 68. No external icon dependency — verified (icons are local SVG functions). |
| Themeable by design: override `--k-*` or pass theme object to `SekarProvider`: fonts, accent, surfaces, radius, shadow | ✅ | Verified keys: `fontDisplay, fontBody, fontMono, accent… background, surface, surfaceAlt, surfaceInset, text, textMuted, border, borderStrong, shadow, radius`. Add modes light/dark/system + `createSekarTheme`. |
| Accessible: "Semantic markup, ARIA labels, keyboard navigation, and visible focus states across overlay and form components." | ⚠️ | Library has accessibility commitments and axe/Playwright tests, but no certification; avoid absolute "Accessible" card title. Reword to "Accessibility-first" / "Keyboard & ARIA patterns, tested with axe" only if phrasing remains a commitment, not certification. |
| Next.js ready: entry package starts with `"use client"` | ✅ | Verify installed `dist/index.js` starts with `"use client"` (changelog 1.4.0/1.3.0 mentions packaging checks; docs `nextjs` claims same). Verified in library docs and package checks; re-verify during implementation with `head -1 node_modules/@sofronzz/sekar-ui/dist/index.js`. |

Missing differentiators to add: dark/system themes, localization en-US/id-ID + RTL, DataTable advanced features (controlled/server-side, multi-sort, columns, virtualization), interactive playground, tree-shaking evidence (1.4.0). Keep card count restrained (max ~6).

### 2.3 `ComponentShowcase` labels

| Item | Verdict | Notes / action |
| --- | --- | --- |
| Button variants `primary/secondary/outline/ghost/danger`; Badge variants `success/warning/danger/info/accent/neutral` | ✅ | Verify against `component-api.json` variants (or TypeScript compile during implementation); existing live code compiles. |
| "Keyboard accessible with ARIA tab/tabpanel roles." | ✅ | Tabs implementation uses ARIA patterns (library tests include tabs a11y). Keep phrasing as behavior claim, not certification. |
| Hardcoded headings "Button & Badge", "Form", "Progress & Timeline", "Tabs", "Secondary/Outline/Ghost/Danger", "Success", "Pending"… | ⚠️ | Localize via `Localized` or accept as component names/sample labels? For ID/EN parity, section labels should be localized; variant/sample labels can stay as component demos. |

### 2.4 `GALLERY` / Preview gallery

| Item | Verdict | Notes / action |
| --- | --- | --- |
| Dashboard, Transactions, Users, Analytics, Components, Mail Templates, CMS Posts, CMS Editor, Theme Playground descriptions | ✅ | All routes exist in `Shell.tsx`; screenshots exist. `Theme Playground` description says change primary color, radius, font — accurate (does not claim mode). If mode toggle is added, update copy. |
| "Live" badge on every card | ✅ | Routes are live. |
| Products & transaction detail screenshots unused | ⚠️ | Imported in `screenshots.ts` but not in `GALLERY`; use them in Use Cases or remove unused imports to avoid dead assets. |

### 2.5 `Donate` / Open Source

| Current copy | Verdict | Notes |
| --- | --- | --- |
| "Sekar UI gratis dan open source (MIT)" | ✅ | `LICENSE` MIT. |
| Benefits: new components/templates, docs/examples, maintenance/releases | ⚠️ | Aspirational; acceptable as a support ask (not a product metric claim). Avoid promising specific deliverables; phrase as intended use of support. |
| Ko-fi URL `https://ko-fi.com/sofronzz` | ✅ | Matches `SITE.sponsorUrl`. |
| Missing: GitHub Releases, Issues, Contributing, feature requests | ⚠️ | Add verified links: repo `https://github.com/sofronzz/sekar-ui`, releases `.../releases`, issues `.../issues`, `CONTRIBUTING.md` exists in repo. |

---

## 3. Documentation Section Review (`src/site/content.ts` → `DOC_SECTIONS`)

| Section | Claim | Verdict | Planned change |
| --- | --- | --- | --- |
| `getting-started` | Intro: cream + ink, single purple accent, 10px radii, hard pop shadows; React 18+ / React DOM 18+ peers | ✅ | Keep; optionally mention light/dark modes & localization in overview. |
| `getting-started` | "Baru di 1.4.0" callout via `LATEST_HIGHLIGHT` | ✅/❓ | Dynamic from release snapshot, but snapshot currently lacks 1.4.1 even though tag exists. Refresh snapshot only if GitHub release published; never invent 1.4.1 notes. Ensure fallback works. |
| `getting-started` | Package exports table (root, `styles.css`, `tailwind-preset`) | ❌ incomplete | Add `tokens.css`, `base.css`, `utilities.css`, `package.json` (if relevant; package.json export exists for tooling). |
| `getting-started` | "ToastProvider and TooltipProvider are available from @sofronzz/sekar-ui" | ✅ | Verified exports. Add `SekarProvider`/`SekarLocaleProvider` mention for themes/locale. |
| `getting-started` | Quick start snippet imports `Badge, Button, Card, CardContent, MetricCard` | ✅ | All exist; keep. |
| `tokens` | "color — light-only palette: cream background, ink text/border, purple accent, surfaces, status tones" | ❌ outdated | Replace with light + dark semantic palettes, `data-sekar-theme`, system `prefers-color-scheme`. |
| `tokens` | "radius — 10px everywhere (including full)" | ✅ | Verified `primitives.tokens.json` / `tokens.css`. |
| `tokens` | Color table: `--k-color-bg #FFF8EC`, surface `#FFFFFF`, surface-alt `#F3EEFF`, text `#1B1530`, accent `#7C4DFF`, accent-strong `#9469FF`, border-subtle `rgba(27,21,48,0.14)`, danger `#FF4D6D`, success `#2FD18A`, warning `#FFCB1F` | ✅ (light) | All match `semantic.tokens.json` light block. Add dark values table or note e.g. dark bg `#141021`, surface `#1F1A33`, text `#F7F3FF`, border `#E9E3FF`. |
| `tokens` | `.k-panel`, `.k-panel-alt`, `.k-panel-inset`, `.k-panel-glow` | ✅ | Verify `.k-panel-glow` class exists in published CSS (`grep` dist/styles.css during implementation); if not, remove. |
| `theming` | Description: "Sekar light-only secara default, tapi warna, font, radius, dan shadow bisa di-override…" | ❌ outdated | Rewrite: default light; light/dark/system via `SekarProvider mode` or `data-sekar-theme`; customization via CSS vars & theme object; link Dark Mode guide. |
| `theming` | CSS override example (font, accent tokens, radius) | ✅ | Verified tokens exist; font override caveat is documented. |
| `theming` | `SekarProvider` theme example keys `fontDisplay, fontBody, accent, accentStrong, accentAlt, accentSoft, radius` | ✅ | All supported; add `createSekarTheme({ accent })` example and mode. |
| `theming` | Auto-derived tokens list: `accentStrong, accentAlt, accentSoft, accentHover, accentText, ring, switchOnBg`; `createSekarTheme`, `deriveAccentTokens` | ✅ | Verified in `provider.tsx` / `color.ts` / `index.ts`. |
| `theming` | Supported keys list | ✅ | Verified against `SekarTheme` type; add `mode`-related usage is on provider, not theme object. |
| `theming` | Tailwind preset example | ✅ | `./tailwind-preset` export exists. |
| `icons` | "50+ custom SVG icons (24×24, stroke 2, currentColor) plus SekarLogo" | ⚠️ | Verified: 68 icons + logo; `viewBox 24×24`, stroke 2, currentColor in `Base` component. Update to 60+/exact count consistently. |
| `icons` | Named icon list (Navigation/Actions/Status/Commerce) | ✅ | Spot-check named icons exist in `icons.tsx`: LayoutDashboard, ArrowLeftRight, Users, Package, BarChart3, Settings, FileText, Layers, Home, Menu, Search, Plus, Minus, X, Check, Copy, Filter, Download, Upload, Trash, Edit, Refresh, LogOut, CheckCircle, XCircle, AlertTriangle, AlertCircle, Info, Bell, Wallet, CreditCard, Receipt, TrendingUp, TrendingDown, Calendar, Clock, Mail, Lock, Globe, Sparkles, Star, Heart — **all present**. |
| `rich-text-editor` | Built on contenteditable, dependency-free, toolbar features, controlled/uncontrolled, HTML output, paste sanitization baseline | ✅ | Matches changelog 1.1.0 and library component; warning about server-side sanitization is appropriate. |
| `rich-text-editor` | Quill/TinyMCE/Summernote wrapper classes `.k-editor-quill`, `.k-editor-tinymce`, `.k-editor-summernote`, `.k-prose`, `.k-editor-content` | ✅ | Changelog 1.1.0 documents these classes. |
| `datatable` | Feature list (uncontrolled default; controlled/server-side props; manualSorting/Pagination/Filtering; totalRows; filters; selection; pagination; sticky header; onRowClick; loading/empty; localizable labels) | ✅ | Matches 1.3.0 changelog + docs. Add 1.4 additions (multi-sort, column visibility/ordering/resizing, row expansion, sticky columns, optional virtualization needing `maxHeight`) since these are actual capabilities. |
| `nextjs` | Entry package has `"use client"` | ✅/❓ | Verify in installed `dist/index.js` first line during implementation; library packaging checks and docs state it. |
| `nextjs` | Basic App Router example (CSS in layout + client page) | ✅ but incomplete | Expand with Providers client component, `SekarProvider`, `ToastProvider`, `TooltipProvider`, `SekarLocaleProvider`, `getThemeInitScript` no-flash, `suppressHydrationWarning`; note `getThemeInitScript` is exported. |
| `vite` | Import CSS in `main.tsx`; optional Tailwind preset; split entries `tokens.css`, `base.css`, `utilities.css` | ✅ | Split entries verified in `packages/ui/package.json` exports and changelog 1.4.0. |
| `dark-mode` | `SekarProvider mode="system"`, modes light/dark/system, `getThemeInitScript({ storageKey, defaultMode })`, `<html data-sekar-theme>`, `scope="local"` | ✅ | Verify `scope` prop exists on `SekarProvider` types (`provider.tsx`); default storage key `"sekar-theme"` verified. |
| `localization` | `SekarLocaleProvider`, `locale="id-ID"`, `messages` override, `useSekarLocale()` returns `number, date, locale, dir, messages`; formats; `dir` RTL for ar/he/fa/ur | ✅ | Verified against `packages/react/src/localization/*` and changelog 1.4.0. Add practical RTL note/example. |
| `accessibility` | Keyboard operable, focus rings, overlay focus management, charts Arrow/Home/End, prefers-reduced-motion, axe testing | ⚠️ | Supported as commitment; axe/Playwright suites exist. Keep commitment tone; never claim WCAG certification. Add note that axe checks are part of library test suite (from 1.3/1.4 changelog). |
| `composition` | Parts exports, `asChild`, className forwarding, `cn()` | ✅ | Matches library patterns and exports. |
| `migration` | 1.3.x → 1.4.x additive/backward compatible; 14 new components; `DateCalendar` export; DataTable additions; chart improvements; split CSS entries; removed unused Radix slot dependency; tree-shaking Button-only ~30 kB, 10 kB gzip | ✅ | Matches `CHANGELOG.md` 1.4.0. Add 1.4.1 note (React 19 `inert` fix) if release is published/confirmed; otherwise keep and note in release notes. |
| `troubleshooting` | Unstyled components → import `styles.css`; Tailwind content path; SSR theme flash → `getThemeInitScript`; Calendar icon vs `DateCalendar`; virtualization requires `maxHeight`; font override note; `asChild` single child forwarding | ✅ | Matches changelog and docs. |

---

## 4. SEO / Metadata Review (`index.html`, `public/*`)

| Item | Current | Verdict | Action |
| --- | --- | --- | --- |
| `<title>` | "Sekar UI — React Admin Dashboard UI Library, Komponen & CMS" | ⚠️ | Replace with "Sekar UI — React UI Library for Admin Dashboards" (or approved variant). Bilingual product marketing is in-app; metadata English primary. |
| Meta description | "…40+ komponen accessible, 60+ ikon SVG custom, design tokens, rich text editor, file upload, template CMS, dan theming otomatis dalam satu package." | ❌/⚠️ | `40+` understates 54; `accessible` absolute claim; prioritize new positioning copy. Replace with the suggested description (adjusted facts, no certification claim). |
| Keywords | long list incl. Tailwind CSS, Next.js… | ✅ | Retain minor tuning; not harmful. |
| Canonical | absent | ❌ | Add `<link rel="canonical" href="https://sofronzz.github.io/sekar-docs/" />`. |
| `og:url` | absent | ❌ | Add absolute URL. |
| `og:image` / `twitter:image` | `"./og-image.png"` | ⚠️ | Make absolute `https://sofronzz.github.io/sekar-docs/og-image.png` for crawlers. Keep file 1200×630 (verified). |
| `og:image:alt` | mentions logo + `bun add` command | ⚠️ | Verify OG image actually shows this (asset exists; inspect during implementation). Update alt if imagery differs; ideally align with new positioning. |
| JSON-LD `WebSite` | no `url` | ⚠️ | Add `"url": "https://sofronzz.github.io/sekar-docs/"`. |
| JSON-LD `SoftwareApplication` | `codeRepository`/`sameAs`/`author` use `https://github.com/sofronz/sekar-ui` (typo) | ❌ | Fix to `https://github.com/sofronzz/sekar-ui`; add `"url"`, `"softwareVersion"` (dynamic? static HTML cannot be dynamic; use current published version or omit), `"downloadUrl": "https://www.npmjs.com/package/@sofronzz/sekar-ui"`. Keep "accessible" wording out of description. |
| JSON-LD `sameAs` | npm, GitHub, Ko-fi | ✅ | Fix GitHub URL typo. |
| `robots.txt` | absent | ⚠️ | Add allow-all + sitemap pointer. |
| `sitemap.xml` | absent | ⚠️ | Add single root URL (HashRouter limitation). |
| `lang="en"` | matches default language (`readInitialLang` defaults `"en"`) | ✅ | Keep. |
| Manifest description | "…accessible? components, icons, design tokens, rich text editor, file upload, theming, and CMS templates" | ⚠️ | Align description with positioning; verify no unsupported claim. |

---

## 5. Accessibility & UX Copy Review

| Item | Verdict | Action |
| --- | --- | --- |
| `SiteLayout` `aria-label="Navigasi utama"` | ⚠️ localization | Use `pick(UI.primaryNavAria)` with EN/ID values. |
| `Scene` decorative blocks | ✅ | `aria-hidden`, respects `prefers-reduced-motion` via CSS `.k-float`? Verify reduced-motion override in library CSS/existing app; audit noted `Scene` skips pointer listener with reduced motion. Check `.k-float` animation under reduced motion during implementation; if not covered, add `motion-reduce:animate-none` to blocks. |
| Focus rings | ⚠️ | Add `focus-visible:ring-2 focus-visible:ring-accent-strong` to `InstallCommand` copy button, `LivePreview` reload button, footer links, new CTA links, gallery/use-case cards. Ensure `focus-visible:outline-none` never appears without a ring replacement. |
| Duplicate gallery links | ⚠️ | Make one link per card (or thumbnail `tabIndex={-1}` + `aria-hidden`), descriptive `aria-label`. |
| Component article links | ⚠️ | Add component name into `aria-label` for "Read docs" / "Try in preview". |
| Heading hierarchy | ✅ mostly | Landing h1 → h2 → h3; docs h1 → h2 → h3. Keep new sections consistent; fix `DocsComponents` h1 (`"Docs · Components"` localized). |
| `InstallCommand` copy label | ✅ | Has `aria-label`; "Copied!" feedback should ideally be announced (`role="status"` on label or button text). Add `aria-live="polite"` on status span. |
| `LivePreview` iframe | ✅ | Has `title={pick(activeTab.label)}`, `loading="lazy"`. Keep; add visible "Open full screen" link already present. |
| Language switch | ✅ | Switch with `aria-label`; labels ID/EN visible. |
| DocsCopyPage markdown | ✅ | Markdown generated from content; no XSS risk (blob download/query encoding). |

---

## 6. Planned Copy Changes Summary (for implementation)

1. **Hero/meta positioning**:
   - EN headline: "Build better admin interfaces. Without building everything from scratch."
   - EN supporting: "Sekar UI is a React UI library built for modern admin dashboards. Reusable components, design tokens, custom icons, data tables, charts, and complete dashboard patterns work together in one consistent design system."
   - ID equivalent: "Bangun antarmuka admin yang lebih rapi. Tanpa membangun semuanya dari nol." + supporting paragraph mirroring the English, keeping cream/ink/purple identity.
   - Title/description in `index.html` per Phase 6 suggestion (adjusted to verified facts).
2. **Differentiators (verified only)**:
   - 54 admin-focused components (54 documented, 54 component dirs; phrase "50+" if counts are softened).
   - Advanced DataTable: sorting, filtering, selection, pagination; controlled/server-side; multi-sort, column controls, row expansion, sticky columns, optional virtualization (verified 1.3/1.4 changelog).
   - Light, dark, and system themes via `SekarProvider` / `data-sekar-theme` + `getThemeInitScript` (verified).
   - Localization en-US/id-ID + automatic RTL direction for ar/he/fa/ur (verified).
   - 68 custom SVG icons (or verified "60+") + full-color mascot, no external icon dependency.
   - Interactive playground + 54 live component previews + 11 preview routes (counts verified in repo; phrase "live component playground and dashboard previews").
   - Tree-shaking note only in DevEx/open-source context citing 1.4.0 changelog (Button-only ~30 kB / 10 kB gzip; DataTable-only ~161 kB / 54 kB gzip) with qualification "as measured by the library's 1.4.0 packaging report".
3. **Docs corrections**:
   - `tokens`: replace "light-only" with "light and dark semantic palettes; same `--k-*` variable names, dark overrides semantic color tokens".
   - `theming`: rewrite description and add light/dark/system + customization examples.
   - `getting-started`: add split CSS entries and providers checklist.
   - `datatable`: add 1.4 capabilities.
   - `nextjs`: full App Router provider + theme init guidance.
   - `icons`: update count wording (60+/68) consistently with landing/docs stats.
   - `DocsHome`: tokens stat → verified `170+` (not 200+), icons stat → verified wording; component count remains dynamic.
   - `migration`: 1.4.1 note only when confirmed published.
4. **SEO**:
   - Fix GitHub URL typo in JSON-LD.
   - Absolute canonical/OG/Twitter URLs; add `robots.txt` + `sitemap.xml`; add `WebSite.url`, `SoftwareApplication.url/softwareVersion/downloadUrl` (version should match published package at implementation time).
5. **Open source links (verified)**:
   - Repo: `https://github.com/sofronzz/sekar-ui`
   - Releases: `https://github.com/sofronzz/sekar-ui/releases`
   - Issues: `https://github.com/sofronzz/sekar-ui/issues`
   - Contributing: `https://github.com/sofronzz/sekar-ui/blob/main/CONTRIBUTING.md` (file exists in library repo — verify default branch `main`).
   - npm: `https://www.npmjs.com/package/@sofronzz/sekar-ui`
   - Ko-fi: `https://ko-fi.com/sofronzz`

---

## 7. Items Requiring Runtime/Network Verification (not yet executed)

These were not verifiable from local source alone and must be checked during implementation/validation:

- [ ] Whether `@sofronzz/sekar-ui@1.4.1` is published on npm (`npm view @sofronzz/sekar-ui version`).
- [ ] Whether GitHub Releases has a published `v1.4.1` release (run `bun run releases:fetch` and check snapshot).
- [ ] First line of installed `dist/index.js` contains `"use client"`.
- [ ] `.k-panel-glow` exists in published `dist/styles.css` (or remove from docs).
- [ ] `.k-float` reduced-motion behavior in published CSS.
- [ ] Actual look of `public/og-image.png` vs its alt text (if replacing image is out of scope, adjust alt only).
- [ ] `SekarProvider scope="local"` exact prop typing in installed `dist/index.d.ts`.
- [ ] `npm view` / GitHub API network access (requires terminal network permission).

---

## 8. No-Fabrication Checklist

Before finalizing any copy, confirm:

- [ ] No claimed metric (components, icons, tokens, bundle size) without the evidence table above.
- [ ] No "WCAG certified" / "fully accessible" absolute claim.
- [ ] No invented performance claims beyond the published 1.4.0 changelog/size-limits.
- [ ] No compatibility claims beyond React 18+ / React 19 (tested in CI per changelog) and Next.js `"use client"` entry / Vite / Tailwind preset as documented.
- [ ] No release content invented for 1.4.1; sourced only from GitHub Releases/CHANGELOG.
- [ ] Bilingual ID/EN content equivalent and complete.

---

## 9. Post-Implementation Verification (2026-12-27)

**Resolved actions from this review:**
- ✅ `tokens` and `theming` no longer say light-only; they explain light + dark + system (`data-sekar-theme`, `prefers-color-scheme`) with practical examples and `createSekarTheme`.
- ✅ `getting-started` now lists `styles.css`, `tokens.css`, `base.css`, `utilities.css`, `tailwind-preset`, and provider prerequisites.
- ✅ `datatable` documents 1.4 capabilities (multi-sort, column visibility/ordering/resizing, row expansion, sticky columns, virtualization with `maxHeight`).
- ✅ `nextjs` guide expanded with App Router root layout, client `Providers`, `getThemeInitScript`, `suppressHydrationWarning`, and provider explanation.
- ✅ `icons` claim changed to verified conservative `60+`; `DocsHome` stats now `60+` icons and `170+` tokens (verified `171` unique `--k-*` variables in installed `dist/tokens.css`).
- ✅ `migration` includes 1.4.1 React 19 `inert` fix note.
- ✅ `index.html` title/description/OG/canonical updated, JSON-LD `sofronz` typo fixed to `sofronzz`, `softwareVersion` set to `1.4.1`, `robots.txt` + `sitemap.xml` added.
- ✅ Release snapshot refreshed via GitHub API: latest stable now `v1.4.1`; npm latest verified `1.4.1`; dependency bumped to `^1.4.1`; component API regenerated at version `1.4.1` (155 component exports, 115 interfaces).
- ✅ Verified against installed 1.4.1: `dist/index.js` starts with `"use client"`, `.k-panel-glow` exists in `dist/styles.css`, 171 unique tokens, 68 icon exports + `SekarLogo`.
- ✅ Landing/site metadata hardcoded strings localized; footer and nav expanded; focus-visible rings added on custom buttons/links; gallery cards reduced to one link; component links include component names in `aria-label`.

**Follow-up fixes (2026-12-27, second pass):**
- ✅ Fixed `#/preview/icons`: `IconsPage` now uses an explicit list of the 68 icon export names so non-icon exports (components/providers) are no longer rendered as icons. Verified 68 tiles, `h1 "Icons"`, and 0 console errors in headless Chrome; regression test added.
- ✅ Fixed preview mobile overflow at 390px: topbar wraps and the Shell content + Overview table container can shrink (`min-w-0`); all checked preview routes now report 0 horizontal overflow.
- ✅ Split Vite vendor chunks (`react`, `router`, `radix`, `sekar-ui`, `vendor`) so `bun run build` no longer emits the >500 kB chunk warning.
- ✅ Added `<noscript>` static fallback in `index.html` (heading, positioning description, install command, links) — preserves `HashRouter` and GitHub Pages compatibility; hash sub-routes still are not separately indexable.
- ✅ Added explicit accessibility testing-status callout in docs: axe-core + Playwright tests are part of the test suite; no formal WCAG certification claimed.
- ✅ Visual QA performed on headless Chrome screenshots (landing desktop/mobile, docs theming, Theme Playground); no manual human user testing.

**Still open / inherent limitations:**
- `HashRouter` hash sub-routes are not separately crawlable; only the root URL is indexed (mitigated with `<noscript>` fallback + canonical/OG/sitemap root).
- No WCAG/accessibility certification is claimed; the existing axe/Playwright test evidence remains the basis for accessibility wording.
