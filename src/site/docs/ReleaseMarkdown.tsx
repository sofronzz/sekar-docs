import * as React from "react";
import { CodeBlock } from "@sofronzz/sekar-ui";
import { useLanguage } from "../../i18n";
import { UI } from "../content";

/** Token inline Markdown yang didukung: code, bold, italic, link. */
const INLINE_PATTERN_SOURCE = /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\n]+\*)|(\[[^\]]+\]\([^)]+\))/.source;

/** Validasi URL agar hanya http/https yang boleh dirender sebagai tautan. */
function safeHref(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Render inline Markdown (`code`, **bold**, *italic*, [link](url)) menjadi
 * elemen React — tanpa `dangerouslySetInnerHTML` sehingga aman dari XSS.
 */
function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  // Regex dibuat per pemanggilan agar `lastIndex` tidak tertimpa rekursi.
  const pattern = new RegExp(INLINE_PATTERN_SOURCE, "g");
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let matchIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${matchIndex}`;
    matchIndex += 1;

    if (token.startsWith("`")) {
      nodes.push(
        <code
          key={key}
          className="rounded border border-border bg-surface-alt px-1 py-0.5 font-mono text-[0.85em] text-content"
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith("**")) {
      nodes.push(
        <strong key={key} className="font-semibold text-content">
          {renderInline(token.slice(2, -2), key)}
        </strong>,
      );
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      const label = linkMatch?.[1] ?? token;
      const href = linkMatch?.[2] ? safeHref(linkMatch[2].trim()) : null;
      nodes.push(
        href ? (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-accent-strong underline decoration-2 underline-offset-2 hover:text-accent"
          >
            {renderInline(label, key)}
          </a>
        ) : (
          <React.Fragment key={key}>{label}</React.Fragment>
        ),
      );
    } else {
      nodes.push(<em key={key}>{renderInline(token.slice(1, -1), key)}</em>);
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

/** Renderer Markdown ringan untuk catatan rilis GitHub (tanpa dependency baru). */
export function ReleaseMarkdown({ markdown }: { markdown: string }) {
  const { pick } = useLanguage();
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const elements: React.ReactNode[] = [];
  let index = 0;
  let blockKey = 0;

  while (index < lines.length) {
    const line = lines[index] ?? "";
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    // Fence code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim() || undefined;
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !(lines[index] ?? "").trim().startsWith("```")) {
        codeLines.push(lines[index] ?? "");
        index += 1;
      }
      index += 1; // lewati fence penutup
      elements.push(
        <CodeBlock
          key={blockKey}
          code={codeLines.join("\n")}
          lang={lang}
          labels={{
            copy: pick(UI.copy),
            copied: pick(UI.copied),
            copyAria: pick(UI.copyAria),
          }}
        />,
      );
      blockKey += 1;
      continue;
    }

    // Heading
    const headingMatch = /^(#{1,6})\s+(.*)$/.exec(trimmed);
    if (headingMatch) {
      const level = headingMatch[1]?.length ?? 3;
      const text = headingMatch[2] ?? "";
      const className =
        level <= 2
          ? "mt-2 font-display text-base font-bold tracking-tight text-content"
          : "mt-1 font-display text-xs font-semibold uppercase tracking-wider text-content";
      elements.push(
        level <= 2 ? (
          <h3 key={blockKey} className={className}>
            {renderInline(text, `h${blockKey}`)}
          </h3>
        ) : (
          <h4 key={blockKey} className={className}>
            {renderInline(text, `h${blockKey}`)}
          </h4>
        ),
      );
      blockKey += 1;
      index += 1;
      continue;
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      elements.push(<hr key={blockKey} className="border-t-2 border-border" />);
      blockKey += 1;
      index += 1;
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length) {
        const current = (lines[index] ?? "").trim();
        if (/^[-*]\s+/.test(current)) {
          items.push(current.replace(/^[-*]\s+/, ""));
          index += 1;
        } else if (current && !/^(#{1,6}\s|```|>)/.test(current) && items.length > 0) {
          // Baris lanjutan dari bullet sebelumnya.
          items[items.length - 1] = `${items[items.length - 1]} ${current}`;
          index += 1;
        } else {
          break;
        }
      }
      elements.push(
        <ul
          key={blockKey}
          className="flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed text-content-muted"
        >
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `li${blockKey}-${itemIndex}`)}</li>
          ))}
        </ul>,
      );
      blockKey += 1;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (index < lines.length && (lines[index] ?? "").trim().startsWith(">")) {
        quoteLines.push((lines[index] ?? "").trim().replace(/^>\s?/, ""));
        index += 1;
      }
      elements.push(
        <blockquote
          key={blockKey}
          className="border-l-4 border-accent-soft bg-surface-alt/60 px-3 py-2 text-sm text-content-muted"
        >
          {renderInline(quoteLines.join(" "), `q${blockKey}`)}
        </blockquote>,
      );
      blockKey += 1;
      continue;
    }

    // Paragraf
    const paragraphLines: string[] = [trimmed];
    index += 1;
    while (index < lines.length) {
      const next = (lines[index] ?? "").trim();
      if (!next || /^(#{1,6}\s|```|[-*]\s+|>\s?)/.test(next)) break;
      paragraphLines.push(next);
      index += 1;
    }
    elements.push(
      <p key={blockKey} className="text-sm leading-relaxed text-content-muted">
        {renderInline(paragraphLines.join(" "), `p${blockKey}`)}
      </p>,
    );
    blockKey += 1;
  }

  return <div className="flex flex-col gap-3">{elements}</div>;
}
