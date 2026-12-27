#!/usr/bin/env node
/**
 * Keep the Sekar UI version referenced by this docs site in sync with the
 * published `@sofronzz/sekar-ui` package.
 *
 * Modes:
 *   node scripts/sync-sekar-version.mjs --index
 *     Read the installed `@sofronzz/sekar-ui` version (from
 *     `node_modules/@sofronzz/sekar-ui/package.json`, falling back to the
 *     dependency range in the root `package.json`) and rewrite the
 *     `"softwareVersion"` value in `index.html` in place. Idempotent, offline,
 *     no dependencies beyond Node builtins. Wired into `bun run build`.
 *
 *   node scripts/sync-sekar-version.mjs
 *     Sync the `@sofronzz/sekar-ui` dependency in `package.json` to the latest
 *     stable release from GitHub Releases (ignoring pre-releases/drafts).
 *     Run manually (`bun run releases:sync-package`) so the package version on
 *     the preview site always tracks the latest release without silently
 *     changing the lockfile.
 */

import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "sofronzz/sekar-ui";
const API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=30`;
const PACKAGE_NAME = "@sofronzz/sekar-ui";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkgPath = resolve(rootDir, "package.json");
const indexHtmlPath = resolve(rootDir, "index.html");
const installedPkgPath = resolve(rootDir, "node_modules", PACKAGE_NAME, "package.json");

const SEMVER_RE = /\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?/;

/** Turn the tag `v1.3.0` into the semver version `1.3.0`. */
function tagToVersion(tag) {
  return tag.replace(/^v/i, "").trim();
}

/** Extract the first semver token from an arbitrary range/string, or null. */
function extractSemver(value) {
  if (typeof value !== "string") return null;
  const match = value.match(SEMVER_RE);
  return match ? match[0] : null;
}

/**
 * Resolve the Sekar UI version that should appear on the docs site.
 * Prefers the installed package manifest; falls back to the dependency range
 * declared in the root `package.json`.
 * @returns {Promise<string>}
 */
async function resolveSekarVersion() {
  try {
    const installed = JSON.parse(await readFile(installedPkgPath, "utf8"));
    const version = extractSemver(installed?.version);
    if (version) return version;
  } catch {
    // Installed package not present (e.g. before `bun install`); fall through.
  }

  const pkg = JSON.parse(await readFile(pkgPath, "utf8"));
  const range =
    pkg.dependencies?.[PACKAGE_NAME] ?? pkg.devDependencies?.[PACKAGE_NAME] ?? "";
  const version = extractSemver(range);
  if (!version) {
    throw new Error(
      `Tidak dapat menentukan versi ${PACKAGE_NAME} dari node_modules maupun package.json`,
    );
  }
  return version;
}

/**
 * Rewrite the `"softwareVersion"` value inside `index.html` in place.
 * Idempotent: writes only when the value actually changes.
 * @returns {Promise<void>}
 */
async function syncIndexVersion() {
  const version = await resolveSekarVersion();
  const html = await readFile(indexHtmlPath, "utf8");
  const pattern = /("softwareVersion"\s*:\s*")([^"]*)(")/;
  const match = html.match(pattern);
  if (!match) {
    throw new Error(`Field "softwareVersion" tidak ditemukan di ${indexHtmlPath}`);
  }

  const current = match[2];
  if (current === version) {
    console.log(`[sync-sekar-version] index.html sudah di versi ${version}`);
    return;
  }

  const next = html.replace(pattern, (_full, prefix, _old, suffix) => `${prefix}${version}${suffix}`);
  await writeFile(indexHtmlPath, next, "utf8");
  console.log(`[sync-sekar-version] index.html softwareVersion: ${current} -> ${version}`);
}

async function syncPackageVersion() {
  const response = await fetch(API_URL, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "sekar-preview-build",
    },
  });
  if (!response.ok) {
    throw new Error(`GitHub API merespons ${response.status} ${response.statusText}`);
  }

  const releases = await response.json();
  if (!Array.isArray(releases)) {
    throw new Error("Payload GitHub releases bukan array");
  }

  const stable = releases.find(
    (release) => !release.draft && !release.prerelease && typeof release.tag_name === "string",
  );
  if (!stable) {
    throw new Error("Tidak ada rilis stabil pada GitHub Releases");
  }

  const version = tagToVersion(stable.tag_name);
  if (!/^\d+\.\d+\.\d+/.test(version)) {
    throw new Error(`Tag rilis tidak valid: ${stable.tag_name}`);
  }

  const pkg = JSON.parse(await readFile(pkgPath, "utf8"));
  const previous = pkg.dependencies?.[PACKAGE_NAME];
  if (previous === `^${version}` || previous === version) {
    console.log(`[sync-sekar-version] Sudah di versi terbaru: ${previous}`);
    return;
  }

  pkg.dependencies = { ...pkg.dependencies, [PACKAGE_NAME]: `^${version}` };
  await writeFile(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, "utf8");
  console.log(
    `[sync-sekar-version] ${PACKAGE_NAME}: ${previous ?? "(belum ada)"} -> ^${version}. Jalankan bun install untuk memperbarui lockfile.`,
  );
}

if (process.argv.includes("--index")) {
  await syncIndexVersion();
} else {
  await syncPackageVersion();
}
