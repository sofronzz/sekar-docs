import { ArrowUpRight, Heart, buttonVariants, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { useLatestVersion } from "../../lib/releases";
import { OPEN_SOURCE, OPEN_SOURCE_LINKS, SITE, UI } from "../content";

/**
 * Open source and project support section on the landing page.
 *
 * Contains a grid of external links (license, repo, releases, issues,
 * contributing, npm) plus a support block with a `#donate` anchor so old
 * links keep working.
 */
export function OpenSource() {
  const { pick } = useLanguage();
  const version = useLatestVersion();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(OPEN_SOURCE.eyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(OPEN_SOURCE.title)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(OPEN_SOURCE.subtitle)}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {OPEN_SOURCE_LINKS.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="k-panel group flex flex-col gap-1 p-4 transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <span className="flex items-start justify-between gap-2 font-display text-sm font-bold text-content">
              {pick(link.label)}
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="text-xs leading-relaxed text-content-muted">
              {pick(link.description)}
            </span>
          </a>
        ))}
      </div>

      <div
        id="donate"
        className="k-panel-alt grid gap-4 p-5 md:p-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center"
      >
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-lg font-bold tracking-tight text-content">
            {pick(OPEN_SOURCE.supportTitle)}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-content-muted">
            {pick(OPEN_SOURCE.supportSubtitle)}
          </p>
          <p className="text-[11px] leading-relaxed text-content-muted">
            {pick(OPEN_SOURCE.supportNote)}
          </p>
        </div>

        <div className="k-panel flex flex-col gap-3 p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-border-strong bg-accent text-[color:var(--k-color-accent-text)] shadow-pop-sm">
              <Heart className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-content">{SITE.name}</p>
              <p className="text-[11px] text-content-muted">MIT License · v{version}</p>
            </div>
          </div>

          <a
            href={SITE.sponsorUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={pick(OPEN_SOURCE.supportCta)}
            className={cn(
              buttonVariants({ variant: "primary", size: "lg" }),
              "w-full gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
            )}
          >
            <Heart className="h-4 w-4" />
            {pick(OPEN_SOURCE.supportCta)}
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={SITE.repoUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "md" }),
              "w-full gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
            )}
          >
            {pick(UI.donateSecondary)}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
