import type { Language, Localized } from "../../i18n";
import type { DocBlock, DocSection } from "../content";
import { COMPONENT_DOCS, type ComponentDoc } from "../../views/components/registry";
import { COMPONENT_USAGE } from "../../views/components/usages";

/** Pick text according to the active language. */
function localize(value: Localized, lang: Language): string {
  return value[lang];
}

/** Render a markdown table from a docs table block. */
function tableToMarkdown(
  head: Localized[],
  rows: Localized[][],
  lang: Language,
): string[] {
  const header = `| ${head.map((cell) => localize(cell, lang)).join(" | ")} |`;
  const divider = `| ${head.map(() => "---").join(" | ")} |`;
  const body = rows.map(
    (row) => `| ${row.map((cell) => localize(cell, lang)).join(" | ")} |`,
  );
  return [header, divider, ...body];
}

/** Render a single docs content block into markdown chunks. */
function blockToMarkdown(block: DocBlock, lang: Language): string[] {
  switch (block.kind) {
    case "h2":
      return [`## ${localize(block.text, lang)}`];
    case "h3":
      return [`### ${localize(block.text, lang)}`];
    case "p":
      return [localize(block.text, lang)];
    case "list":
      return [block.items.map((item) => `- ${localize(item, lang)}`).join("\n")];
    case "code":
      return [`\`\`\`${block.lang ?? "tsx"}\n${block.code}\n\`\`\``];
    case "table":
      return tableToMarkdown(block.head, block.rows, lang);
    case "callout": {
      const body = localize(block.text, lang)
        .split("\n")
        .map((line) => `> ${line}`)
        .join("\n");
      return [`> **${localize(block.title, lang)}**\n>\n${body}`];
    }
    default:
      return [];
  }
}

/**
 * Convert a docs section into Markdown ready to paste into an AI/editor.
 *
 * @param section Docs section to convert.
 * @param lang Active language used for the text.
 * @returns Full Markdown string for the page.
 */
export function sectionToMarkdown(section: DocSection, lang: Language): string {
  const lines: string[] = [
    `# ${localize(section.title, lang)}`,
    "",
    `> ${localize(section.description, lang)}`,
    "",
  ];

  for (const block of section.blocks) {
    const chunk = blockToMarkdown(block, lang);
    if (chunk.length > 0) {
      lines.push(...chunk, "");
    }
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

/** Group components by group order and alphabetical order within each group. */
function groupComponents(docs: ComponentDoc[]): Array<{ group: string; docs: ComponentDoc[] }> {
  const map = new Map<string, ComponentDoc[]>();
  for (const doc of docs) {
    const list = map.get(doc.group);
    if (list) list.push(doc);
    else map.set(doc.group, [doc]);
  }
  return Array.from(map.entries()).map(([group, groupDocs]) => ({
    group,
    docs: [...groupDocs].sort((a, b) => a.name.localeCompare(b.name)),
  }));
}

/**
 * Convert the Components reference page into Markdown (all components,
 * descriptions, and usage code examples).
 *
 * @param lang Active language used for the text.
 * @returns Full Markdown string for the Components page.
 */
export function componentsToMarkdown(lang: Language): string {
  const lines: string[] = [
    "# Components",
    "",
    `> ${lang === "en" ? "Reference for every Sekar UI component with usage examples." : "Referensi seluruh komponen Sekar UI beserta contoh pemakaian."}`,
    "",
  ];

  for (const { group, docs } of groupComponents(COMPONENT_DOCS)) {
    lines.push(`## ${group}`, "");
    for (const doc of docs) {
      lines.push(`### ${doc.name}`, "", localize(doc.description, lang), "");
      const usage = COMPONENT_USAGE[doc.id];
      if (usage) {
        lines.push("```tsx", usage, "```", "");
      }
    }
  }

  return `${lines.join("\n").trimEnd()}\n`;
}
