import * as React from "react";
import snapshot from "../generated/releases.json";

/** Normalized Sekar UI release data from the GitHub Releases payload. */
export interface ReleaseInfo {
  id: number;
  /** Git tag, e.g. `v1.3.0`. */
  tag: string;
  /** Release name if set on GitHub. */
  name: string | null;
  /** URL of the release page on GitHub. */
  url: string;
  /** Publication date in ISO 8601. */
  publishedAt: string;
  /** True for pre-releases (beta/rc). */
  prerelease: boolean;
  /** Only present in the API payload; drafts are not displayed. */
  draft: boolean;
  /** Release notes in Markdown. */
  body: string;
}

/** Status of the live release data fetch. */
export type ReleasesStatus = "idle" | "loading" | "ready" | "error";

/** State consumed by components via `useReleases`. */
export interface ReleasesState {
  releases: ReleaseInfo[];
  /** `snapshot` = build-time result, `live` = browser fetch result. */
  source: "snapshot" | "live";
  status: ReleasesStatus;
  error: string | null;
  lastCheckedAt: number | null;
}

/** Public GitHub Releases endpoint (CORS open, no token). */
export const GITHUB_RELEASES_API =
  "https://api.github.com/repos/sofronzz/sekar-ui/releases?per_page=30";

const CACHE_KEY = "sekar:releases:v1";
const CACHE_TTL_MS = 30 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

type SnapshotFile = { fetchedAt?: string; releases?: ReleaseInfo[] };

/** Normalize a single GitHub Releases payload item into a `ReleaseInfo`. */
export function normalizeRelease(raw: Record<string, unknown>): ReleaseInfo {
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

/** Strip the leading `v` from a tag so it becomes a semver version (`1.3.0`). */
export function normalizeTag(tag: string): string {
  return tag.replace(/^v/i, "").trim();
}

/**
 * Compare two semver tags/versions, including pre-release suffixes.
 *
 * @returns a negative number if `a` is older, positive if `a` is newer.
 */
export function compareVersions(a: string, b: string): number {
  const parse = (value: string) => {
    const [core = "", pre = ""] = normalizeTag(value).split("-");
    return {
      nums: core.split(".").map((part) => Number.parseInt(part, 10) || 0),
      pre,
    };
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

/** Sort releases from newest version to oldest. */
export function sortReleases(releases: ReleaseInfo[]): ReleaseInfo[] {
  return [...releases].sort(
    (a, b) =>
      compareVersions(b.tag, a.tag) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
}

/** Get the latest stable (non-pre-release/draft) release. */
export function getLatestStableRelease(releases: ReleaseInfo[]): ReleaseInfo | null {
  const sorted = sortReleases(releases.filter((release) => !release.prerelease && !release.draft));
  return sorted[0] ?? null;
}

/** Get the latest stable semver version, or `null` if none exists. */
export function getLatestStableVersion(releases: ReleaseInfo[]): string | null {
  const latest = getLatestStableRelease(releases);
  return latest ? normalizeTag(latest.tag) : null;
}

/** Trim release markdown down to a one-paragraph text summary (for callouts). */
export function summarizeReleaseBody(body: string): string {
  const firstParagraph = body
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .find((chunk) => chunk.length > 0 && !chunk.startsWith("#") && !chunk.startsWith("-"));
  if (!firstParagraph) return "";
  return firstParagraph
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** Format a release date according to the active language locale. */
export function formatReleaseDate(iso: string, lang: "id" | "en"): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function isReleaseList(value: unknown): value is ReleaseInfo[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item &&
        typeof item === "object" &&
        typeof (item as ReleaseInfo).tag === "string" &&
        typeof (item as ReleaseInfo).publishedAt === "string",
    )
  );
}

const snapshotReleases: ReleaseInfo[] = isReleaseList((snapshot as SnapshotFile).releases)
  ? sortReleases((snapshot as SnapshotFile).releases as ReleaseInfo[])
  : [];

/** Latest stable version from the build-time snapshot (always available synchronously). */
export const SNAPSHOT_LATEST_VERSION = getLatestStableVersion(snapshotReleases) ?? "1.3.0";

/** Release snapshot generated at build time. */
export const RELEASES_SNAPSHOT: ReleaseInfo[] = snapshotReleases;

/** Pick the release list whose latest version is newer. */
function pickNewer(a: ReleaseInfo[], b: ReleaseInfo[] | null): ReleaseInfo[] {
  if (!b || b.length === 0) return a;
  if (a.length === 0) return b;
  const latestA = getLatestStableVersion(a);
  const latestB = getLatestStableVersion(b);
  if (!latestA) return b;
  if (!latestB) return a;
  return compareVersions(latestB, latestA) > 0 ? b : a;
}

interface CacheEntry {
  timestamp: number;
  releases: ReleaseInfo[];
}

function readCache(): CacheEntry | null {
  try {
    if (typeof window === "undefined" || !window.sessionStorage) return null;
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CacheEntry>;
    if (
      typeof parsed.timestamp !== "number" ||
      Date.now() - parsed.timestamp > CACHE_TTL_MS ||
      !isReleaseList(parsed.releases)
    ) {
      return null;
    }
    return { timestamp: parsed.timestamp, releases: sortReleases(parsed.releases) };
  } catch {
    return null;
  }
}

function writeCache(releases: ReleaseInfo[]): void {
  try {
    if (typeof window === "undefined" || !window.sessionStorage) return;
    const entry: CacheEntry = { timestamp: Date.now(), releases };
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Cache write failed (storage full/private mode) — ignore.
  }
}

/** Fetch releases directly from the GitHub API with timeout & payload validation. */
async function fetchLiveReleases(): Promise<ReleaseInfo[]> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(GITHUB_RELEASES_API, {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`GitHub API merespons ${response.status}`);
    }
    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      throw new Error("Payload rilis tidak valid");
    }
    return sortReleases(
      (payload as Array<Record<string, unknown>>)
        .map(normalizeRelease)
        .filter((release) => !release.draft && release.tag.length > 0),
    );
  } finally {
    window.clearTimeout(timer);
  }
}

let state: ReleasesState = {
  releases: snapshotReleases,
  source: "snapshot",
  status: "idle",
  error: null,
  lastCheckedAt: null,
};

const listeners = new Set<() => void>();
let inflight: Promise<void> | null = null;

function setState(next: Partial<ReleasesState>): void {
  state = { ...state, ...next };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getState(): ReleasesState {
  return state;
}

/**
 * Refresh release data from GitHub (best-effort).
 *
 * Uses the `sessionStorage` cache when still fresh, unless `force` is true.
 * If the fetch fails, the previous data (snapshot/live) is kept.
 */
export async function refreshReleases(force = false): Promise<void> {
  if (inflight) return inflight;

  if (!force) {
    const cached = readCache();
    if (cached) {
      setState({
        releases: pickNewer(state.releases, cached.releases),
        source: "live",
        status: "ready",
        error: null,
        lastCheckedAt: cached.timestamp,
      });
      return;
    }
  }

  setState({ status: "loading", error: null });
  inflight = (async () => {
    try {
      const live = await fetchLiveReleases();
      writeCache(live);
      setState({
        releases: pickNewer(state.releases, live),
        source: "live",
        status: "ready",
        error: null,
        lastCheckedAt: Date.now(),
      });
    } catch (error) {
      setState({
        status: "error",
        error: error instanceof Error ? error.message : String(error),
      });
    } finally {
      inflight = null;
    }
  })();

  return inflight;
}

/**
 * Sekar UI release data hook: initial render uses the build-time snapshot,
 * then automatically refreshes from the GitHub API in the browser (with cache & fallback).
 */
export function useReleases(): ReleasesState & { refresh: (force?: boolean) => void } {
  const current = React.useSyncExternalStore(subscribe, getState, getState);

  React.useEffect(() => {
    if (state.status === "idle") {
      void refreshReleases();
    }
  }, []);

  const refresh = React.useCallback((force = true) => {
    void refreshReleases(force);
  }, []);

  return { ...current, refresh };
}

/**
 * Hook for the latest stable Sekar UI version (from snapshot, then updated live).
 * Used for the version badge in the navbar/footer and the hero eyebrow.
 */
export function useLatestVersion(): string {
  const { releases } = useReleases();
  return getLatestStableVersion(releases) ?? SNAPSHOT_LATEST_VERSION;
}

/** For tests only: reset module state & cache. */
export function __resetReleasesStateForTests(): void {
  state = {
    releases: snapshotReleases,
    source: "snapshot",
    status: "idle",
    error: null,
    lastCheckedAt: null,
  };
  inflight = null;
  for (const listener of listeners) listener();
}

/** For tests only: read the current module state. */
export function __getReleasesStateForTests(): ReleasesState {
  return state;
}
