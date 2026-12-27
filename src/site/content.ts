import type { Localized } from "../i18n";
import type { ScreenshotKey } from "./screenshots";
import {
  RELEASES_SNAPSHOT,
  SNAPSHOT_LATEST_VERSION,
  getLatestStableRelease,
  summarizeReleaseBody,
} from "../lib/releases";

/** Helper singleton untuk membuat teks dwibahasa. */
const L = (id: string, en: string): Localized => ({ id, en });

/** Versi stabil terbaru dari snapshot rilis GitHub (fallback build-time). */
const LATEST_VERSION = SNAPSHOT_LATEST_VERSION;

/** Rilis stabil terbaru (bila snapshot tersedia). */
const LATEST_RELEASE = getLatestStableRelease(RELEASES_SNAPSHOT);

/**
 * Ringkasan dwibahasa untuk rilis terbaru. Dirancang per versi; bila versi
 * baru belum punya ringkasan manual, dipakai paragraf pertama catatan rilis
 * GitHub agar callout tetap ikut update otomatis.
 */
const RELEASE_HIGHLIGHTS: Record<string, Localized> = {
  "1.4.0": L(
    "Rilis besar: 14 komponen baru (Avatar, Breadcrumb, RadioGroup, Slider, Popover, HoverCard, ScrollArea, ContextMenu, Menubar, DateCalendar, DateRangePicker, CommandPalette, Resizable, TreeView), tema dark/system, localization en-US/id-ID, DataTable multi-sort/kolom/virtualization, chart yang lebih aksesibel, tree-shaking ~30 kB, serta quality gate lengkap (SSR, axe, multi-browser, visual regression).",
    "A big release: 14 new components (Avatar, Breadcrumb, RadioGroup, Slider, Popover, HoverCard, ScrollArea, ContextMenu, Menubar, DateCalendar, DateRangePicker, CommandPalette, Resizable, TreeView), dark/system themes, en-US/id-ID localization, DataTable multi-sort/columns/virtualization, more accessible charts, tree-shaking ~30 kB, and complete quality gates (SSR, axe, multi-browser, visual regression).",
  ),
  "1.3.0": L(
    "DataTable kini mendukung mode controlled dan server-side (sort, page, pageSize, search, filter lewat props + callback, plus manualSorting / manualPagination / manualFiltering / totalRows). Aksesibilitas juga diperkuat: semantik tabel native + aria-sort, focus-visible ring konsisten, dan FileUpload bisa dioperasikan lewat keyboard.",
    "DataTable now supports controlled and server-side modes (sort, page, pageSize, search, filter via props + callbacks, plus manualSorting / manualPagination / manualFiltering / totalRows). Accessibility is also strengthened: native table semantics + aria-sort, consistent focus-visible rings, and keyboard-operable FileUpload.",
  ),
};

const LATEST_HIGHLIGHT: Localized = RELEASE_HIGHLIGHTS[LATEST_VERSION] ??
  (() => {
    const summary = LATEST_RELEASE ? summarizeReleaseBody(LATEST_RELEASE.body) : "";
    return summary
      ? L(summary, summary)
      : L(
          `Rilis ${LATEST_VERSION} sudah tersedia di GitHub Releases.`,
          `Release ${LATEST_VERSION} is available on GitHub Releases.`,
        );
  })();

/** Metadata package publik Sekar UI. */
export const SITE = {
  name: "Sekar UI",
  packageName: "@sofronzz/sekar-ui",
  version: LATEST_VERSION,
  installCommand: "bun add @sofronzz/sekar-ui",
  npmUrl: "https://www.npmjs.com/package/@sofronzz/sekar-ui",
  repoUrl: "https://github.com/sofronzz/sekar-ui",
  releasesUrl: "https://github.com/sofronzz/sekar-ui/releases",
  /** Link donasi utama (Ko-fi). */
  sponsorUrl: "https://ko-fi.com/sofronzz",
} as const;

/** Tab live preview yang di-embed di landing page. */
export const LIVE_PREVIEW_TABS: Array<{ id: string; route: string; label: Localized }> = [
  { id: "dashboard", route: "/preview", label: L("Dashboard", "Dashboard") },
  { id: "cms", route: "/preview/cms/posts", label: L("CMS · Artikel", "CMS · Posts") },
  {
    id: "editor",
    route: "/preview/cms/posts/post-1",
    label: L("CMS · Editor", "CMS · Editor"),
  },
  { id: "theme", route: "/preview/theme", label: L("Theme Playground", "Theme Playground") },
];

/* ============================ Landing ============================ */

export const HERO = {
  eyebrow: L(
    `v${LATEST_VERSION} · MIT License · React 18+`,
    `v${LATEST_VERSION} · MIT License · React 18+`,
  ),
  titleLead: L("Bangun admin dashboard", "Build polished admin"),
  titleHighlight: L("Sekar UI", "Sekar UI"),
  titleTail: L("tanpa ribet setup.", "dashboards without the setup."),
  description: L(
    "Satu package berisi komponen React, 50+ ikon custom, design tokens, font, dan CSS siap pakai. Cukup import stylesheet, dan mulai susun dashboard yang rapi dengan gaya cream + ink + satu aksen ungu.",
    "One package ships React components, 50+ custom icons, design tokens, fonts, and compiled CSS. Import the stylesheet once and start composing clean dashboards with a cream + ink palette and a single purple accent.",
  ),
  ctaDocs: L("Mulai dari Docs", "Get Started"),
  ctaPreview: L("Lihat Preview Dashboard", "Open Dashboard Preview"),
  heroCardLabel: L("Pendapatan bulan ini", "Revenue this month"),
  heroCardValue: "Rp 125.400.000",
  heroCardTrend: "12.5%",
  heroBadge: L("Live preview", "Live preview"),
} as const;

export interface FeatureItem {
  id: string;
  icon: "package" | "layers" | "sparkles" | "palette" | "accessibility" | "next";
  title: Localized;
  description: Localized;
}

export const FEATURES: FeatureItem[] = [
  {
    id: "single-package",
    icon: "package",
    title: L("Satu package, nol setup", "Single package, zero setup"),
    description: L(
      "Import @sofronzz/sekar-ui/styles.css untuk font, token, reset, panel surface, dan utility komponen yang sudah terkompilasi. Tidak perlu Tailwind kalau tidak mau.",
      "Import @sofronzz/sekar-ui/styles.css to get bundled fonts, tokens, base styles, panel surfaces, and compiled component utilities. No Tailwind setup required.",
    ),
  },
  {
    id: "complete-kit",
    icon: "layers",
    title: L("Admin kit lengkap", "Complete admin kit"),
    description: L(
      "Button, form, DataTable (sorting, filter, seleksi, pagination), chart, Accordion, Alert, Carousel, Collapsible, CodeBlock, dialog, sheet, dropdown, tab, timeline, toast, dan banyak lagi.",
      "Buttons, forms, DataTable (sorting, filters, selection, pagination), charts, Accordion, Alert, Carousel, Collapsible, CodeBlock, dialogs, sheets, dropdowns, tabs, timelines, toasts, and more.",
    ),
  },
  {
    id: "icons",
    icon: "sparkles",
    title: L("Icon set custom", "Custom icon set"),
    description: L(
      "50+ ikon SVG buatan sendiri plus maskot Sekar (ilustrasi vector wanita Jawa full-color), tanpa dependency ikon eksternal.",
      "50+ hand-tuned SVG icons plus the Sekar mascot (a full-color Javanese woman illustration), with no external icon dependency.",
    ),
  },
  {
    id: "themeable",
    icon: "palette",
    title: L("Mudah di-theme", "Themeable by design"),
    description: L(
      "Override variabel CSS --k-* atau kirim objek tema ke SekarProvider: font, aksen, surface, radius, dan shadow.",
      "Override --k-* CSS variables or pass a theme object to SekarProvider: fonts, accent, surfaces, radius, and shadow.",
    ),
  },
  {
    id: "accessible",
    icon: "accessibility",
    title: L("Accessible", "Accessible"),
    description: L(
      "Markup semantik, label ARIA, navigasi keyboard, dan focus state yang jelas di seluruh komponen overlay maupun form.",
      "Semantic markup, ARIA labels, keyboard navigation, and visible focus states across overlay and form components.",
    ),
  },
  {
    id: "nextjs",
    icon: "next",
    title: L("Siap Next.js", "Next.js ready"),
    description: L(
      "Entry package sudah memakai \"use client\" sehingga komponen bisa langsung dipakai di App Router ataupun Pages Router.",
      "The package entry starts with \"use client\", so components work directly in App Router or Pages Router.",
    ),
  },
];

export interface GalleryItem {
  id: string;
  /** Screenshot opsional; kartu memakai tile dekoratif bila tidak diisi. */
  screenshot?: ScreenshotKey;
  route: string;
  title: Localized;
  description: Localized;
}

export const GALLERY: GalleryItem[] = [
  {
    id: "dashboard",
    screenshot: "dashboard",
    route: "/preview",
    title: L("Dashboard", "Dashboard"),
    description: L(
      "Metrik utama, chart pendapatan, dan transaksi terbaru dalam satu layar.",
      "Key metrics, revenue chart, and recent transactions in one view.",
    ),
  },
  {
    id: "transactions",
    screenshot: "transactions",
    route: "/preview/transactions",
    title: L("Transaksi", "Transactions"),
    description: L(
      "DataTable dengan pencarian, filter kolom, seleksi baris, dan pagination.",
      "DataTable with search, column filters, row selection, and pagination.",
    ),
  },
  {
    id: "users",
    screenshot: "users",
    route: "/preview/users",
    title: L("Pengguna", "Users"),
    description: L(
      "Tabel pengguna dengan aksi per baris, bulk action, dan halaman detail.",
      "User table with row actions, bulk actions, and detail pages.",
    ),
  },
  {
    id: "analytics",
    screenshot: "analytics",
    route: "/preview/analytics",
    title: L("Analitik", "Analytics"),
    description: L(
      "Area chart, funnel, dan komposisi traffic memakai chart SVG ringan.",
      "Area charts, funnels, and traffic composition built with lightweight SVG charts.",
    ),
  },
  {
    id: "components",
    screenshot: "components",
    route: "/preview/components/button",
    title: L("Komponen", "Components"),
    description: L(
      "Preview interaktif seluruh komponen beserta contoh cara pakainya.",
      "Interactive previews of every component with usage examples.",
    ),
  },
  {
    id: "mail",
    screenshot: "mailWelcome",
    route: "/preview/mail/welcome",
    title: L("Template Email", "Mail Templates"),
    description: L(
      "Template email transaksional: welcome, invoice, reset password, dan promo.",
      "Transactional email templates: welcome, invoice, password reset, and promo.",
    ),
  },
  {
    id: "cms-posts",
    screenshot: "cmsPosts",
    route: "/preview/cms/posts",
    title: L("CMS · Artikel", "CMS · Posts"),
    description: L(
      "Kelola artikel blog dengan metrik, filter status, dan aksi baris.",
      "Manage blog posts with metrics, status filters, and row actions.",
    ),
  },
  {
    id: "cms-editor",
    screenshot: "cmsEditor",
    route: "/preview/cms/posts/post-1",
    title: L("CMS · Editor Artikel", "CMS · Post Editor"),
    description: L(
      "Editor artikel dengan RichTextEditor, pengaturan status, kategori, dan preview konten.",
      "Post editor with RichTextEditor, status and category settings, and content preview.",
    ),
  },
  {
    id: "theme-playground",
    screenshot: "themePlayground",
    route: "/preview/theme",
    title: L("Theme Playground", "Theme Playground"),
    description: L(
      "Ganti warna primary, radius, dan font lalu lihat komponen berubah live.",
      "Change the primary color, radius, and fonts and watch components update live.",
    ),
  },
];

export const QUICK_START_SNIPPET = `import "@sofronzz/sekar-ui/styles.css";
import { Badge, Button, Card, CardContent, MetricCard } from "@sofronzz/sekar-ui";

export function DashboardHeader() {
  return (
    <Card>
      <CardContent className="flex flex-col gap-4">
        <MetricCard
          label="Revenue"
          value="Rp 125.400.000"
          trend="+12.5%"
        />
        <div className="flex items-center gap-2">
          <Badge variant="success" size="sm">Active</Badge>
          <Button>Add data</Button>
        </div>
      </CardContent>
    </Card>
  );
}`;

/* ============================ Docs ============================ */

export type DocBlock =
  | { kind: "p"; text: Localized }
  | { kind: "h2"; text: Localized }
  | { kind: "h3"; text: Localized }
  | { kind: "code"; lang?: string; code: string }
  | { kind: "list"; items: Localized[] }
  | { kind: "table"; head: Localized[]; rows: Localized[][] }
  | { kind: "callout"; tone?: "info" | "warning"; title: Localized; text: Localized };

export interface DocSection {
  id: string;
  title: Localized;
  description: Localized;
  blocks: DocBlock[];
}

export const DOC_SECTIONS: DocSection[] = [
  {
    id: "getting-started",
    title: L("Introduction", "Introduction"),
    description: L(
      "Install package publik, import stylesheet sekali, lalu mulai pakai komponen dan ikon dari satu tempat.",
      "Install the public package, import the stylesheet once, then use components and icons from one place.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Sekar UI adalah library UI admin dashboard React yang opinionated: palet cream + ink, satu aksen ungu, radius 10px, dan shadow pop yang tegas. React 18+ dan React DOM 18+ adalah peer dependency.",
          "Sekar UI is an opinionated React admin dashboard UI library: cream + ink palette, a single purple accent, 10px radii, and hard pop shadows. React 18+ and React DOM 18+ are peer dependencies.",
        ),
      },
      {
        kind: "callout",
        tone: "info",
        title: L(`Baru di ${LATEST_VERSION}`, `New in ${LATEST_VERSION}`),
        text: LATEST_HIGHLIGHT,
      },
      { kind: "h2", text: L("Installation", "Installation") },
      {
        kind: "code",
        lang: "sh",
        code: `# bun
bun add @sofronzz/sekar-ui react react-dom

# npm
npm install @sofronzz/sekar-ui react react-dom

# pnpm
pnpm add @sofronzz/sekar-ui react react-dom`,
      },
      { kind: "h2", text: L("Quick start", "Quick start") },
      {
        kind: "p",
        text: L(
          "Import stylesheet satu kali di entry aplikasi (mis. main.tsx atau app/layout.tsx), lalu import komponen dan ikon dari package yang sama.",
          "Import the stylesheet once at your app entry (e.g. main.tsx or app/layout.tsx), then import components and icons from the same package.",
        ),
      },
      { kind: "code", lang: "tsx", code: `import "@sofronzz/sekar-ui/styles.css";` },
      { kind: "code", lang: "tsx", code: QUICK_START_SNIPPET },
      { kind: "h2", text: L("Package exports", "Package exports") },
      {
        kind: "table",
        head: [L("Import", "Import"), L("Isi", "What you get")],
        rows: [
          [
            L("@sofronzz/sekar-ui", "@sofronzz/sekar-ui"),
            L(
              "Semua komponen, ikon, cn, SekarProvider, themeToCssVars, dan tipe",
              "All components, icons, cn, SekarProvider, themeToCssVars, and types",
            ),
          ],
          [
            L("@sofronzz/sekar-ui/styles.css", "@sofronzz/sekar-ui/styles.css"),
            L(
              "Font + tokens + base + surface + utility terkompilasi",
              "Fonts + tokens + base + surfaces + compiled utilities",
            ),
          ],
          [
            L("@sofronzz/sekar-ui/tailwind-preset", "@sofronzz/sekar-ui/tailwind-preset"),
            L(
              "Preset Tailwind untuk aplikasi yang memperluas Tailwind",
              "Tailwind preset for apps extending Tailwind",
            ),
          ],
        ],
      },
      {
        kind: "callout",
        tone: "info",
        title: L("Butuh provider?", "Need providers?"),
        text: L(
          "Komponen overlay (Dialog, DropdownMenu, Sheet) dan toast membutuhkan provider di root. ToastProvider dan TooltipProvider sudah tersedia di @sofronzz/sekar-ui.",
          "Overlay components (Dialog, DropdownMenu, Sheet) and toasts require providers at the app root. ToastProvider and TooltipProvider are available from @sofronzz/sekar-ui.",
        ),
      },
    ],
  },
  {
    id: "tokens",
    title: L("Design Tokens", "Design Tokens"),
    description: L(
      "Semua warna, radius, tipografi, dan shadow berasal dari variabel CSS --k-* yang sama di seluruh komponen.",
      "All colors, radii, typography, and shadows come from the same --k-* CSS variables across components.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Token adalah sumber kebenaran visual Sekar. Jangan hardcode warna/radius/shadow; gunakan token atau utility preset (bg-surface, border-border, shadow-pop-md, dst.).",
          "Tokens are the visual source of truth for Sekar. Never hardcode colors, radii, or shadows; use tokens or preset utilities (bg-surface, border-border, shadow-pop-md, etc.).",
        ),
      },
      { kind: "h2", text: L("Token group", "Token groups") },
      {
        kind: "list",
        items: [
          L(
            "color — palet light-only: cream background, ink text/border, ungu aksen, surface, status tones",
            "color — light-only palette: cream background, ink text/border, purple accent, surfaces, status tones",
          ),
          L("radius — semua 10px (termasuk full)", "radius — 10px everywhere (including full)"),
          L("space — skala spacing", "space — spacing scale"),
          L(
            "font, fontSize, fontWeight, lineHeight, letterSpacing — Fredoka (display) + Plus Jakarta Sans (body)",
            "font, fontSize, fontWeight, lineHeight, letterSpacing — Fredoka (display) + Plus Jakarta Sans (body)",
          ),
          L(
            "pop / elevation — hard offset shadow (--k-pop-sm … --k-pop-xxl)",
            "pop / elevation — hard offset shadows (--k-pop-sm … --k-pop-xxl)",
          ),
          L("gradient — gradien aksen & background", "gradient — accent and background gradients"),
        ],
      },
      { kind: "h2", text: L("Warna utama", "Color highlights") },
      {
        kind: "table",
        head: [L("Token", "Token"), L("Nilai", "Value")],
        rows: [
          [L("--k-color-bg", "--k-color-bg"), L("#FFF8EC", "#FFF8EC")],
          [L("--k-color-surface", "--k-color-surface"), L("#FFFFFF", "#FFFFFF")],
          [L("--k-color-surface-alt", "--k-color-surface-alt"), L("#F3EEFF", "#F3EEFF")],
          [L("--k-color-text", "--k-color-text"), L("#1B1530", "#1B1530")],
          [L("--k-color-accent", "--k-color-accent"), L("#7C4DFF", "#7C4DFF")],
          [L("--k-color-accent-strong", "--k-color-accent-strong"), L("#9469FF", "#9469FF")],
          [
            L("--k-color-border-subtle", "--k-color-border-subtle"),
            L("rgba(27, 21, 48, 0.14)", "rgba(27, 21, 48, 0.14)"),
          ],
          [L("--k-color-danger", "--k-color-danger"), L("#FF4D6D", "#FF4D6D")],
          [L("--k-color-success", "--k-color-success"), L("#2FD18A", "#2FD18A")],
          [L("--k-color-warning", "--k-color-warning"), L("#FFCB1F", "#FFCB1F")],
        ],
      },
      { kind: "h2", text: L("Surface classes", "Surface classes") },
      {
        kind: "list",
        items: [
          L(".k-panel — panel putih utama dengan shadow pop-md", ".k-panel — primary white panel with pop-md shadow"),
          L(".k-panel-alt — panel lavender", ".k-panel-alt — lavender panel"),
          L(".k-panel-inset — area inset tanpa shadow", ".k-panel-inset — inset area without shadow"),
          L(".k-panel-glow — varian shadow elevated", ".k-panel-glow — elevated shadow variant"),
        ],
      },
    ],
  },
  {
    id: "theming",
    title: L("Theming", "Theming"),
    description: L(
      "Sekar light-only secara default, tapi warna, font, radius, dan shadow bisa di-override lewat CSS variable atau SekarProvider.",
      "Sekar is light-only by default, but colors, fonts, radius, and shadow can be overridden via CSS variables or SekarProvider.",
    ),
    blocks: [
      { kind: "h2", text: L("CSS variables", "CSS variables") },
      {
        kind: "p",
        text: L(
          "Override token setelah import stylesheet. Muat font kustom sendiri (Google Fonts atau self-hosted).",
          "Override tokens after importing the stylesheet. Load any custom font yourself (Google Fonts or self-hosted).",
        ),
      },
      {
        kind: "code",
        lang: "css",
        code: `@import "@sofronzz/sekar-ui/styles.css";

:root {
  --k-font-display: "Inter", sans-serif;
  --k-font-sans: "Inter Variable", sans-serif;
  --k-color-accent: #2563eb;
  --k-color-accent-strong: #3b82f6;
  --k-color-accent-alt: #1d4ed8;
  --k-color-accent-soft: #dbeafe;
  --k-color-accent-text: #ffffff;
  --k-radius-md: 12px;
}`,
      },
      { kind: "h2", text: L("SekarProvider", "SekarProvider") },
      {
        kind: "p",
        text: L(
          "Untuk theming runtime di React, bungkus aplikasi (atau subtree) dengan SekarProvider dan kirim objek tema.",
          "For runtime theming in React, wrap your app (or a subtree) with SekarProvider and pass a theme object.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import "@sofronzz/sekar-ui/styles.css";
import { SekarProvider } from "@sofronzz/sekar-ui";

export function Root() {
  return (
    <SekarProvider
      theme={{
        fontDisplay: '"Inter", sans-serif',
        fontBody: '"Inter Variable", sans-serif',
        accent: "#2563eb",
        accentStrong: "#3b82f6",
        accentAlt: "#1d4ed8",
        accentSoft: "#dbeafe",
        radius: 12,
      }}
    >
      <App />
    </SekarProvider>
  );
}`,
      },
      {
        kind: "callout",
        tone: "info",
        title: L("Satu warna primary cukup", "One primary color is enough"),
        text: L(
          "Saat hanya accent yang diisi, SekarProvider otomatis menghitung accentStrong, accentAlt, accentSoft, accentHover, accentText (kontras otomatis), ring, dan switchOnBg. Pakai createSekarTheme({ accent }) untuk membuat objek tema lengkap. Key eksplisit selalu menang. Coba langsung di Theme Playground pada preview dashboard (#/preview/theme).",
          "When only accent is provided, SekarProvider automatically computes accentStrong, accentAlt, accentSoft, accentHover, accentText (contrast-aware), ring, and switchOnBg. Use createSekarTheme({ accent }) to build a full theme object. Explicit keys always win. Try it live in the Theme Playground (#/preview/theme).",
        ),
      },
      {
        kind: "callout",
        tone: "info",
        title: L("Key yang didukung", "Supported keys"),
        text: L(
          "fontDisplay, fontBody, fontMono, accent, accentStrong, accentAlt, accentSoft, accentText, accentHover, ring, switchOnBg, switchOffBg, switchThumb, background, surface, surfaceAlt, surfaceInset, text, textMuted, border, borderStrong, shadow, dan radius. Tersedia juga themeToCssVars(theme), createSekarTheme, dan deriveAccentTokens.",
          "fontDisplay, fontBody, fontMono, accent, accentStrong, accentAlt, accentSoft, accentText, accentHover, ring, switchOnBg, switchOffBg, switchThumb, background, surface, surfaceAlt, surfaceInset, text, textMuted, border, borderStrong, shadow, and radius. themeToCssVars(theme), createSekarTheme, and deriveAccentTokens are also exported.",
        ),
      },
      { kind: "h2", text: L("Tailwind preset", "Tailwind preset") },
      {
        kind: "code",
        lang: "js",
        code: `// tailwind.config.js
import preset from "@sofronzz/sekar-ui/tailwind-preset";

export default {
  presets: [preset],
  content: [
    "./src/**/*.{ts,tsx}",
    "./node_modules/@sofronzz/sekar-ui/dist/**/*.js",
  ],
};`,
      },
    ],
  },
  {
    id: "icons",
    title: L("Icons", "Icons"),
    description: L(
      "50+ ikon SVG custom (24×24, stroke 2, currentColor) plus SekarLogo — maskot wanita Jawa full-color, diekspor dari package yang sama.",
      "50+ custom SVG icons (24×24, stroke 2, currentColor) plus SekarLogo — a full-color Javanese woman mascot, exported from the same package.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Semua ikon mewarisi warna teks saat ini dan tidak membutuhkan dependency eksternal. Ikon mencakup navigasi, aksi, status, dan commerce.",
          "All icons inherit currentColor and require no external dependency. Icons cover navigation, actions, status, and commerce.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import { Calendar, Download, Plus, Search, SekarLogo, Trash } from "@sofronzz/sekar-ui";

<Button size="icon" aria-label="Add">
  <Plus className="h-4 w-4" />
</Button>`,
      },
      {
        kind: "list",
        items: [
          L(
            "Navigasi: LayoutDashboard, ArrowLeftRight, Users, Package, BarChart3, Settings, FileText, Layers, Home, Menu",
            "Navigation: LayoutDashboard, ArrowLeftRight, Users, Package, BarChart3, Settings, FileText, Layers, Home, Menu",
          ),
          L(
            "Aksi: Search, Plus, Minus, X, Check, Copy, Filter, Download, Upload, Trash, Edit, Refresh, LogOut",
            "Actions: Search, Plus, Minus, X, Check, Copy, Filter, Download, Upload, Trash, Edit, Refresh, LogOut",
          ),
          L(
            "Status: CheckCircle, XCircle, AlertTriangle, AlertCircle, Info, Bell",
            "Status: CheckCircle, XCircle, AlertTriangle, AlertCircle, Info, Bell",
          ),
          L(
            "Commerce & lain-lain: Wallet, CreditCard, Receipt, TrendingUp, TrendingDown, Calendar, Clock, Mail, Lock, Globe, Sparkles, Star, Heart",
            "Commerce & more: Wallet, CreditCard, Receipt, TrendingUp, TrendingDown, Calendar, Clock, Mail, Lock, Globe, Sparkles, Star, Heart",
          ),
        ],
      },
      {
        kind: "callout",
        tone: "info",
        title: L("Lihat semua ikon", "Browse all icons"),
        text: L(
          "Halaman Ikon pada preview dashboard menampilkan seluruh ikon dalam grid yang bisa dicari.",
          "The Icons page in the dashboard preview shows every icon in a searchable grid.",
        ),
      },
    ],
  },
  {
    id: "rich-text-editor",
    title: L("Rich Text Editor", "Rich Text Editor"),
    description: L(
      "Editor teks kaya bawaan tanpa dependency eksternal, plus styling konten yang kompatibel dengan Quill, TinyMCE, dan Summernote.",
      "A built-in dependency-free rich text editor, plus content styling compatible with Quill, TinyMCE, and Summernote.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "RichTextEditor dibangun di atas contenteditable dengan toolbar yang mengikuti gaya visual Sekar: border ink, shadow pop, dan radius 10px. Mendukung mode terkontrol maupun tidak, dengan output HTML.",
          "RichTextEditor is built on contenteditable with a toolbar that matches Sekar's visual language: ink borders, pop shadows, and 10px radii. It supports controlled and uncontrolled modes and outputs HTML.",
        ),
      },
      { kind: "h2", text: L("Pemakaian", "Usage") },
      {
        kind: "code",
        lang: "tsx",
        code: `import { useState } from "react";
import { RichTextEditor } from "@sofronzz/sekar-ui";

export function ArticleBody() {
  const [html, setHtml] = useState("<p>Halo <strong>Sekar</strong>!</p>");
  return (
    <RichTextEditor
      value={html}
      onChange={setHtml}
      placeholder="Tulis konten…"
      minHeight={240}
    />
  );
}`,
      },
      {
        kind: "list",
        items: [
          L("Bold, italic, underline, strikethrough", "Bold, italic, underline, strikethrough"),
          L("Heading H2 & H3, bullet & numbered list", "Heading H2 & H3, bullet & numbered list"),
          L("Quote, code block, link, clear formatting, undo/redo", "Quote, code block, link, clear formatting, undo/redo"),
          L("Sanitasi paste baseline (hapus script, on*, javascript: URL)", "Baseline paste sanitization (removes scripts, on*, javascript: URLs)"),
        ],
      },
      { kind: "h2", text: L("Render konten di luar editor", "Render content outside the editor") },
      {
        kind: "code",
        lang: "tsx",
        code: `<article
  className="k-prose"
  dangerouslySetInnerHTML={{ __html: html }}
/>`,
      },
      { kind: "h2", text: L("Integrasi Quill, TinyMCE, Summernote", "Quill, TinyMCE, Summernote integration") },
      {
        kind: "p",
        text: L(
          "Library tidak membundel runtime editor pihak ketiga. Cukup bungkus editor dengan class wrapper yang sesuai dan pakai .k-editor-content pada area kontennya agar gaya mengikuti token Sekar.",
          "The library does not bundle third-party editor runtimes. Wrap your editor with the matching class and use .k-editor-content on the editable area so styling follows Sekar tokens.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `// Quill
<div className="k-editor-quill">
  <div className="ql-editor k-editor-content" />
</div>

// TinyMCE
<div className="k-editor-tinymce">
  {/* init: { body_class: "k-editor-content" } */}
</div>

// Summernote
<div className="k-editor-summernote">
  <div id="summernote" />
</div>`,
      },
      {
        kind: "callout",
        tone: "warning",
        title: L("Sanitasi di server tetap wajib", "Server-side sanitization is still required"),
        text: L(
          "Sanitasi paste hanya lapisan baseline. Selalu bersihkan HTML di server sebelum menyimpan atau menampilkan ulang konten dari pengguna lain.",
          "Paste sanitization is only a baseline layer. Always sanitize HTML on the server before storing or re-rendering content from other users.",
        ),
      },
    ],
  },
  {
    id: "datatable",
    title: L("DataTable", "DataTable"),
    description: L(
      "Komponen tabel data lengkap: sorting, pencarian global, filter kolom, seleksi baris, pagination, mode controlled & server-side, dan state loading/kosong.",
      "The full-featured data table: sorting, global search, column filters, row selection, pagination, controlled & server-side modes, and loading/empty states.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Mode bawaan (uncontrolled) mengurus state secara lokal: sorting client-side, pencarian global, filter kolom (opsi manual, opsi turunan otomatis, atau predikat match kustom), seleksi baris + bulk action (toolbarActions), pagination + pemilih ukuran halaman, sticky header (maxHeight), onRowClick, skeleton loading, empty state, dan label yang bisa dilokalkan.",
          "The default (uncontrolled) mode owns state locally: client-side sorting, global search, column filters (manual options, auto-derived options, or custom match predicates), row selection + bulk actions (toolbarActions), pagination + page size selector, sticky header (maxHeight), onRowClick, loading skeleton, empty state, and localizable labels.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import { DataTable, type DataTableColumn } from "@sofronzz/sekar-ui";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "invited";
}

const columns: DataTableColumn<User>[] = [
  { key: "name", header: "Name", accessor: (u) => u.name },
  { key: "email", header: "Email", accessor: (u) => u.email },
  { key: "role", header: "Role", accessor: (u) => u.role },
  { key: "status", header: "Status", accessor: (u) => u.status },
];

export function UsersTable({ users }: { users: User[] }) {
  return (
    <DataTable
      columns={columns}
      data={users}
      rowKey={(u) => u.id}
      searchable
      selectable
      pageSize={10}
      filters={[{ key: "status", label: "Status" }]}
      onSelectionChange={(rows) => console.log(rows)}
    />
  );
}`,
      },
      { kind: "h2", text: L("Mode controlled & server-side", "Controlled & server-side mode") },
      {
        kind: "p",
        text: L(
          "Untuk data dari API, pindahkan kepemilikan state ke parent lewat props controlled: sort/onSortChange, page/onPageChange, pageSize/onPageSizeChange, search/onSearchChange, dan filterValues/onFilterChange. Tambahkan manualSorting, manualPagination, dan/atau manualFiltering agar DataTable tidak mengurutkan, memotong, atau memfilter baris yang kamu kirim; totalRows dipakai untuk menghitung jumlah halaman di manualPagination.",
          "For API-backed data, move state ownership to the parent via controlled props: sort/onSortChange, page/onPageChange, pageSize/onPageSizeChange, search/onSearchChange, and filterValues/onFilterChange. Add manualSorting, manualPagination, and/or manualFiltering so DataTable does not sort, slice, or filter the rows you supply; totalRows is used to compute the page count in manualPagination.",
        ),
      },
      {
        kind: "table",
        head: [L("Prop", "Prop"), L("Fungsi", "Purpose")],
        rows: [
          [
            L("sort / onSortChange / defaultSort", "sort / onSortChange / defaultSort"),
            L(
              "Sort controlled (termasuk null = tanpa sort) atau callback perubahan sort",
              "Controlled sort (including null = unsorted) or sort-change callback",
            ),
          ],
          [
            L("page / onPageChange", "page / onPageChange"),
            L("Halaman aktif 1-based untuk pagination controlled", "1-based active page for controlled pagination"),
          ],
          [
            L("pageSize / onPageSizeChange", "pageSize / onPageSizeChange"),
            L(
              "Ukuran halaman; menyediakan onPageSizeChange membuat pageSize controlled",
              "Page size; providing onPageSizeChange makes pageSize controlled",
            ),
          ],
          [
            L("search / onSearchChange", "search / onSearchChange"),
            L("Nilai pencarian controlled dan callback perubahannya", "Controlled search value and change callback"),
          ],
          [
            L("filterValues / onFilterChange", "filterValues / onFilterChange"),
            L(
              "Nilai filter per kolom (Record<key, string | undefined>) dan callback perubahannya",
              "Per-column filter values (Record<key, string | undefined>) and change callback",
            ),
          ],
          [
            L("manualSorting / manualPagination / manualFiltering", "manualSorting / manualPagination / manualFiltering"),
            L(
              "Lewati sort/slice/filter lokal; baris dianggap sudah diproses server",
              "Skip local sort/slice/filter; rows are assumed to be server-processed",
            ),
          ],
          [
            L("totalRows", "totalRows"),
            L("Total baris seluruh halaman untuk menghitung jumlah halaman server-side", "Total rows across all pages to compute server-side page count"),
          ],
        ],
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import { DataTable, type DataTableSort, type DataTableFilterValues } from "@sofronzz/sekar-ui";

const [sort, setSort] = React.useState<DataTableSort | null>(null);
const [page, setPage] = React.useState(1);
const [pageSize, setPageSize] = React.useState(10);
const [search, setSearch] = React.useState("");
const [filterValues, setFilterValues] = React.useState<DataTableFilterValues>({});

// data sudah difilter, diurutkan, dan dipotong oleh server
<DataTable
  columns={columns}
  data={rows}
  rowKey={(row) => row.id}
  searchable
  search={search}
  onSearchChange={(value) => {
    setSearch(value);
    setPage(1);
  }}
  filters={filters}
  filterValues={filterValues}
  onFilterChange={(values) => {
    setFilterValues(values);
    setPage(1);
  }}
  sort={sort}
  onSortChange={setSort}
  page={page}
  onPageChange={setPage}
  pageSize={pageSize}
  onPageSizeChange={(size) => {
    setPageSize(size);
    setPage(1);
  }}
  totalRows={total}
  manualSorting
  manualPagination
  manualFiltering
  loading={isFetching}
/>`,
      },
      {
        kind: "callout",
        tone: "warning",
        title: L("Reset halaman saat filter berubah", "Reset page when filters change"),
        text: L(
          "Di mode pagination controlled, reset page ke 1 setiap kali search, filterValues, atau pageSize berubah agar tidak landing di halaman kosong.",
          "In controlled pagination mode, reset page to 1 whenever search, filterValues, or pageSize changes so you never land on an empty page.",
        ),
      },
      { kind: "h2", text: L("Preview interaktif", "Interactive preview") },
      {
        kind: "p",
        text: L(
          "Lihat semua fitur DataTable secara langsung di preview dashboard:",
          "See every DataTable feature live in the dashboard preview:",
        ),
      },
      {
        kind: "callout",
        tone: "info",
        title: L("Coba di preview", "Try it in the preview"),
        text: L(
          "Buka halaman Transaksi (#/preview/transactions) untuk mencoba sorting, filter, seleksi, dan pagination.",
          "Open the Transactions page (#/preview/transactions) to try sorting, filters, selection, and pagination.",
        ),
      },
    ],
  },
  {
    id: "nextjs",
    title: L("Next.js", "Next.js"),
    description: L(
      "Entry package sudah memakai directive \"use client\", sehingga komponen bisa langsung dipakai di App Router maupun Pages Router.",
      "The package entry starts with a \"use client\" directive, so components work directly in App Router and Pages Router.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Import CSS sekali di root layout, lalu gunakan komponen dari client component atau page.",
          "Import the CSS once in your root layout, then use components from client components or pages.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `// app/layout.tsx
import "@sofronzz/sekar-ui/styles.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}`,
      },
      {
        kind: "code",
        lang: "tsx",
        code: `// app/dashboard/page.tsx
"use client";

import { Button, Card, CardContent, MetricCard } from "@sofronzz/sekar-ui";

export default function DashboardPage() {
  return (
    <Card>
      <CardContent>
        <MetricCard label="Revenue" value="Rp 125.400.000" trend="+12.5%" />
        <Button className="mt-4">Add data</Button>
      </CardContent>
    </Card>
  );
}`,
      },
      {
        kind: "callout",
        tone: "warning",
        title: L("Catatan font", "Font note"),
        text: L(
          "Jika --k-font-display / --k-font-sans di-override, font bawaan Sekar tidak lagi diunduh. Pastikan font pengganti sudah dimuat sendiri.",
          "If you override --k-font-display / --k-font-sans, the bundled Sekar fonts are no longer downloaded. Make sure your replacement fonts are loaded yourself.",
        ),
      },
    ],
  },
  {
    id: "vite",
    title: L("Vite", "Vite"),
    description: L(
      "Integrasi Vite cukup dengan import stylesheet di entry aplikasi; tidak perlu konfigurasi Tailwind.",
      "Vite integration only needs a stylesheet import in the app entry; no Tailwind configuration required.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Install package, import CSS di main.tsx, lalu render aplikasi.",
          "Install the package, import the CSS in main.tsx, then render the app.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `// src/main.tsx
import "@sofronzz/sekar-ui/styles.css";
import { createRoot } from "react-dom/client";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<App />);`,
      },
      {
        kind: "p",
        text: L(
          "Jika memakai plugin Tailwind sendiri dan ingin memperluas utility, daftarkan preset Sekar di tailwind.config.",
          "If you run your own Tailwind setup and want to extend utilities, register the Sekar preset in tailwind.config.",
        ),
      },
      {
        kind: "code",
        lang: "js",
        code: `// tailwind.config.js
import preset from "@sofronzz/sekar-ui/tailwind-preset";

export default {
  presets: [preset],
  content: [
    "./src/**/*.{ts,tsx}",
    "./node_modules/@sofronzz/sekar-ui/dist/**/*.js",
  ],
};`,
      },
      {
        kind: "list",
        items: [
          L(
            "Import \"@sofronzz/sekar-ui/styles.css\" untuk bundle lengkap (font, token, base, utility).",
            "Import \"@sofronzz/sekar-ui/styles.css\" for the full bundle (fonts, tokens, base, utilities).",
          ),
          L(
            "Atau pakai entry split: tokens.css, base.css, utilities.css.",
            "Or use the split entries: tokens.css, base.css, utilities.css.",
          ),
        ],
      },
    ],
  },
  {
    id: "dark-mode",
    title: L("Dark Mode", "Dark Mode"),
    description: L(
      "Mode light, dark, dan system tersedia lewat SekarProvider atau atribut data-sekar-theme.",
      "Light, dark, and system modes are available via SekarProvider or the data-sekar-theme attribute.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Bungkus aplikasi dengan SekarProvider dan pilih mode. Mode system mengikuti prefers-color-scheme.",
          "Wrap the app with SekarProvider and pick a mode. System mode follows prefers-color-scheme.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import { SekarProvider } from "@sofronzz/sekar-ui";

<SekarProvider mode="system">
  <App />
</SekarProvider>

// mode: "light" | "dark" | "system"`,
      },
      {
        kind: "p",
        text: L(
          "Untuk mencegah flash saat SSR, emit skrip init dari getThemeInitScript di <head>.",
          "To prevent a flash during SSR, emit the init script from getThemeInitScript in <head>.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import { getThemeInitScript } from "@sofronzz/sekar-ui";

const script = getThemeInitScript({ storageKey: "sekar-theme", defaultMode: "system" });

// app/layout.tsx (Next.js)
<head>
  <script dangerouslySetInnerHTML={{ __html: script }} />
</head>`,
      },
      {
        kind: "list",
        items: [
          L(
            "Atribut manual: <html data-sekar-theme=\"dark\"> atau \"system\".",
            "Manual attribute: <html data-sekar-theme=\"dark\"> or \"system\".",
          ),
          L(
            "Semua nama variabel --k-* dipertahankan; dark mode hanya menimpa token semantik warna.",
            "All --k-* variable names are preserved; dark mode only overrides semantic color tokens.",
          ),
          L(
            "Gunakan scope=\"local\" pada SekarProvider untuk tema terisolasi di subtree tertentu.",
            "Use scope=\"local\" on SekarProvider for an isolated theme on a subtree.",
          ),
        ],
      },
    ],
  },
  {
    id: "localization",
    title: L("Localization", "Localization"),
    description: L(
      "Katalog locale bawaan en-US dan id-ID, format Intl, serta override pesan per aplikasi.",
      "Built-in en-US and id-ID locale catalogs, Intl formatting, and per-app message overrides.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Bungkus aplikasi dengan SekarLocaleProvider. Komponen memakai locale untuk tanggal, angka, persentase, dan teks internal.",
          "Wrap your app with SekarLocaleProvider. Components use the locale for dates, numbers, percentages, and internal text.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import { SekarLocaleProvider } from "@sofronzz/sekar-ui";

<SekarLocaleProvider
  locale="id-ID"
  messages={{ common: { close: "Tutup dialog" } }}
>
  <App />
</SekarLocaleProvider>`,
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import { useSekarLocale } from "@sofronzz/sekar-ui";

function Price({ amount }: { amount: number }) {
  const { number, date, locale, dir, messages } = useSekarLocale();
  return (
    <p dir={dir}>
      {number.formatCurrency(amount, "IDR")} · {date.formatDate(new Date())}
    </p>
  );
}`,
      },
      {
        kind: "table",
        head: [L("Kemampuan", "Capability"), L("Contoh", "Example")],
        rows: [
          [L("Locale bawaan", "Built-in locales"), L("en-US, id-ID", "en-US, id-ID")],
          [L("Format angka/uang", "Number/currency"), L("formatNumber, formatCurrency, formatPercent, formatCompact", "formatNumber, formatCurrency, formatPercent, formatCompact")],
          [L("Format tanggal", "Date formatting"), L("formatDate, formatDateTime, formatTime, formatRelativeTime", "formatDate, formatDateTime, formatTime, formatRelativeTime")],
          [L("Arah teks", "Text direction"), L("dir otomatis RTL untuk ar/he/fa/ur", "dir auto RTL for ar/he/fa/ur")],
        ],
      },
    ],
  },
  {
    id: "accessibility",
    title: L("Accessibility", "Accessibility"),
    description: L(
      "Komitmen aksesibilitas Sekar: keyboard, fokus, ARIA, reduced motion, dan pengujian axe.",
      "Sekar's accessibility commitments: keyboard, focus, ARIA, reduced motion, and axe testing.",
    ),
    blocks: [
      {
        kind: "list",
        items: [
          L(
            "Semua komponen interaktif dapat dioperasikan penuh dengan keyboard dan memiliki focus-visible ring.",
            "Every interactive component is fully keyboard operable with a focus-visible ring.",
          ),
          L(
            "Overlay (Dialog, Sheet, Popover, DropdownMenu, ContextMenu, CommandPalette) mengelola fokus, trap saat perlu, dan mengembalikan fokus ke trigger.",
            "Overlays (Dialog, Sheet, Popover, DropdownMenu, ContextMenu, CommandPalette) manage focus, trap when needed, and restore focus to the trigger.",
          ),
          L(
            "Chart menyediakan ringkasan data dan navigasi Arrow/Home/End untuk inspeksi nilai.",
            "Charts provide a data summary and Arrow/Home/End navigation to inspect values.",
          ),
          L(
            "Animasi menghormati prefers-reduced-motion lewat utility motion-reduce dan CSS override.",
            "Animations respect prefers-reduced-motion via motion-reduce utilities and CSS overrides.",
          ),
        ],
      },
      {
        kind: "callout",
        tone: "info",
        title: L("Label aksesibel", "Accessible names"),
        text: L(
          "Selalu berikan aria-label, aria-labelledby, atau <label> yang terhubung untuk trigger, input, slider, dan popover. Library menyediakan label lokal bawaan untuk teks internal.",
          "Always provide aria-label, aria-labelledby, or an associated <label> for triggers, inputs, sliders, and popovers. The library supplies localized built-in labels for internal text.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import { Slider, Popover, PopoverTrigger, PopoverContent, Button } from "@sofronzz/sekar-ui";

<Slider defaultValue={[40]} aria-label="Volume" />

<Popover>
  <PopoverTrigger asChild>
    <Button>Detail</Button>
  </PopoverTrigger>
  <PopoverContent aria-label="Detail akun">…</PopoverContent>
</Popover>`,
      },
    ],
  },
  {
    id: "composition",
    title: L("Composition", "Composition"),
    description: L(
      "Pola komposisi: bagian-bagian komponen, asChild untuk router link, dan className untuk kustomisasi.",
      "Composition patterns: component parts, asChild for router links, and className customization.",
    ),
    blocks: [
      {
        kind: "p",
        text: L(
          "Komponen kompleks diekspor sebagai beberapa bagian (root, trigger, content) yang dirangkai sesuai kebutuhan.",
          "Complex components are exported as parts (root, trigger, content) composed as needed.",
        ),
      },
      {
        kind: "code",
        lang: "tsx",
        code: `import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@sofronzz/sekar-ui";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Aksi</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem onSelect={handleEdit}>Edit</DropdownMenuItem>
    <DropdownMenuItem onSelect={handleDelete}>Hapus</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      },
      {
        kind: "list",
        items: [
          L(
            "NavigationItem, BreadcrumbLink, PopoverTrigger, dan trigger lain mendukung asChild agar dapat merender router Link tanpa kehilangan gaya.",
            "NavigationItem, BreadcrumbLink, PopoverTrigger, and other triggers support asChild so they can render a router Link without losing styles.",
          ),
          L(
            "Semua komponen meneruskan className dan atribut HTML native; gunakan cn() untuk merge class aman.",
            "All components forward className and native HTML attributes; use cn() for safe class merging.",
          ),
          L(
            "Komposisi lintas komponen diperbolehkan selama pemilik landmark/heading jelas (mis. Card berisi DataTable).",
            "Cross-component composition is allowed as long as landmark/heading ownership is clear (e.g. Card containing a DataTable).",
          ),
        ],
      },
    ],
  },
  {
    id: "migration",
    title: L("Migration", "Migration"),
    description: L(
      "Panduan migrasi ke 1.4.x: komponen baru, perubahan API, dan catatan kompatibilitas.",
      "Upgrade guide to 1.4.x: new components, API changes, and compatibility notes.",
    ),
    blocks: [
      {
        kind: "h2",
        text: L("Dari 1.3.x ke 1.4.x", "From 1.3.x to 1.4.x"),
      },
      {
        kind: "p",
        text: L(
          "1.4.0 bersifat aditif dan kompatibel mundur. Tidak ada breaking change untuk pemakaian komponen yang sudah ada.",
          "1.4.0 is additive and backward compatible. There are no breaking changes for existing component usage.",
        ),
      },
      {
        kind: "list",
        items: [
          L(
            "Komponen baru: Avatar/AvatarGroup, Breadcrumb, RadioGroup, Slider, Popover, HoverCard, ScrollArea, ContextMenu, Menubar, DateCalendar, DateRangePicker, CommandPalette, Resizable, TreeView.",
            "New components: Avatar/AvatarGroup, Breadcrumb, RadioGroup, Slider, Popover, HoverCard, ScrollArea, ContextMenu, Menubar, DateCalendar, DateRangePicker, CommandPalette, Resizable, TreeView.",
          ),
          L(
            "Kalender diekspor sebagai DateCalendar agar tidak bentrok dengan ikon Calendar yang sudah ada.",
            "The calendar is exported as DateCalendar so it does not collide with the existing Calendar icon.",
          ),
          L(
            "DataTable mendapat multi-sort, visibilitas/urutan/resize kolom, row expansion, sticky columns, dan virtualization opsional (butuh maxHeight).",
            "DataTable gained multi-sort, column visibility/ordering/resizing, row expansion, sticky columns, and optional virtualization (requires maxHeight).",
          ),
          L(
            "Chart mendapat format locale, maxAxisLabels, clamping tooltip, memoized geometry, dan data-slot.",
            "Charts gained locale formatting, maxAxisLabels, tooltip clamping, memoized geometry, and data-slot.",
          ),
          L(
            "CSS entry split baru (tokens.css, base.css, utilities.css) bersifat aditif; styles.css tetap bundle default.",
            "The new split CSS entries (tokens.css, base.css, utilities.css) are additive; styles.css remains the default bundle.",
          ),
          L(
            "Dependency internal @radix-ui/react-slot yang tidak terpakai dihapus; tidak memengaruhi API publik.",
            "The unused internal @radix-ui/react-slot dependency was removed; public API is unaffected.",
          ),
        ],
      },
      {
        kind: "callout",
        tone: "info",
        title: L("Tree-shaking", "Tree-shaking"),
        text: L(
          "Sejak 1.4.0, import satu komponen hanya menarik chunk komponen tersebut dan dependensinya (Button-only ~30 kB, 10 kB gzip).",
          "Since 1.4.0, importing a single component only pulls that component and its dependencies (Button-only ~30 kB, 10 kB gzip).",
        ),
      },
    ],
  },
  {
    id: "troubleshooting",
    title: L("Troubleshooting", "Troubleshooting"),
    description: L(
      "Solusi cepat untuk masalah umum saat integrasi: CSS, SSR, font, ikon, dan aksesibilitas.",
      "Quick fixes for common integration issues: CSS, SSR, fonts, icons, and accessibility.",
    ),
    blocks: [
      {
        kind: "h2",
        text: L("Komponen tampak tanpa gaya", "Components appear unstyled"),
      },
      {
        kind: "list",
        items: [
          L(
            "Pastikan \"@sofronzz/sekar-ui/styles.css\" di-import sekali di entry aplikasi / root layout.",
            "Make sure \"@sofronzz/sekar-ui/styles.css\" is imported once in the app entry / root layout.",
          ),
          L(
            "Jika Tailwind sendiri aktif, tambahkan ./node_modules/@sofronzz/sekar-ui/dist/**/*.js ke content atau gunakan preset.",
            "If you run your own Tailwind, add ./node_modules/@sofronzz/sekar-ui/dist/**/*.js to content or use the preset.",
          ),
        ],
      },
      {
        kind: "h2",
        text: L("Flash tema saat SSR", "Theme flash during SSR"),
      },
      {
        kind: "p",
        text: L(
          "Gunakan getThemeInitScript di <head> dan pilih mode system/light/dark pada SekarProvider.",
          "Use getThemeInitScript in <head> and pick system/light/dark on SekarProvider.",
        ),
      },
      {
        kind: "h2",
        text: L("Calendar bukan komponen", "Calendar is not a component"),
      },
      {
        kind: "p",
        text: L(
          "Nama Calendar adalah ikon. Import DateCalendar untuk komponen kalender.",
          "The Calendar name is an icon. Import DateCalendar for the calendar component.",
        ),
      },
      {
        kind: "h2",
        text: L("DataTable virtualization tidak bekerja", "DataTable virtualization is not working"),
      },
      {
        kind: "p",
        text: L(
          "Virtualization membutuhkan prop maxHeight agar container punya tinggi scroll; tanpa itu tabel merender semua baris.",
          "Virtualization requires the maxHeight prop so the container has a scroll height; otherwise the table renders all rows.",
        ),
      },
      {
        kind: "h2",
        text: L("Font berubah setelah override", "Fonts changed after override"),
      },
      {
        kind: "p",
        text: L(
          "Jika mengganti --k-font-display / --k-font-sans, font bawaan tidak diunduh lagi — muat font pengganti sendiri.",
          "If you replace --k-font-display / --k-font-sans, bundled fonts are no longer downloaded — load your replacement fonts yourself.",
        ),
      },
      {
        kind: "h2",
        text: L("Atribut aria hilang pada trigger", "Missing aria attributes on triggers"),
      },
      {
        kind: "p",
        text: L(
          "Saat memakai asChild, pastikan child adalah satu elemen yang meneruskan props (mis. <a>, Link, atau Button) dan tidak menimpa aria-*.",
          "When using asChild, make sure the child is a single prop-forwarding element (e.g. <a>, Link, or Button) and does not override aria-*.",
        ),
      },
    ],
  },
];

/** Section virtual yang dirender sebagai referensi komponen live. */
export const DOCS_COMPONENTS_ITEM = {
  id: "components",
  to: "/docs/components",
  title: L("Components", "Components"),
  description: L(
    "Referensi seluruh komponen dengan preview interaktif dan contoh kode.",
    "Reference for every component with interactive previews and code examples.",
  ),
} as const;

/** Halaman intro dokumentasi (docs home). */
export const DOCS_OVERVIEW_ITEM = {
  id: "overview",
  to: "/docs",
  title: L("Overview", "Overview"),
} as const;

/** Halaman riwayat rilis yang diambil dari GitHub Releases. */
export const DOCS_RELEASES_ITEM = {
  id: "releases",
  to: "/docs/releases",
  title: L("Releases", "Releases"),
  description: L(
    "Riwayat rilis Sekar UI yang diambil otomatis dari GitHub Releases.",
    "Sekar UI release history fetched automatically from GitHub Releases.",
  ),
} as const;

/** Kelompok navigasi sidebar docs. */
export type DocNavGroupId = "start" | "guides" | "reference";

/** Label kelompok navigasi docs (urutan tampil). */
export const DOC_NAV_GROUPS: Array<{ id: DocNavGroupId; title: Localized }> = [
  { id: "start", title: L("Memulai", "Getting started") },
  { id: "guides", title: L("Panduan", "Guides") },
  { id: "reference", title: L("Components", "Components") },
];

/** Satu entri navigasi docs. */
export interface DocNavEntry {
  id: string;
  to: string;
  title: Localized;
  group: DocNavGroupId;
}

/** Daftar navigasi sidebar docs (urutan tampil, juga dipakai prev/next). */
export const DOC_NAV: DocNavEntry[] = [
  { id: "overview", to: "/docs", title: DOCS_OVERVIEW_ITEM.title, group: "start" },
  {
    id: "getting-started",
    to: "/docs/getting-started",
    title: DOC_SECTIONS[0]!.title,
    group: "start",
  },
  ...DOC_SECTIONS.slice(1).map((section) => ({
    id: section.id,
    to: `/docs/${section.id}`,
    title: section.title,
    group: "guides" as const,
  })),
  { id: "releases", to: "/docs/releases", title: DOCS_RELEASES_ITEM.title, group: "guides" },
  { id: "components", to: "/docs/components", title: DOCS_COMPONENTS_ITEM.title, group: "reference" },
];

/** Label umum UI situs (dwibahasa). */
export const UI = {
  navHome: L("Beranda", "Home"),
  navDocs: L("Docs", "Docs"),
  navPreview: L("Preview", "Preview"),
  openPreview: L("Buka live preview", "Open live preview"),
  copy: L("Salin", "Copy"),
  copied: L("Tersalin!", "Copied!"),
  copyAria: L("Salin ke clipboard", "Copy to clipboard"),
  installLabel: L("Install dengan satu perintah", "Install with one command"),
  docsEyebrow: L("Dokumentasi", "Documentation"),
  docsTitle: L("Dokumentasi Sekar UI", "Sekar UI Documentation"),
  docsSubtitle: L(
    "Pelajari cara install, memakai komponen, mengatur token, dan menyesuaikan tema.",
    "Learn how to install, use components, configure tokens, and customize the theme.",
  ),
  docsNavAria: L("Navigasi dokumentasi", "Docs navigation"),
  docsPrevious: L("Sebelumnya", "Previous"),
  docsNext: L("Berikutnya", "Next"),
  docsAnchorAria: L("Tautan ke bagian ini", "Link to this section"),
  docsCopyPage: L("Salin Halaman", "Copy Page"),
  docsViewMarkdown: L("Lihat sebagai Markdown", "View as Markdown"),
  docsOpenInV0: L("Buka di v0", "Open in v0"),
  docsOpenInChatGPT: L("Buka di ChatGPT", "Open in ChatGPT"),
  docsOpenInClaude: L("Buka di Claude", "Open in Claude"),
  docsOpenInScira: L("Buka di Scira", "Open in Scira"),
  docsPreviewTab: L("Preview", "Preview"),
  docsCodeTab: L("Kode", "Code"),
  docsBackToDocs: L("Kembali ke dokumentasi", "Back to documentation"),
  featuresEyebrow: L("Kenapa Sekar UI", "Why Sekar UI"),
  featuresTitle: L("Semua yang dibutuhkan dashboard", "Everything a dashboard needs"),
  featuresSubtitle: L(
    "Dari token desain sampai komponen kompleks, semuanya satu bahasa visual.",
    "From design tokens to complex components, all in one visual language.",
  ),
  showcaseEyebrow: L("Komponen", "Components"),
  showcaseTitle: L("Live, bukan screenshot", "Live, not screenshots"),
  showcaseSubtitle: L(
    "Semua contoh di halaman ini dirender langsung dengan komponen Sekar UI.",
    "Every example on this page is rendered live with Sekar UI components.",
  ),
  galleryEyebrow: L("Preview Dashboard", "Dashboard Preview"),
  galleryTitle: L("Lihat dashboard lengkapnya", "See the full dashboard"),
  gallerySubtitle: L(
    "Preview interaktif berisi halaman dashboard, transaksi, pengguna, produk, analitik, komponen, dan template email. Klik kartu untuk membuka versi live-nya.",
    "An interactive preview with dashboard, transactions, users, products, analytics, components, and email template pages. Click a card to open its live version.",
  ),
  docsTeaserEyebrow: L("Mulai cepat", "Quick start"),
  docsTeaserTitle: L("Terpasang dalam hitungan detik", "Up and running in seconds"),
  docsTeaserSubtitle: L(
    "Satu package, satu import CSS, lalu susun dashboard sesuai kebutuhan.",
    "One package, one CSS import, then compose your dashboard.",
  ),
  docsTeaserCta: L("Baca dokumentasi lengkap", "Read the full docs"),
  liveEyebrow: L("Live Preview", "Live Preview"),
  liveTitle: L("Coba langsung di halaman ini", "Try it right on this page"),
  liveSubtitle: L(
    "Preview interaktif di bawah dirender live oleh Sekar UI. Pilih tab untuk melihat dashboard, CMS, atau Theme Playground tanpa meninggalkan halaman ini.",
    "The interactive preview below is rendered live by Sekar UI. Switch tabs to explore the dashboard, CMS, or Theme Playground without leaving this page.",
  ),
  liveOpen: L("Buka layar penuh", "Open full screen"),
  liveReload: L("Muat ulang", "Reload"),
  liveNote: L(
    "Interaktif · klik dan scroll di dalam preview",
    "Interactive · click and scroll inside the preview",
  ),
  donateEyebrow: L("Dukung Sekar UI", "Support Sekar UI"),
  donateTitle: L("Bantu proyek ini terus berkembang", "Help this project keep growing"),
  donateSubtitle: L(
    "Sekar UI gratis dan open source (MIT). Kalau library ini membantu pekerjaanmu, dukunganmu membantu biaya pengembangan, dokumentasi, dan komponen baru.",
    "Sekar UI is free and open source (MIT). If it helps your work, your support funds development, documentation, and new components.",
  ),
  donateBenefit1: L("Komponen & template baru", "New components & templates"),
  donateBenefit2: L("Dokumentasi dan contoh yang lebih lengkap", "More complete docs and examples"),
  donateBenefit3: L("Maintenance dan rilis rutin", "Ongoing maintenance and releases"),
  donateCta: L("Traktir kopi via Ko-fi", "Buy me a coffee on Ko-fi"),
  donateSecondary: L("Lihat repository", "View repository"),
  donateNote: L(
    "Setiap dukungan sangat berarti untuk menjaga proyek ini tetap aktif dan gratis.",
    "Every bit of support helps keep this project active and free.",
  ),
  footerTagline: L(
    "React admin dashboard UI library. Design tokens, komponen, ikon, dan CSS terkompilasi dalam satu package.",
    "React admin dashboard UI library. Design tokens, components, icons, and compiled CSS in one package.",
  ),
  footerDocs: L("Dokumentasi", "Documentation"),
  footerPreview: L("Preview Dashboard", "Dashboard Preview"),
  footerRepo: L("GitHub", "GitHub"),
  footerNpm: L("npm", "npm"),
  footerDonate: L("Donasi", "Donate"),
  notFoundTitle: L("Halaman tidak ditemukan", "Page not found"),
  notFoundDesc: L(
    "Tautan yang kamu buka tidak tersedia. Coba kembali ke beranda atau buka dokumentasi.",
    "The link you opened is not available. Try going back home or opening the docs.",
  ),
  backHome: L("Kembali ke beranda", "Back to home"),
  groupComponents: L("Kelompok", "Group"),
  componentCount: L("{count} komponen", "{count} components"),
  usageTitle: L("Cara pakai", "Usage"),
  searchComponents: L("Cari komponen…", "Search components…"),
  noComponents: L("Tidak ada komponen yang cocok.", "No matching components."),
  openInPreview: L("Coba di preview", "Try in preview"),
  languageAria: L("Ganti bahasa", "Switch language"),
  docsDetailBack: L("← Semua komponen", "← All components"),
  docsDetailInstall: L("Instalasi & import", "Install & import"),
  docsDetailPlayground: L("Playground interaktif", "Interactive playground"),
  docsDetailVariants: L("Varian", "Variants"),
  docsDetailSizes: L("Ukuran", "Sizes"),
  docsDetailStates: L("State", "States"),
  docsDetailProps: L("Referensi API", "API reference"),
  docsDetailPropsEmpty: L(
    "Komponen ini menerima atribut HTML native tanpa prop tambahan.",
    "This component accepts native HTML attributes without extra props.",
  ),
  docsDetailProp: L("Prop", "Prop"),
  docsDetailType: L("Tipe", "Type"),
  docsDetailDesc: L("Deskripsi", "Description"),
  docsDetailExtends: L("Menerima juga:", "Also accepts:"),
  docsDetailAccessibility: L("Aksesibilitas", "Accessibility"),
  docsDetailResponsive: L("Perilaku responsif", "Responsive behavior"),
  docsDetailReset: L("Reset", "Reset"),
  docsDetailRequired: L("wajib", "required"),
  docsDetailOptional: L("opsional", "optional"),
  docsDetailPlaygroundTitle: L("Atur props", "Tune props"),
  docsDetailGeneratedCode: L("Kode hasil playground", "Generated code"),
  docsDetailNoPlayground: L(
    "Playground interaktif belum tersedia untuk komponen ini; gunakan preview dan contoh kode di atas.",
    "An interactive playground is not available for this component yet; use the preview and code example above.",
  ),
  docsDetailViewProps: L("Lihat dokumentasi", "Read docs"),
} as const;
