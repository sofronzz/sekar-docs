#!/usr/bin/env node
/**
 * Fetch rilis GitHub Sekar UI lalu tulis snapshot ke `src/generated/releases.json`.
 *
 * Dipakai saat build (dan di CI sebelum `bun run build`) supaya situs docs
 * selalu punya data rilis terbaru tanpa bergantung pada API GitHub saat runtime.
 *
 * Perilaku gagal-aman: bila fetch gagal (offline/rate limit) tetapi snapshot
 * lama sudah ada, script mencatat warning dan exit 0 agar build tetap jalan.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "sofronzz/sekar-ui";
const API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=30`;
const PER_PAGE = 30;

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = resolve(rootDir, "src/generated/releases.json");

/**
 * Normalisasi payload release GitHub ke bentuk yang dipakai UI.
 * @param {Record<string, unknown>} raw
 */
function normalizeRelease(raw) {
  return {
    id: typeof raw.id === "number" ? raw.id : 0,
    tag: typeof raw.tag_name === "string" ? raw.tag_name : "",
    name: typeof raw.name === "string" && raw.name.trim() ? raw.name.trim() : null,
    url: typeof raw.html_url === "string" ? raw.html_url : "",
    publishedAt: typeof raw.published_at === "string" ? raw.published_at : "",
    prerelease: Boolean(raw.prerelease),
    draft: Boolean(raw.draft),
    body: typeof raw.body === "string" ? raw.body : "",
  };
}

/**
 * Bandingkan versi semver (termasuk suffix pre-release) untuk urutan rilis.
 * @param {string} a
 * @param {string} b
 */
function compareVersions(a, b) {
  const parse = (value) => {
    const [core, pre = ""] = value.replace(/^v/i, "").split("-");
    const nums = core.split(".").map((part) => Number.parseInt(part, 10) || 0);
    return { nums, pre };
  };
  const left = parse(a);
  const right = parse(b);
  for (let i = 0; i < 3; i += 1) {
    const diff = (left.nums[i] ?? 0) - (right.nums[i] ?? 0);
    if (diff !== 0) return diff;
  }
  if (left.pre === right.pre) return 0;
  if (!left.pre) return 1;
  if (!right.pre) return -1;
  return left.pre.localeCompare(right.pre, undefined, { numeric: true });
}

/** @param {unknown} value */
function isValidList(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof item.tag === "string" &&
        typeof item.publishedAt === "string",
    )
  );
}

async function main() {
  try {
    const response = await fetch(API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "sekar-preview-build",
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub API merespons ${response.status} ${response.statusText}`);
    }

    const payload = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error("Payload GitHub releases bukan array");
    }

    const releases = payload
      .map(normalizeRelease)
      .filter((release) => !release.draft && release.tag.length > 0)
      .sort(
        (a, b) =>
          compareVersions(b.tag, a.tag) ||
          Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
      )
      .slice(0, PER_PAGE);

    await mkdir(dirname(outPath), { recursive: true });
    await writeFile(
      outPath,
      `${JSON.stringify({ fetchedAt: new Date().toISOString(), releases }, null, 2)}\n`,
      "utf8",
    );
    console.log(`[fetch-releases] ${releases.length} rilis ditulis ke ${outPath}`);
  } catch (error) {
    let hasSnapshot = false;
    try {
      const existing = JSON.parse(await readFile(outPath, "utf8"));
      hasSnapshot = isValidList(existing?.releases);
    } catch {
      hasSnapshot = false;
    }

    if (!hasSnapshot) {
      console.error(
        `[fetch-releases] Gagal fetch dan snapshot belum ada: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      process.exit(1);
    }

    console.warn(
      `[fetch-releases] Gagal fetch (${
        error instanceof Error ? error.message : String(error)
      }); memakai snapshot lama.`,
    );
  }
}

await main();
