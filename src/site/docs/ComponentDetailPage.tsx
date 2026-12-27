import * as React from "react";
import { Link, useParams } from "react-router-dom";
import { Badge, CodeBlock } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { findComponentDoc } from "../../views/components/registry";
import { COMPONENT_USAGE } from "../../views/components/usages";
import { UI } from "../content";
import { DocsBreadcrumb } from "./DocsBreadcrumb";
import { DocsPageActions } from "./DocsPageActions";
import { getApiEntriesForDoc, humanizeExtends } from "./componentApi";
import { getComponentDocsMeta } from "./componentDocsMeta";
import { ComponentPlayground, hasPlayground } from "./ComponentPlayground";

/** Heading section inside a component detail page. */
function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 font-display text-base font-bold tracking-tight text-content"
    >
      {children}
    </h2>
  );
}

/**
 * Detailed documentation page for a single component: live preview, install &
 * code example, interactive playground, variants/sizes/states, API props table
 * generated from the published package types, accessibility notes, and
 * responsive behavior.
 */
export function ComponentDetailPage() {
  const { componentId } = useParams<{ componentId?: string }>();
  const { pick, lang } = useLanguage();
  const doc = componentId ? findComponentDoc(componentId) : undefined;

  const usage = doc ? COMPONENT_USAGE[doc.id] : undefined;
  const apiEntries = React.useMemo(
    () => (doc ? getApiEntriesForDoc(doc.id, doc.name) : []),
    [doc],
  );
  const meta = React.useMemo(() => getComponentDocsMeta(componentId ?? ""), [componentId]);

  const variantNames = React.useMemo(() => {
    const set = new Set<string>();
    for (const entry of apiEntries) {
      for (const value of entry.variants?.variant ?? []) set.add(value);
    }
    return Array.from(set);
  }, [apiEntries]);

  const sizeNames = React.useMemo(() => {
    const set = new Set<string>();
    for (const entry of apiEntries) {
      for (const value of entry.variants?.size ?? []) set.add(value);
    }
    return Array.from(set);
  }, [apiEntries]);

  const markdown = React.useMemo(() => {
    if (!doc) return "";
    const lines = [
      `# ${doc.name}`,
      "",
      doc.description[lang],
      "",
    ];
    if (usage) {
      lines.push("## Installation & import", "", "```tsx", usage, "```", "");
    }
    if (variantNames.length > 0) {
      lines.push("## Variants", "", variantNames.map((v) => `- \`${v}\``).join("\n"), "");
    }
    if (sizeNames.length > 0) {
      lines.push("## Sizes", "", sizeNames.map((s) => `- \`${s}\``).join("\n"), "");
    }
    lines.push(
      "## Accessibility",
      "",
      meta.accessibility.map((item) => `- ${item[lang]}`).join("\n"),
      "",
      "## Responsive behavior",
      "",
      meta.responsive[lang],
      "",
    );
    for (const entry of apiEntries) {
      if (entry.props.length === 0) continue;
      lines.push(
        `## ${entry.componentName} props`,
        "",
        "| Prop | Type | Description |",
        "| --- | --- | --- |",
        ...entry.props.map(
          (prop) =>
            `| \`${prop.name}${prop.optional ? "?" : ""}\` | \`${prop.type.replace(/\|/g, "\\|")}\` | ${prop.description.replace(/\|/g, "\\|")} |`,
        ),
        "",
      );
    }
    return `${lines.join("\n").trimEnd()}\n`;
  }, [doc, lang, usage, variantNames, sizeNames, meta, apiEntries]);

  if (!doc) {
    return (
      <article className="k-panel flex flex-col gap-4 p-4 md:p-6">
        <DocsBreadcrumb title="404" />
        <h1 className="text-xl font-bold tracking-tight text-content md:text-2xl">
          {pick(UI.notFoundTitle)}
        </h1>
        <p className="text-sm text-content-muted">{pick(UI.notFoundDesc)}</p>
        <Link
          to="/docs/components"
          className="self-start font-display text-sm font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-accent"
        >
          {pick(UI.docsDetailBack)}
        </Link>
      </article>
    );
  }

  const Demo = doc.demo;
  const labels = {
    copy: pick(UI.copy),
    copied: pick(UI.copied),
    copyAria: pick(UI.copyAria),
  };
  const playground = hasPlayground(doc.id);

  return (
    <article className="flex flex-col gap-4">
      <div className="k-panel flex flex-col gap-3 p-4 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1.5">
            <DocsBreadcrumb title={doc.name} />
            <Link
              to="/docs/components"
              className="self-start rounded-sm font-display text-xs font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
            >
              {pick(UI.docsDetailBack)}
            </Link>
          </div>
          <DocsPageActions markdown={markdown} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-xl font-bold tracking-tight text-content md:text-2xl">
            {doc.name}
          </h1>
          <Badge variant="neutral" size="sm">
            {doc.group}
          </Badge>
        </div>
        <p className="text-sm text-content-muted">{pick(doc.description)}</p>
        <Link
          to={`/preview/components/${doc.id}`}
          aria-label={`${pick(UI.openInPreview)} — ${doc.name}`}
          className="self-start rounded-sm font-display text-xs font-semibold text-accent-strong underline decoration-2 underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
        >
          {pick(UI.openInPreview)} →
        </Link>
      </div>

      {/* Live preview */}
      <section className="k-panel flex flex-col gap-3 p-4 md:p-6">
        <SectionHeading id="live-preview">{pick(UI.docsPreviewTab)}</SectionHeading>
        <div className="k-panel-alt overflow-x-auto p-4 md:p-6">
          <Demo />
        </div>
      </section>

      {/* Install & code example */}
      <section className="k-panel flex flex-col gap-3 p-4 md:p-6">
        <SectionHeading id="installation">{pick(UI.docsDetailInstall)}</SectionHeading>
        {usage ? (
          <CodeBlock code={usage} lang="tsx" labels={labels} />
        ) : (
          <p className="text-sm text-content-muted">
            {`import { ${doc.name.replace(/\s+/g, "")} } from "@sofronzz/sekar-ui";`}
          </p>
        )}
      </section>

      {/* Interactive playground */}
      <section className="k-panel flex flex-col gap-3 p-4 md:p-6">
        <SectionHeading id="playground">{pick(UI.docsDetailPlayground)}</SectionHeading>
        {playground ? (
          <ComponentPlayground docId={doc.id} />
        ) : (
          <p className="text-sm text-content-muted">{pick(UI.docsDetailNoPlayground)}</p>
        )}
      </section>

      {/* Variants, sizes, states */}
      <section className="k-panel flex flex-col gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-3">
          <SectionHeading id="variants">{pick(UI.docsDetailVariants)}</SectionHeading>
          <div className="flex flex-wrap gap-1.5">
            {(variantNames.length > 0 ? variantNames : ["default"]).map((variant) => (
              <span
                key={variant}
                className="rounded-sm border-2 border-border-strong bg-surface px-2 py-1 font-mono text-xs text-content shadow-pop-sm"
              >
                {variant}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <SectionHeading id="sizes">{pick(UI.docsDetailSizes)}</SectionHeading>
          <div className="flex flex-wrap gap-1.5">
            {(sizeNames.length > 0 ? sizeNames : ["default"]).map((size) => (
              <span
                key={size}
                className="rounded-sm border-2 border-border-strong bg-surface px-2 py-1 font-mono text-xs text-content shadow-pop-sm"
              >
                {size}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <SectionHeading id="states">{pick(UI.docsDetailStates)}</SectionHeading>
          <div className="flex flex-wrap gap-1.5">
            {meta.states.map((state) => (
              <span
                key={state}
                className="rounded-sm border-2 border-border-strong bg-surface px-2 py-1 font-mono text-xs text-content shadow-pop-sm"
              >
                {state}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* API reference / props table */}
      <section className="k-panel flex flex-col gap-4 p-4 md:p-6">
        <SectionHeading id="api">{pick(UI.docsDetailProps)}</SectionHeading>
        {apiEntries.length === 0 ? (
          <p className="text-sm text-content-muted">{pick(UI.docsDetailPropsEmpty)}</p>
        ) : (
          apiEntries.map((entry) => (
            <div key={entry.componentName} className="flex flex-col gap-2">
              <h3 className="font-display text-sm font-bold text-content">
                {entry.componentName}
                <span className="ml-2 font-mono text-xs font-normal text-content-muted">
                  {entry.interfaceName}
                </span>
              </h3>
              {entry.description ? (
                <p className="text-xs text-content-muted">{entry.description}</p>
              ) : null}
              {entry.props.length === 0 ? (
                <p className="text-xs text-content-muted">{pick(UI.docsDetailPropsEmpty)}</p>
              ) : (
                <div className="overflow-x-auto rounded-lg border-2 border-border-strong shadow-pop-sm">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-surface-alt">
                        <th
                          scope="col"
                          className="border-b-2 border-border-strong px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-content"
                        >
                          {pick(UI.docsDetailProp)}
                        </th>
                        <th
                          scope="col"
                          className="border-b-2 border-border-strong px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-content"
                        >
                          {pick(UI.docsDetailType)}
                        </th>
                        <th
                          scope="col"
                          className="border-b-2 border-border-strong px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-content"
                        >
                          {pick(UI.docsDetailDesc)}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {entry.props.map((prop) => (
                        <tr key={prop.name} className="odd:bg-surface even:bg-surface-alt/40">
                          <td className="border-b border-border px-3 py-2 align-top font-mono text-xs text-content">
                            <span className="font-semibold">{prop.name}</span>
                            {prop.optional ? "?" : ""}
                            <span className="ml-1.5 text-[10px] text-content-muted">
                              {prop.optional ? pick(UI.docsDetailOptional) : pick(UI.docsDetailRequired)}
                            </span>
                          </td>
                          <td className="border-b border-border px-3 py-2 align-top font-mono text-xs text-content-muted">
                            {prop.type}
                          </td>
                          <td className="border-b border-border px-3 py-2 align-top text-xs text-content-muted">
                            {prop.description || "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {entry.extends.length > 0 ? (
                <p className="text-xs text-content-muted">
                  {pick(UI.docsDetailExtends)}{" "}
                  <code className="font-mono">{entry.extends.map(humanizeExtends).join(", ")}</code>
                </p>
              ) : null}
            </div>
          ))
        )}
      </section>

      {/* Accessibility & responsive behavior */}
      <section className="k-panel flex flex-col gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-2">
          <SectionHeading id="accessibility">{pick(UI.docsDetailAccessibility)}</SectionHeading>
          <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-content-muted">
            {meta.accessibility.map((item, index) => (
              <li key={index} className="leading-relaxed">
                {pick(item)}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-2">
          <SectionHeading id="responsive">{pick(UI.docsDetailResponsive)}</SectionHeading>
          <p className="text-sm leading-relaxed text-content-muted">{pick(meta.responsive)}</p>
        </div>
      </section>
    </article>
  );
}
