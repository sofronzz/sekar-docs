import { useLanguage } from "../../i18n";
import { DESIGN_PHILOSOPHY, UI } from "../content";

/** Sekar UI core palette: cream, ink, and purple accent. */
const SWATCHES = [
  { id: "cream", label: UI.philoPalette, className: "bg-[var(--k-color-bg)]" },
  { id: "ink", label: UI.philoInk, className: "bg-[var(--k-color-text)]" },
  { id: "purple", label: UI.philoPurple, className: "bg-accent" },
] as const;

/**
 * Design philosophy section on the landing page.
 *
 * Displays visual specimens of Sekar UI's identity (palette, panel + pop
 * shadow, display/body typography) rendered with real tokens and classes,
 * followed by six design principle cards.
 */
export function DesignPhilosophy() {
  const { pick } = useLanguage();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(DESIGN_PHILOSOPHY.eyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(DESIGN_PHILOSOPHY.title)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(DESIGN_PHILOSOPHY.subtitle)}</p>
      </div>

      {/* Brand identity specimen */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="k-panel-alt flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-start gap-3">
            {SWATCHES.map((swatch) => (
              <div key={swatch.id} className="flex flex-col items-center gap-1.5">
                <span
                  aria-hidden
                  className={`h-12 w-12 rounded-md border-2 border-border-strong shadow-pop-sm ${swatch.className}`}
                />
                <span className="text-[11px] font-semibold text-content-muted">
                  {pick(swatch.label)}
                </span>
              </div>
            ))}
          </div>
          <div className="k-panel flex items-center gap-2.5 p-3 shadow-pop-md">
            <span
              aria-hidden
              className="h-8 w-8 shrink-0 rounded-md border-2 border-border-strong bg-accent shadow-pop-sm"
            />
            <span className="font-display text-sm font-bold text-content">
              {pick(UI.philoPanel)}
            </span>
          </div>
        </div>

        <div className="k-panel-alt flex flex-col gap-3 p-4">
          <div className="k-panel flex flex-col gap-1 p-3">
            <span className="font-display text-2xl font-bold leading-none text-content">Aa</span>
            <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
              {pick(UI.philoDisplay)}
            </span>
          </div>
          <div className="k-panel flex flex-col gap-1 p-3">
            <span className="font-sans text-lg font-semibold leading-none text-content">Aa</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-content-muted">
              {pick(UI.philoBody)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DESIGN_PHILOSOPHY.items.map((item) => (
          <article key={item.id} className="k-panel flex flex-col gap-2 p-4">
            <h3 className="font-display text-base font-bold text-content">{pick(item.title)}</h3>
            <p className="text-sm leading-relaxed text-content-muted">
              {pick(item.description)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
