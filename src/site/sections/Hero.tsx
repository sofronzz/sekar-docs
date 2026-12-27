import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle,
  Sparkles,
  TrendingUp,
  Wallet,
} from "@sofronzz/sekar-ui";
import {
  Badge,
  MetricCard,
  Sparkline,
  buttonVariants,
  cn,
  type ChartPoint,
} from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { useLatestVersion } from "../../lib/releases";
import { HERO, SITE, UI } from "../content";
import { InstallCommand } from "../components/InstallCommand";

const SPARK: ChartPoint[] = [8, 12, 10, 16, 14, 20, 18, 24].map((value, i) => ({
  label: String(i),
  value,
}));

/** Decorative bar row for the hero dashboard visual. */
const BARS = [42, 68, 54, 82, 63, 91, 74];

/**
 * Landing page hero: headline, description, install command, primary CTAs,
 * and a live dashboard visual composed of Sekar UI components.
 */
export function Hero() {
  const { pick } = useLanguage();
  const version = useLatestVersion();

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
      <div className="k-panel flex min-w-0 flex-col justify-center gap-5 p-6 md:p-8">
        <div>
          <Badge variant="accent" size="sm" className="gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            {pick(HERO.eyebrow).replace(/v\d+\.\d+\.\d+\S*/, `v${version}`)}
          </Badge>
        </div>

        <h1 className="text-3xl font-bold leading-[1.1] tracking-tight text-content sm:text-4xl md:text-5xl">
          {pick(HERO.titleLead)}{" "}
          <span className="text-accent-strong">{pick(HERO.titleHighlight)}</span>{" "}
          {pick(HERO.titleTail)}
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-content-muted md:text-base">
          {pick(HERO.description)}
        </p>

        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(UI.installLabel)}
          </span>
          <InstallCommand command={SITE.installCommand} />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/docs/getting-started"
            className={cn(
              buttonVariants({ variant: "primary", size: "md" }),
              "gap-1.5 focus-visible:ring-2 focus-visible:ring-accent-strong",
            )}
          >
            {pick(HERO.ctaGetStarted)}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/docs/components"
            className={cn(
              buttonVariants({ variant: "secondary", size: "md" }),
              "focus-visible:ring-2 focus-visible:ring-accent-strong",
            )}
          >
            {pick(HERO.ctaComponents)}
          </Link>
          <Link
            to="/preview"
            className="inline-flex items-center gap-1 rounded-md px-1 font-display text-sm font-semibold text-accent-strong underline decoration-2 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
          >
            {pick(HERO.ctaPreview)}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Live dashboard visual */}
      <div className="k-panel-alt flex min-w-0 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-[11px] font-semibold uppercase tracking-wider text-content-muted">
            {pick(HERO.visualDashboard)}
          </span>
          <Badge variant="success" size="sm" className="gap-1.5">
            <CheckCircle className="h-3.5 w-3.5" />
            {pick(HERO.heroBadge)}
          </Badge>
        </div>

        <MetricCard
          label={pick(HERO.heroCardLabel)}
          value={HERO.heroCardValue}
          trend={HERO.heroCardTrend}
          trendDirection="up"
          icon={<Wallet className="h-4 w-4" />}
          sparkline={<Sparkline data={SPARK} height={32} />}
        />

        <div className="k-panel flex flex-col gap-3 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-xs font-semibold text-content">
              {pick(HERO.visualRevenue)}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent-strong">
              <TrendingUp className="h-3.5 w-3.5" /> +12.5%
            </span>
          </div>
          <div className="flex h-28 items-end gap-2">
            {BARS.map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-md border-2 border-border-strong bg-accent-soft shadow-pop-sm"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="k-panel flex flex-col gap-1 p-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-content-muted">
              {pick(HERO.visualTransactions)}
            </span>
            <span className="k-metric text-lg text-content">24.780</span>
          </div>
          <div className="k-panel flex flex-col gap-1 p-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-content-muted">
              {pick(HERO.visualActiveUsers)}
            </span>
            <span className="k-metric text-lg text-content">12.450</span>
          </div>
        </div>
      </div>
    </section>
  );
}
