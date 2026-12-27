import * as React from "react";
import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import { Clock, FileText, Home, Layers, Menu, Package, SekarLogo } from "@sofronzz/sekar-ui";
import {
  Badge,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  buttonVariants,
  cn,
} from "@sofronzz/sekar-ui";
import { Scene } from "../components/Scene";
import { useLanguage, type Localized } from "../i18n";
import { useLatestVersion } from "../lib/releases";
import { SITE, UI } from "./content";
import { LanguageSwitch } from "./components/LanguageSwitch";

/** Old dashboard route prefixes redirected to `/preview`. */
const LEGACY_PREFIXES = [
  "transactions",
  "users",
  "products",
  "analytics",
  "settings",
  "icons",
  "components",
  "pages",
  "mail",
];

/** Primary navigation for the public site. */
const NAV_ITEMS: Array<{
  to: string;
  label: Localized;
  icon: React.ComponentType<{ className?: string }>;
  match: (pathname: string) => boolean;
}> = [
  {
    to: "/",
    label: UI.navHome,
    icon: Home,
    match: (pathname) => pathname === "/",
  },
  {
    to: "/docs",
    label: UI.navDocs,
    icon: FileText,
    match: (pathname) =>
      pathname === "/docs" ||
      (pathname.startsWith("/docs/") &&
        !pathname.startsWith("/docs/components") &&
        pathname !== "/docs/releases"),
  },
  {
    to: "/docs/components",
    label: UI.navComponents,
    icon: Package,
    match: (pathname) =>
      pathname === "/docs/components" || pathname.startsWith("/docs/components/"),
  },
  {
    to: "/preview",
    label: UI.navPreview,
    icon: Layers,
    match: (pathname) => pathname === "/preview" || pathname.startsWith("/preview/"),
  },
  {
    to: "/docs/releases",
    label: UI.navReleases,
    icon: Clock,
    match: (pathname) => pathname === "/docs/releases",
  },
];

/** Footer link classes for consistency and a focus ring. */
const FOOTER_LINK_CLASS =
  "rounded-sm text-sm text-content-muted transition-colors hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong";

/** Public site sticky navbar: logo, main menu, language toggle, and CTA. */
function SiteNavbar() {
  const { pick } = useLanguage();
  const { pathname } = useLocation();
  const version = useLatestVersion();

  return (
    <header className="k-panel sticky top-3 z-30 flex items-center gap-2 px-3 py-2 shadow-pop-md">
      <Link
        to="/"
        className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
      >
        <SekarLogo className="h-11 w-11 shrink-0" />
        <span className="font-display text-sm font-bold uppercase tracking-wider text-content">
          SEKAR UI
        </span>
        <Badge variant="accent" size="sm" className="hidden sm:inline-flex">
          v{version}
        </Badge>
      </Link>

      <nav aria-label={pick(UI.primaryNavAria)} className="ml-3 hidden items-center gap-1 lg:flex">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.match(pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-md border-2 px-2.5 font-display text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
                active
                  ? "border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm"
                  : "border-transparent text-content-muted hover:bg-surface-alt hover:text-content",
              )}
            >
              <Icon className="h-4 w-4" />
              {pick(item.label)}
            </Link>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        <a
          href={SITE.npmUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden h-9 items-center rounded-md border-2 border-transparent px-2 font-display text-sm font-semibold text-content-muted transition-colors hover:bg-surface-alt hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong sm:inline-flex"
        >
          npm
        </a>
        <a
          href={SITE.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="hidden h-9 items-center rounded-md border-2 border-transparent px-2 font-display text-sm font-semibold text-content-muted transition-colors hover:bg-surface-alt hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong sm:inline-flex"
        >
          GitHub
        </a>
        <LanguageSwitch />

        {/* Mobile menu */}
        <div className="lg:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Menu"
                className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-border-strong bg-surface text-content shadow-pop-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <Menu className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Menu</DropdownMenuLabel>
              {NAV_ITEMS.map((item) => (
                <DropdownMenuItem key={item.to} asChild>
                  <Link to={item.to}>{pick(item.label)}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <a href={SITE.repoUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={SITE.npmUrl} target="_blank" rel="noreferrer">
                  npm
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

/** Public site footer with quick links. */
function SiteFooter() {
  const { pick } = useLanguage();
  const version = useLatestVersion();
  return (
    <footer className="k-panel mt-2 flex flex-col gap-4 p-4 md:flex-row md:items-start md:justify-between">
      <div className="flex max-w-md flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <SekarLogo className="h-9 w-9 shrink-0" />
          <span className="font-display text-sm font-bold uppercase tracking-wider text-content">
            Sekar UI
          </span>
        </div>
        <p className="text-xs text-content-muted">{pick(UI.footerTagline)}</p>
        <p className="text-[11px] uppercase tracking-wider text-content-muted">
          v{version} · MIT License · React 18+
        </p>
      </div>

      <div className="flex flex-wrap gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.footerDocs)}
          </span>
          <Link to="/docs/getting-started" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerGettingStarted)}
          </Link>
          <Link to="/docs/components" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerComponents)}
          </Link>
          <Link to="/docs/tokens" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerTokens)}
          </Link>
          <Link to="/docs/theming" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerTheming)}
          </Link>
          <Link to="/docs/dark-mode" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerDarkMode)}
          </Link>
          <Link to="/docs/localization" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerLocalization)}
          </Link>
          <Link to="/docs/releases" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerReleases)}
          </Link>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.footerPreview)}
          </span>
          <Link to="/preview" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerDashboard)}
          </Link>
          <Link to="/preview/transactions" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerTransactions)}
          </Link>
          <Link to="/preview/analytics" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerAnalytics)}
          </Link>
          <Link to="/preview/cms/posts" className={FOOTER_LINK_CLASS}>
            {pick(UI.footerCms)}
          </Link>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.footerProject)}
          </span>
          <a
            href={SITE.repoUrl}
            target="_blank"
            rel="noreferrer"
            className={FOOTER_LINK_CLASS}
          >
            {pick(UI.footerRepo)}
          </a>
          <a
            href={SITE.releasesUrl}
            target="_blank"
            rel="noreferrer"
            className={FOOTER_LINK_CLASS}
          >
            {pick(UI.footerReleases)}
          </a>
          <a
            href={SITE.issuesUrl}
            target="_blank"
            rel="noreferrer"
            className={FOOTER_LINK_CLASS}
          >
            {pick(UI.footerIssues)}
          </a>
          <a
            href={SITE.contributingUrl}
            target="_blank"
            rel="noreferrer"
            className={FOOTER_LINK_CLASS}
          >
            {pick(UI.footerContributing)}
          </a>
          <a
            href={SITE.npmUrl}
            target="_blank"
            rel="noreferrer"
            className={FOOTER_LINK_CLASS}
          >
            {pick(UI.footerNpm)}
          </a>
          <a
            href={SITE.licenseUrl}
            target="_blank"
            rel="noreferrer"
            className={FOOTER_LINK_CLASS}
          >
            {pick(UI.footerLicense)}
          </a>
          <a
            href={SITE.sponsorUrl}
            target="_blank"
            rel="noreferrer"
            className={FOOTER_LINK_CLASS}
          >
            {pick(UI.footerDonate)}
          </a>
        </div>
      </div>
    </footer>
  );
}

/** 404 page for the public site. */
export function NotFoundPage() {
  const { pick } = useLanguage();
  return (
    <div className="k-panel flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="font-display text-5xl font-bold text-accent-strong">404</span>
      <h1 className="text-2xl font-bold text-content">{pick(UI.notFoundTitle)}</h1>
      <p className="max-w-md text-sm text-content-muted">{pick(UI.notFoundDesc)}</p>
      <Link to="/" className={cn(buttonVariants({ variant: "primary", size: "md" }), "mt-2")}>
        {pick(UI.backHome)}
      </Link>
    </div>
  );
}

/**
 * Site catch-all route resolver.
 *
 * Old dashboard routes (before moving to `/preview`) are redirected
 * automatically so old bookmarks keep working; otherwise show the 404 page.
 */
export function LegacyOrNotFound() {
  const location = useLocation();
  const first = location.pathname.split("/")[1] ?? "";
  if (LEGACY_PREFIXES.includes(first)) {
    return <Navigate to={`/preview${location.pathname}${location.search}`} replace />;
  }
  return <NotFoundPage />;
}

/**
 * Public site layout: `<Scene />` background, sticky navbar, content, footer.
 *
 * Also resets scroll to the top whenever the path changes so navigating
 * between site pages feels like a regular page transition.
 */
export function SiteLayout() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div className="relative min-h-screen p-3 md:p-4">
      <Scene />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-4">
        <SiteNavbar />
        <main>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
