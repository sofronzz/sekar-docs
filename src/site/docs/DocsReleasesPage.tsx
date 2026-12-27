import * as React from "react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Badge,
  Button,
  ContentState,
  Refresh,
} from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import {
  formatReleaseDate,
  getLatestStableRelease,
  useReleases,
  type ReleaseInfo,
} from "../../lib/releases";
import { UI } from "../content";
import { DocsBreadcrumb } from "./DocsBreadcrumb";
import { ReleaseMarkdown } from "./ReleaseMarkdown";

/** Card for a single release in the release history accordion. */
function ReleaseEntry({
  release,
  isLatest,
}: {
  release: ReleaseInfo;
  isLatest: boolean;
}) {
  const { t, lang } = useLanguage();
  const date = formatReleaseDate(release.publishedAt, lang);

  return (
    <AccordionItem value={release.tag}>
      <AccordionTrigger>
        <span className="flex min-w-0 flex-wrap items-center gap-2 text-left">
          <span className="rounded-md border-2 border-border-strong bg-accent-soft px-2 py-0.5 font-mono text-xs font-bold text-accent-strong">
            {release.tag}
          </span>
          {isLatest ? (
            <Badge variant="success" size="sm">
              {t("releases.latest")}
            </Badge>
          ) : null}
          {release.prerelease ? (
            <Badge variant="warning" size="sm">
              {t("releases.prerelease")}
            </Badge>
          ) : null}
          {release.name && release.name !== release.tag ? (
            <span className="truncate font-display text-sm font-semibold text-content">
              {release.name}
            </span>
          ) : null}
        </span>
      </AccordionTrigger>
      <AccordionContent>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-content-muted">
            {date ? <span>{t("releases.published", { date })}</span> : null}
            {release.url ? (
              <a
                href={release.url}
                target="_blank"
                rel="noreferrer"
                className="font-display font-semibold text-accent-strong underline decoration-2 underline-offset-2 hover:text-accent"
              >
                {t("releases.viewOnGithub")}
              </a>
            ) : null}
          </div>
          {release.body.trim() ? (
            <div className="k-panel-inset rounded-md p-3">
              <ReleaseMarkdown markdown={release.body} />
            </div>
          ) : null}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}

/**
 * Sekar UI release history page (`/docs/releases`).
 *
 * Data comes from a build-time snapshot then refreshes from the GitHub Releases
 * API in the browser (30-minute cache, falls back to the snapshot on
 * failure/offline).
 */
export function DocsReleasesPage() {
  const { t, pick } = useLanguage();
  const { releases, status, error, refresh } = useReleases();

  const latestStable = React.useMemo(() => getLatestStableRelease(releases), [releases]);
  const [openValues, setOpenValues] = React.useState<string[] | null>(null);

  // Open the latest release by default (once, after data is available).
  const defaultValue = React.useMemo(
    () => (latestStable ? [latestStable.tag] : []),
    [latestStable],
  );
  const values = openValues ?? defaultValue;

  const isLoading = status === "loading";

  return (
    <article className="k-panel flex flex-col gap-4 p-4 md:p-6">
      <header className="flex flex-col gap-1.5 border-b-2 border-border pb-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <DocsBreadcrumb title={t("releases.title")} />
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refresh(true)}
              disabled={isLoading}
              className="gap-1.5"
            >
              <Refresh className="h-3.5 w-3.5" />
              {isLoading ? t("releases.refreshing") : t("releases.refresh")}
            </Button>
          </div>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {t("releases.title")}
          {latestStable ? (
            <span className="ml-2 font-mono text-base font-semibold text-accent-strong">
              {latestStable.tag}
            </span>
          ) : null}
        </h1>
        <p className="text-sm text-content-muted">{t("releases.subtitle")}</p>
      </header>

      {error ? (
        <Alert variant="warning" title={t("releases.error")} description={error} />
      ) : null}

      {releases.length === 0 ? (
        isLoading ? (
          <ContentState state="loading" title={t("app.loadingPage")} />
        ) : (
          <ContentState state="empty" title={t("releases.empty")} />
        )
      ) : (
        <Accordion
          type="multiple"
          value={values}
          onValueChange={(next) => setOpenValues(next as string[])}
        >
          {releases.map((release) => (
            <ReleaseEntry
              key={release.id || release.tag}
              release={release}
              isLatest={latestStable?.tag === release.tag}
            />
          ))}
        </Accordion>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-border pt-3 text-xs text-content-muted">
        <span>{t("releases.note")}</span>
        <Link
          to="/docs"
          className="font-display font-semibold text-accent-strong underline decoration-2 underline-offset-2 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
        >
          {pick(UI.docsBackToDocs)} →
        </Link>
      </div>
    </article>
  );
}
