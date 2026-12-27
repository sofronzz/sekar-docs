import type { Localized } from "../../i18n";
import type { DocBlock } from "../content";

/**
 * Turn text into a slug safe to use as an HTML `id`.
 *
 * Slugs are always computed from the English text so the `id` stays stable
 * when the active language changes.
 *
 * @param text Heading text.
 * @returns Lowercase slug separated by hyphens.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** One registered heading together with its block index. */
export interface CollectedHeading {
  /** `id` of the target heading element. */
  id: string;
  /** Displayed title (bilingual). */
  title: Localized;
  /** Heading depth (2 for h2, 3 for h3). */
  depth: 2 | 3;
  /** Block index in the `DocBlock` array, used to inject the `id` at render time. */
  blockIndex: number;
}

/**
 * Collect all headings (`h2`/`h3`) from a list of docs blocks.
 *
 * Each `id` is prefixed with the section so it is unique across pages, and
 * headings with the same text on one page get a numeric suffix.
 *
 * @param blocks List of section content blocks.
 * @param prefix Unique prefix (usually the section id).
 * @returns Headings in order of block position.
 */
export function collectHeadings(blocks: DocBlock[], prefix: string): CollectedHeading[] {
  const seen = new Map<string, number>();
  const headings: CollectedHeading[] = [];

  blocks.forEach((block, blockIndex) => {
    if (block.kind !== "h2" && block.kind !== "h3") return;
    const base = `${prefix}-${slugify(block.text.en)}`;
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    headings.push({
      blockIndex,
      id,
      title: block.text,
      depth: block.kind === "h2" ? 2 : 3,
    });
  });

  return headings;
}
