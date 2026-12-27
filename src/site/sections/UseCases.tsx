import { Link } from "react-router-dom";
import { ArrowUpRight, LayoutDashboard, buttonVariants, cn } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { USE_CASES, UI } from "../content";
import { SCREENSHOTS } from "../screenshots";

/**
 * Use case grid on the landing page.
 *
 * Each card shows a real screenshot from the interactive preview and has
 * only a single link (the whole card) to its live route, so there is no
 * duplicate tab stop.
 */
export function UseCases() {
  const { pick } = useLanguage();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(USE_CASES.eyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(USE_CASES.title)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(USE_CASES.subtitle)}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {USE_CASES.items.map((item) => (
          <article key={item.id} className="k-panel flex flex-col p-3">
            <Link
              to={item.route}
              aria-label={`${pick(item.title)} — ${pick(UI.openPreview)}`}
              className="group flex flex-1 flex-col gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              <div className="overflow-hidden rounded-md border-2 border-border-strong bg-surface-alt shadow-pop-sm">
                {item.screenshot ? (
                  <img
                    src={SCREENSHOTS[item.screenshot]}
                    alt={pick(item.title)}
                    loading="lazy"
                    decoding="async"
                    width={1440}
                    height={900}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="flex aspect-[16/10] w-full items-center justify-center bg-surface-alt"
                  >
                    <LayoutDashboard className="h-10 w-10 text-content-muted/40" />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col gap-1">
                <h3 className="flex items-start justify-between gap-2 font-display text-sm font-bold text-content">
                  {pick(item.title)}
                  <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-strong transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </h3>
                <p className="text-xs leading-relaxed text-content-muted">
                  {pick(item.description)}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="flex justify-start">
        <Link
          to="/preview"
          className={cn(
            buttonVariants({ variant: "outline", size: "md" }),
            "gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong",
          )}
        >
          {pick(UI.openPreview)}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
