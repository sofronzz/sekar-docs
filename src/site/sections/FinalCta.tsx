import { Link } from "react-router-dom";
import { ArrowUpRight, buttonVariants, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { FINAL_CTA, SITE, UI } from "../content";
import { InstallCommand } from "../components/InstallCommand";

/**
 * Final call-to-action section on the landing page.
 *
 * Shows the closing headline, install command, and three primary CTAs to
 * the getting started docs, component list, and live preview.
 */
export function FinalCta() {
  const { pick } = useLanguage();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(FINAL_CTA.eyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(FINAL_CTA.title)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(FINAL_CTA.subtitle)}</p>
      </div>

      <div className="k-panel-alt flex flex-col gap-4 p-5 md:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full max-w-md">
          <InstallCommand command={SITE.installCommand} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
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
          <Link
            to="/docs/components"
            className={cn(
              buttonVariants({ variant: "secondary", size: "md" }),
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
            )}
          >
            {pick(UI.finalCtaComponents)}
          </Link>
          <Link
            to="/preview"
            className={cn(
              buttonVariants({ variant: "outline", size: "md" }),
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
            )}
          >
            {pick(UI.finalCtaPreview)}
          </Link>
        </div>
      </div>
    </section>
  );
}
