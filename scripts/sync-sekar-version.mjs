#!/usr/bin/env node
/**
 * Sinkronkan dependency `@sofronzz/sekar-ui` di `package.json` ke rilis stabil
 * terbaru dari GitHub Releases (mengabaikan pre-release/draft).
 *
 * Dipakai manual (`bun run releases:sync-package`) agar versi package di situs
 * preview selalu mengikuti rilis terbaru tanpa mengubah lockfile diam-diam.
 */

import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "sofronzz/sekar-ui";
const API_URL = `https://api.github.com/repos/${REPO}/releases?per_page=30`;
const PACKAGE_NAME = "@sofronzz/sekar-ui";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pkgPath = resolve(rootDir, "package.json");

/** Ubah tag `v1.3.0` menjadi versi semver `1.3.0`. */
function tagToVersion(tag) {
  return tag.replace(/^v/i, "").trim();
}

async function main() {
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

await main();
