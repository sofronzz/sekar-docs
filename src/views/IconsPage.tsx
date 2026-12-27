import * as React from "react";
import * as Icons from "@sofronzz/sekar-ui";
import { useLanguage } from "../i18n";

type IconComponent = React.ComponentType<{ className?: string }>;

/**
 * List of icon names exported by `@sofronzz/sekar-ui`.
 *
 * The package also exports components, providers, and other helpers as functions;
 * this explicit list ensures the Icons page only renders real SVG icons.
 */
const ICON_NAMES = [
  "LayoutDashboard",
  "ArrowLeftRight",
  "Users",
  "Package",
  "BarChart3",
  "Settings",
  "FileText",
  "Layers",
  "Bell",
  "Home",
  "Menu",
  "Wallet",
  "CreditCard",
  "Percent",
  "TrendingUp",
  "TrendingDown",
  "Receipt",
  "Calendar",
  "Clock",
  "ArrowUpRight",
  "ChevronDown",
  "ChevronUp",
  "ChevronLeft",
  "ChevronRight",
  "Search",
  "Plus",
  "Minus",
  "X",
  "Check",
  "MoreHorizontal",
  "Refresh",
  "Download",
  "Upload",
  "Trash",
  "Edit",
  "Copy",
  "Filter",
  "Info",
  "AlertTriangle",
  "AlertCircle",
  "CheckCircle",
  "XCircle",
  "Eye",
  "Lock",
  "Mail",
  "Star",
  "Heart",
  "Sparkles",
  "LogOut",
  "LinkIcon",
  "Globe",
  "Sun",
  "Moon",
  "Bold",
  "Italic",
  "Underline",
  "Strikethrough",
  "List",
  "ListOrdered",
  "Quote",
  "Code",
  "Undo",
  "Redo",
  "Heading2",
  "Heading3",
  "RemoveFormatting",
  "Image",
  "Tag",
] as const;

/** Collect only the icon components registered in the `@sofronzz/sekar-ui` namespace. */
const ICON_ENTRIES = ICON_NAMES.reduce<Array<[string, IconComponent]>>((entries, name) => {
  const value = (Icons as unknown as Record<string, unknown>)[name];
  if (typeof value === "function") {
    entries.push([name, value as IconComponent]);
  }
  return entries;
}, []);

/**
 * Sekar icon list page.
 *
 * Displays all icons from `@sofronzz/sekar-ui` in a panel grid, using the same
 * boxy-pop style as the other components (lavender tile, ink border,
 * pop shadow).
 */
export function IconsPage() {
  const { t } = useLanguage();
  const [query, setQuery] = React.useState("");

  const filtered = ICON_ENTRIES.filter(([name]) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-content">{t("icons.title")}</h1>
          <p className="text-sm text-content-muted">
            {t("icons.subtitle", { count: ICON_ENTRIES.length })}
          </p>
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("icons.searchPlaceholder")}
          aria-label={t("icons.searchAria")}
          className="k-panel-alt h-10 w-56 rounded-md px-3 font-display text-sm text-content placeholder:text-content-muted focus-visible:border-accent-strong focus-visible:shadow-pop-lg focus-visible:outline-none"
        />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-3">
        {filtered.map(([name, Icon]) => (
          <div
            key={name}
            className="k-panel flex flex-col items-center gap-2 px-3 py-4"
            title={name}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-md border-2 border-border-strong bg-surface-alt text-content shadow-pop-sm">
              <Icon className="h-6 w-6" />
            </span>
            <span className="truncate font-display text-[11px] font-semibold text-content-muted">
              {name}
            </span>
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-sm text-content-muted">{t("icons.empty")}</p>
      ) : null}
    </div>
  );
}
