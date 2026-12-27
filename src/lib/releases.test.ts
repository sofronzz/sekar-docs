import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import {
  __getReleasesStateForTests,
  __resetReleasesStateForTests,
  compareVersions,
  getLatestStableRelease,
  getLatestStableVersion,
  normalizeTag,
  refreshReleases,
  RELEASES_SNAPSHOT,
  SNAPSHOT_LATEST_VERSION,
  sortReleases,
  summarizeReleaseBody,
  type ReleaseInfo,
} from "./releases";

/** Create a compact release fixture. */
function makeRelease(
  tag: string,
  overrides: Partial<ReleaseInfo> = {},
): ReleaseInfo {
  return {
    id: Math.floor(Math.random() * 1e6),
    tag,
    name: tag,
    url: `https://github.com/sofronzz/sekar-ui/releases/tag/${tag}`,
    publishedAt: "2025-12-25T00:00:00Z",
    prerelease: false,
    draft: false,
    body: "",
    ...overrides,
  };
}

const originalFetch = globalThis.fetch;

beforeEach(() => {
  window.sessionStorage.clear();
  __resetReleasesStateForTests();
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  __resetReleasesStateForTests();
});

describe("releases helpers", () => {
  test("normalizeTag membuang awalan v", () => {
    expect(normalizeTag("v1.3.0")).toBe("1.3.0");
    expect(normalizeTag("1.3.0")).toBe("1.3.0");
  });

  test("compareVersions mengurutkan semver dan pre-release", () => {
    expect(compareVersions("v1.3.0", "v1.2.0")).toBeGreaterThan(0);
    expect(compareVersions("v1.2.0", "v1.3.0")).toBeLessThan(0);
    expect(compareVersions("v1.3.0", "v1.3.0-beta.1")).toBeGreaterThan(0);
    expect(compareVersions("v1.3.0-beta.1", "v1.3.0")).toBeLessThan(0);
    expect(compareVersions("v1.3.0", "v1.3.0")).toBe(0);
  });

  test("sortReleases menaruh versi terbaru di depan", () => {
    const sorted = sortReleases([
      makeRelease("v1.0.1"),
      makeRelease("v1.3.0"),
      makeRelease("v1.2.0"),
      makeRelease("v1.3.0-beta.1", { prerelease: true }),
    ]);
    expect(sorted.map((release) => release.tag)).toEqual([
      "v1.3.0",
      "v1.3.0-beta.1",
      "v1.2.0",
      "v1.0.1",
    ]);
  });

  test("getLatestStableRelease melewati pre-release & draft", () => {
    const releases = [
      makeRelease("v2.0.0-beta.1", { prerelease: true }),
      makeRelease("v2.0.0", { draft: true }),
      makeRelease("v1.4.0"),
      makeRelease("v1.3.0"),
    ];
    expect(getLatestStableVersion(releases)).toBe("1.4.0");
    expect(getLatestStableRelease(releases)?.tag).toBe("v1.4.0");
  });

  test("summarizeReleaseBody mengambil paragraf pertama tanpa markdown", () => {
    const body = "Stable release of the `1.3.0` line (**supersedes** beta).\n\n### Added\n\n- item";
    expect(summarizeReleaseBody(body)).toBe("Stable release of the 1.3.0 line (supersedes beta).");
  });

  test("snapshot build-time punya rilis stabil terbaru", () => {
    expect(RELEASES_SNAPSHOT.length).toBeGreaterThan(0);
    expect(SNAPSHOT_LATEST_VERSION).toMatch(/^\d+\.\d+\.\d+/);
  });
});

describe("refreshReleases", () => {
  test("memakai data live dari GitHub API lalu cache", async () => {
    const livePayload = [
      {
        id: 1,
        tag_name: "v9.9.9",
        name: "v9.9.9",
        html_url: "https://github.com/sofronzz/sekar-ui/releases/tag/v9.9.9",
        published_at: "2026-01-01T00:00:00Z",
        prerelease: false,
        draft: false,
        body: "Release terbaru.\n\n### Added\n\n- Fitur",
      },
    ];
    globalThis.fetch = (async () =>
      new Response(JSON.stringify(livePayload), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })) as unknown as typeof fetch;

    await refreshReleases();

    const state = __getReleasesStateForTests();
    expect(state.status).toBe("ready");
    expect(state.source).toBe("live");
    expect(state.releases[0]?.tag).toBe("v9.9.9");

    // Cache is populated so the next visit within 30 minutes does not refetch.
    const cached = window.sessionStorage.getItem("sekar:releases:v1");
    expect(cached).toBeTruthy();
    expect(cached).toContain("v9.9.9");
  });

  test("gagal fetch tidak mengosongkan data (fallback snapshot)", async () => {
    globalThis.fetch = (async () => {
      throw new Error("offline");
    }) as unknown as typeof fetch;

    await refreshReleases();

    const state = __getReleasesStateForTests();
    expect(state.status).toBe("error");
    expect(state.error).toContain("offline");
    expect(state.releases.length).toBe(RELEASES_SNAPSHOT.length);
    expect(window.sessionStorage.getItem("sekar:releases:v1")).toBeNull();
  });
});
