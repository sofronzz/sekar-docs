import * as React from "react";
import {
  Eye,
  Globe,
  Layers,
  LayoutDashboard,
  Moon,
  Sparkles,
} from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { DIFFERENTIATORS, type DifferentiatorItem } from "../content";

/** Mapping of data icon ids to Sekar UI icon components. */
const ICONS: Record<DifferentiatorItem["icon"], React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  table: LayoutDashboard,
  theme: Moon,
  globe: Globe,
  icons: Sparkles,
  playground: Eye,
};

/** Sekar UI advantages grid with icons and short descriptions. */
export function Differentiators() {
  const { pick } = useLanguage();

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-accent-strong">
          {pick(DIFFERENTIATORS.eyebrow)}
        </span>
        <h2 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(DIFFERENTIATORS.title)}
        </h2>
        <p className="max-w-2xl text-sm text-content-muted">{pick(DIFFERENTIATORS.subtitle)}</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DIFFERENTIATORS.items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <article key={item.id} className="k-panel flex flex-col gap-2 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border-2 border-border-strong bg-surface-alt text-accent-strong shadow-pop-sm">
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="font-display text-base font-bold text-content">
                {pick(item.title)}
              </h3>
              <p className="text-sm leading-relaxed text-content-muted">
                {pick(item.description)}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
