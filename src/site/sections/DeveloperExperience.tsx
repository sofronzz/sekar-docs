import { Link } from "react-router-dom";
import { ArrowUpRight, CodeBlock, buttonVariants, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { DEV_EXPERIENCE, QUICK_START_SNIPPET, SITE, UI } from "../content";
import { InstallCommand } from "../components/InstallCommand";

/**
 * Developer experience section on the landing page.
 *
 * Shows the install command, a quick start code example, the main link to
 * the getting started docs, and the developer experience topic cards.
 */
export function DeveloperExperience() {
  const { pick } = useLanguage();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(DEV_EXPERIENCE.eyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(DEV_EXPERIENCE.title)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(DEV_EXPERIENCE.subtitle)}</p>
      </div>

      <div className="k-panel-alt grid gap-4 p-4 md:p-5 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col gap-3">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.installLabel)}
          </span>
          <InstallCommand command={SITE.installCommand} />
          <div>
            <Link
              to="/docs/getting-started"
              className={cn(
                buttonVariants({ variant: "primary", size: "md" }),
                "gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
              )}
            >
              {pick(UI.finalCtaGetStarted)}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <CodeBlock
          code={QUICK_START_SNIPPET}
          lang="tsx"
          labels={{ copy: pick(UI.copy), copied: pick(UI.copied), copyAria: pick(UI.copyAria) }}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DEV_EXPERIENCE.items.map((item) => (
          <Link
            key={item.id}
            to={item.to}
            className="k-panel group flex flex-col gap-1.5 p-4 transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            <h3 className="flex items-start justify-between gap-2 font-display text-base font-bold text-content">
              {pick(item.title)}
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-accent-strong transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </h3>
            <p className="text-sm leading-relaxed text-content-muted">
              {pick(item.description)}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
