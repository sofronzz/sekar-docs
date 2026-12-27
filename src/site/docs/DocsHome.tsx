import * as React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Clock,
  Code,
  CodeBlock,
  Edit,
  FileText,
  Globe,
  Image,
  Layers,
  LayoutDashboard,
  Package,
  SekarLogo,
  Sparkles,
  Tag,
  buttonVariants,
  cn,
} from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { COMPONENT_DOCS } from "../../views/components/registry";
import { InstallCommand } from "../components/InstallCommand";
import {
  DOCS_COMPONENTS_ITEM,
  DOCS_RELEASES_ITEM,
  DOC_SECTIONS,
  QUICK_START_SNIPPET,
  SITE,
  UI,
} from "../content";
import { useLatestVersion, useReleases } from "../../lib/releases";

/** One topic card in the documentation map. */
interface TopicCard {
  id: string;
  to: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

/** Number of custom icons bundled with the Sekar UI package. */
const ICON_COUNT = "60+";

/**
 * Sekar UI documentation intro page (`/docs`).
 *
 * Works like a landing page for other UI library docs: introduces Sekar UI,
 * shows the install command, brief package stats, the documentation topic map,
 * a quick start, and latest release highlights from GitHub.
 */
export function DocsHome() {
  const { pick, lang, t } = useLanguage();
  const version = useLatestVersion();
  const { releases } = useReleases();

  const stableReleases = React.useMemo(
    () => releases.filter((release) => !release.prerelease && !release.draft),
    [releases],
  );
  const latest = stableReleases[0];
  const latestDate = latest
    ? new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(latest.publishedAt))
    : "";

  const topics = React.useMemo<TopicCard[]>(() => {
    const [gettingStarted, ...guides] = DOC_SECTIONS;
    const guideIcons: Record<string, React.ComponentType<{ className?: string }>> = {
      tokens: Tag,
      theming: Sparkles,
      icons: Image,
      "rich-text-editor": Edit,
      datatable: LayoutDashboard,
      nextjs: Globe,
      vite: Code,
      "dark-mode": Sparkles,
      localization: Globe,
      composition: Layers,
    };
    const items: TopicCard[] = [];
    if (gettingStarted) {
      items.push({
        id: gettingStarted.id,
        to: "/docs/getting-started",
        title: pick(gettingStarted.title),
        description: pick(gettingStarted.description),
        icon: Package,
      });
    }
    for (const section of guides) {
      items.push({
        id: section.id,
        to: `/docs/${section.id}`,
        title: pick(section.title),
        description: pick(section.description),
        icon: guideIcons[section.id] ?? FileText,
      });
    }
    items.push({
      id: "components",
      to: "/docs/components",
      title: pick(DOCS_COMPONENTS_ITEM.title),
      description: pick(DOCS_COMPONENTS_ITEM.description),
      icon: Layers,
    });
    items.push({
      id: "releases",
      to: "/docs/releases",
      title: pick(DOCS_RELEASES_ITEM.title),
      description: pick(DOCS_RELEASES_ITEM.description),
      icon: Clock,
    });
    return items;
  }, [pick]);

  const stats = [
    { value: String(COMPONENT_DOCS.length), label: t("docsHome.statComponents") },
    { value: ICON_COUNT, label: t("docsHome.statIcons") },
    { value: "170+", label: t("docsHome.statTokens") },
    { value: String(stableReleases.length || 1), label: t("docsHome.statReleases") },
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Docs hero */}
      <section className="k-panel grid gap-5 p-5 md:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border-2 border-border-strong bg-surface px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong shadow-pop-sm">
              <FileText className="h-3.5 w-3.5" />
              {t("docsHome.eyebrow")}
            </span>
            <span className="inline-flex w-fit items-center rounded-full border-2 border-border-strong bg-accent px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-wider text-[color:var(--k-color-accent-text)] shadow-pop-sm">
              v{version}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <SekarLogo className="h-14 w-14 shrink-0 md:h-16 md:w-16" />
            <h1 className="text-2xl font-bold leading-[1.1] tracking-tight text-content md:text-4xl">
              {t("docsHome.title")}
            </h1>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-content-muted md:text-base">
            {t("docsHome.subtitle")}
          </p>

          <div className="flex flex-col gap-1.5">
            <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
              {t("docsHome.installLabel")}
            </span>
            <InstallCommand command={SITE.installCommand} />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/docs/getting-started"
              className={cn(buttonVariants({ variant: "primary", size: "md" }), "gap-1.5")}
            >
              {t("docsHome.getStarted")}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/docs/components"
              className={buttonVariants({ variant: "secondary", size: "md" })}
            >
              {t("docsHome.browseComponents")}
            </Link>
            <Link to="/preview" className={buttonVariants({ variant: "outline", size: "md" })}>
              {t("docsHome.openPreview")}
            </Link>
          </div>
        </div>

        <div className="k-panel-alt flex flex-col gap-3 p-4">
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <div key={stat.label} className="k-panel flex flex-col gap-0.5 p-3">
                <span className="font-display text-xl font-bold text-accent-strong md:text-2xl">
                  {stat.value}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="k-panel flex flex-col gap-2 p-3">
            <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
              {t("docsHome.latestTitle")}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border-2 border-border-strong bg-accent-soft px-2 py-0.5 font-mono text-xs font-bold text-accent-strong">
                {latest?.tag ?? `v${version}`}
              </span>
              {latestDate ? (
                <span className="text-xs text-content-muted">{latestDate}</span>
              ) : null}
            </div>
            {latest ? (
              <p className="line-clamp-3 text-xs leading-relaxed text-content-muted">
                {latest.name ?? latest.tag}
              </p>
            ) : null}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/docs/releases"
                className="inline-flex items-center gap-1 font-display text-xs font-semibold text-accent-strong underline decoration-2 underline-offset-2 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                {t("docsHome.releasesLink")}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={SITE.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm text-xs text-content-muted underline decoration-2 underline-offset-2 hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                GitHub
              </a>
            </div>
          </div>
          <p className="text-[11px] leading-relaxed text-content-muted">
            {t("docsHome.latestNote")}
          </p>
        </div>
      </section>

      {/* Documentation topic map */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-lg font-bold tracking-tight text-content">
            {t("docsHome.mapTitle")}
          </h2>
          <p className="text-sm text-content-muted">{t("docsHome.mapSubtitle")}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <Link
                key={topic.id}
                to={topic.to}
                className="group flex flex-col gap-2 rounded-lg border-2 border-border-strong bg-surface p-4 shadow-pop-sm transition-[transform,box-shadow] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-border-strong bg-accent-soft text-accent-strong shadow-pop-sm">
                    <Icon className="h-4 w-4" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-content-muted transition-colors group-hover:text-accent-strong" />
                </div>
                <span className="font-display text-sm font-bold text-content group-hover:text-accent-strong">
                  {topic.title}
                </span>
                <span className="text-xs leading-relaxed text-content-muted">
                  {topic.description}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Quick start */}
      <section className="k-panel-alt flex flex-col gap-3 p-4 md:p-5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md border-2 border-border-strong bg-surface text-accent-strong shadow-pop-sm">
            <Code className="h-4 w-4" />
          </span>
          <h2 className="font-display text-base font-bold tracking-tight text-content">
            {t("docsHome.quickStartTitle")}
          </h2>
        </div>
        <CodeBlock
          code={QUICK_START_SNIPPET}
          lang="tsx"
          labels={{
            copy: pick(UI.copy),
            copied: pick(UI.copied),
            copyAria: pick(UI.copyAria),
          }}
        />
      </section>

      <nav
        aria-label={pick(UI.docsNavAria)}
        className="flex flex-wrap items-center gap-3 border-t-2 border-border pt-4"
      >
        <Link
          to="/docs/getting-started"
          className="inline-flex items-center gap-1 font-display text-sm font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
        >
          {pick(DOC_SECTIONS[0]?.title ?? UI.navDocs)}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </nav>
    </div>
  );
}
