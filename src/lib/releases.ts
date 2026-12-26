import * as React from "react";
import snapshot from "../generated/releases.json";

/** Data satu rilis Sekar UI hasil normalisasi payload GitHub Releases. */
export interface ReleaseInfo {
  id: number;
  /** Tag git, mis. `v1.3.0`. */
  tag: string;
  /** Nama rilis bila diisi di GitHub. */
  name: string | null;
  /** URL halaman rilis di GitHub. */
  url: string;
  /** Tanggal publikasi ISO 8601. */
  publishedAt: string;
  /** True untuk pre-release (beta/rc). */
  prerelease: boolean;
  /** Hanya ada di payload API; draft tidak ditampilkan. */
  draft: boolean;
  /** Catatan rilis dalam format Markdown. */
  body: string;
}

/** Status pengambilan data rilis live. */
export type ReleasesStatus = "idle" | "loading" | "ready" | "error";

/** State yang dikonsumsi komponen lewat `useReleases`. */
export interface ReleasesState {
  releases: ReleaseInfo[];
  /** `snapshot` = hasil build-time, `live` = hasil fetch browser. */
  source: "snapshot" | "live";
  status: ReleasesStatus;
  error: string | null;
  lastCheckedAt: number | null;
}

/** Endpoint publik GitHub Releases (CORS terbuka, tanpa token). */
export const GITHUB_RELEASES_API =
  "https://api.github.com/repos/sofronzz/sekar-ui/releases?per_page=30";

const CACHE_KEY = "sekar:releases:v1";
const CACHE_TTL_MS = 30 * 60 * 1000;
const FETCH_TIMEOUT_MS = 8000;

type SnapshotFile = { fetchedAt?: string; releases?: ReleaseInfo[] };

/** Normalisasi satu item payload GitHub Releases menjadi `ReleaseInfo`. */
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

/** Buang awalan `v` dari tag agar menjadi versi semver (`1.3.0`). */
export function normalizeTag(tag: string): string {
  return tag.replace(/^v/i, "").trim();
}

/**
 * Bandingkan dua tag/versi semver, termasuk suffix pre-release.
 *
 * @returns angka negatif bila `a` lebih lama, positif bila `a` lebih baru.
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

/** Urutkan rilis dari versi terbaru ke terlama. */
export function sortReleases(releases: ReleaseInfo[]): ReleaseInfo[] {
  return [...releases].sort(
    (a, b) =>
      compareVersions(b.tag, a.tag) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
}

/** Ambil rilis stabil (bukan pre-release/draft) terbaru. */
export function getLatestStableRelease(releases: ReleaseInfo[]): ReleaseInfo | null {
  const sorted = sortReleases(releases.filter((release) => !release.prerelease && !release.draft));
  return sorted[0] ?? null;
}

/** Ambil versi semver rilis stabil terbaru, atau `null` bila tidak ada. */
export function getLatestStableVersion(releases: ReleaseInfo[]): string | null {
  const latest = getLatestStableRelease(releases);
  return latest ? normalizeTag(latest.tag) : null;
}

/** Potong markdown rilis menjadi ringkasan teks satu paragraf (untuk callout). */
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

/** Format tanggal rilis sesuai locale bahasa aktif. */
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

/** Versi stabil terbaru dari snapshot build-time (selalu tersedia synchronous). */
export const SNAPSHOT_LATEST_VERSION = getLatestStableVersion(snapshotReleases) ?? "1.3.0";

/** Snapshot rilis hasil build-time. */
export const RELEASES_SNAPSHOT: ReleaseInfo[] = snapshotReleases;

/** Pilih daftar rilis yang versi terbarunya lebih baru. */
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
    // Cache gagal ditulis (storage penuh/private mode) — abaikan.
  }
}

/** Fetch rilis langsung dari GitHub API dengan timeout & validasi payload. */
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
 * Segarkan data rilis dari GitHub (best-effort).
 *
 * Memakai cache `sessionStorage` bila masih segar, kecuali `force` bernilai
 * true. Bila fetch gagal, data sebelumnya (snapshot/live) dipertahankan.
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
 * Hook data rilis Sekar UI: render awal memakai snapshot build-time, lalu
 * otomatis refresh ke GitHub API di browser (dengan cache & fallback).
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
 * Hook versi stabil terbaru Sekar UI (dari snapshot lalu di-update live).
 * Dipakai untuk badge versi di navbar/footer dan eyebrow hero.
 */
export function useLatestVersion(): string {
  const { releases } = useReleases();
  return getLatestStableVersion(releases) ?? SNAPSHOT_LATEST_VERSION;
}

/** Hanya untuk test: reset state & cache modul. */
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

/** Hanya untuk test: baca state modul saat ini. */
export function __getReleasesStateForTests(): ReleasesState {
  return state;
}
