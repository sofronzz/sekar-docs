# Plan: Ambil Releases Otomatis dari GitHub + Halaman Riwayat Releases

## 1. Ringkasan & Pendekatan Teknis

**Bisa.** GitHub menyediakan REST API publik:
`GET https://api.github.com/repos/sofronzz/sekar-ui/releases?per_page=...` (CORS terbuka, tanpa token).

Supaya tetap akurat *dan* tahan rate limit (60 request/jam per IP untuk request anonim), dipakai **hybrid 2 lapis**:

1. **Build-time snapshot (sumber utama):** script `scripts/fetch-releases.mjs` memanggil GitHub API saat `bun run build` (dan di CI workflow deploy), lalu menulis snapshot terurut (terbaru di atas) ke `src/generated/releases.json`. Snapshot ini di-bundle ke app sehingga halaman releases langsung punya konten valid, indexable, dan bebas rate limit untuk pengunjung.
2. **Runtime refresh (opsional, best-effort):** saat halaman Releases dibuka, browser fetch API GitHub dengan cache `sessionStorage` (TTL 30 menit). Kalau sukses dan ada versi lebih baru dari snapshot, tampilan di-update; kalau gagal / rate-limited / offline, tetap pakai snapshot. Tidak ada yang kosong/error.

**Versi terbaru tidak di-hardcode lagi:** `SITE.version`, eyebrow hero, dan label "Baru di x.y.z" diambil dari release stabil terbaru di data releases (fallback ke snapshot kalau fetch gagal).

**Trade-off:** build gagal kalau tidak ada internet *dan* snapshot belum ada — diatasi dengan fallback: kalau script fetch gagal, build tetap jalan memakai `src/generated/releases.json` yang sudah ada (script exit 0 dengan warning), jadi CI tidak pernah merah karena GitHub down. Alternatif runtime-only (tanpa snapshot) ditolak karena bisa rate-limit/offline dan halaman kosong.

**Rendering changelog:** body release dari GitHub berupa Markdown. Tidak menambah dependency baru — dibuat renderer Markdown ringan (heading, list, paragraf, inline code, bold, link, code block) yang merender ke elemen React (tanpa `dangerouslySetInnerHTML`, jadi aman dari XSS).

**Pre-release/draft:** draft tidak dikembalikan API publik; release dengan `prerelease: true` tetap ditampilkan dengan badge "Pre-release" tapi tidak dipakai sebagai "versi terbaru" (latest stable = release `prerelease: false` pertama).

**Package.json:** ditambah script `releases:sync-package` untuk membaca tag release stabil terbaru dan men-set dependency `@sofronzz/sekar-ui` di `package.json` ke versi itu (manual / bisa dipanggil di CI sebelum install). Tidak dijalankan otomatis saat `bun run build` agar lockfile tidak berubah diam-diam.

## 2. Daftar File Terdampak

### Baru

| File | Tanggung jawab |
| --- | --- |
| `scripts/fetch-releases.mjs` | Fetch GitHub releases → normalisasi (`tag`, `name`, `publishedAt`, `prerelease`, `url`, `body`) → tulis `src/generated/releases.json`; exit 0 + warning bila gagal & snapshot lama ada |
| `scripts/sync-sekar-version.mjs` | Ambil release stabil terbaru dari GitHub/npm, update dependency `@sofronzz/sekar-ui` di `package.json` |
| `src/lib/releases.ts` | Tipe `ReleaseInfo`, `loadReleases()` (runtime fetch + cache + fallback snapshot), `useReleases()` hook, `getLatestStableVersion()` |
| `src/site/docs/DocsReleasesPage.tsx` | Halaman `/docs/releases`: daftar release (versi, tanggal, badge latest/pre-release, link GitHub), body Markdown ter-render, loading/error state |
| `src/site/docs/ReleaseMarkdown.tsx` | Renderer Markdown ringan → React elements |
| `src/generated/releases.json` | Snapshot hasil script (di-generate, di-commit) |

### Diubah

| File | Perubahan |
| --- | --- |
| `src/App.tsx` | Route `docs/releases` (lazy load halaman) |
| `src/site/content.ts` | Hapus hardcode versi (`SITE.version`, `HERO.eyebrow`, callout "Baru di") → pakai helper versi dinamis; tambah `DOC_NAV` entry `releases` di grup `guides` |
| `src/site/docs/DocsPage.tsx` | Pastikan pager/section tetap jalan (releases jadi section statis di nav, bukan `DOC_SECTIONS`) |
| `src/site/docs/DocsBreadcrumb.tsx` / `DocsPager.tsx` | Transisi dari/ke halaman releases |
| `src/site/SiteLayout.tsx` | Link "Changelog/Releases" di navbar/footer (opsional, pakai `SITE.repoUrl + /releases`) |
| `src/i18n.tsx` | Label baru (releases, latest, pre-release, published, error/retry, dll.) |
| `package.json` | Script `releases:fetch`, `releases:sync-package`; build menjalankan fetch |
| `.github/workflows/deploy.yml` | Jalankan `bun run releases:fetch` sebelum build |
| `src/App.smoke.test.tsx` | Test route `/docs/releases` tampil dengan snapshot |

## 3. Langkah Eksekusi Detail (Bernomor)

1. **Script fetch** — `scripts/fetch-releases.mjs`: `fetch("https://api.github.com/repos/sofronzz/sekar-ui/releases?per_page=30", { headers: { Accept: "application/vnd.github+json", "User-Agent": "sekar-preview-build" } })`, map field yang dibutuhkan, urut `publishedAt` desc, tulis JSON pretty. Jika `res.ok === false` / network error: baca snapshot lama, log warning, exit 0 (jika snapshot lama tak ada, exit 1).
2. **Script sync versi** — `scripts/sync-sekar-version.mjs`: ambil release stabil terbaru (lewati `prerelease`/`draft`), parse `tag_name` (`v1.3.0` → `1.3.0`), tulis ulang dependency di `package.json` dengan caret, log hasil.
3. **Library releases** — `src/lib/releases.ts`: import snapshot JSON; expose `useReleases()` dengan state `{ releases, source: "snapshot" | "live", loading, error, refresh }`. Runtime fetch dibungkus `AbortController` timeout (mis. 8s) + cache `sessionStorage` (`sekar:releases:v1`, TTL 30m). Fungsi murni `getLatestStableVersion(releases)` & `formatReleaseDate()` agar mudah dites.
4. **Markdown renderer** — `ReleaseMarkdown.tsx`: parse per baris (heading `###`, bullet `- `, paragraf, code fence ```` ``` ````) + inline (`` `code` ``, `**bold**`, `[text](url)` dengan validasi protokol `http/https`) → React nodes.
5. **Halaman releases** — `DocsReleasesPage.tsx`: header + tombol refresh/retry, list kartu per release (nama, tag, tanggal terformat sesuai locale `lang`, badge "Latest"/"Pre-release", link ke halaman GitHub release), body via `ReleaseMarkdown`. Pakai komponen Sekar (`Badge`, `Button`, `Card`, `ContentState`, `Skeleton`) dan gaya panel docs yang sama.
6. **Versi dinamis** — di `content.ts` ubah `SITE.version`/`HERO.eyebrow`/callout agar menerima versi dari data releases; komponen yang memakainya (`SiteLayout`, `Donate`, `Hero`) membaca `useReleases()` (tetap punya fallback snapshot sehingga render pertama langsung benar). Callout "Baru di <latest>": judul dinamis dari versi terbaru, teksnya diambil dari ringkasan release (atau tetap teks manual dengan versi dinamis — dipilih: judul + versi dinamis, isi diambil dari body release terbaru bila tersedia).
7. **Navigasi & route** — tambah entry `releases` di `DOC_NAV` (grup `guides`), route `/docs/releases` di `App.tsx` (lazy), pastikan `DocsBreadcrumb`/`DocsPager` menangani section non-`DOC_SECTIONS`.
8. **i18n** — tambah key dwibahasa untuk seluruh label halaman.
9. **Package & CI** — update script `package.json` (`releases:fetch`, `releases:sync-package`), jalankan fetch di `deploy.yml` sebelum `bun run build`, lalu commit snapshot `src/generated/releases.json` hasil generate.
10. **Test & validasi** — tambah test untuk `getLatestStableVersion`, cache/fallback `loadReleases` (mock fetch), smoke test route `/docs/releases`; jalankan `bun run typecheck`, `bun test`, `bun run build`.

## 4. Analisis Risiko & Edge Case

1. **Rate limit GitHub API (60/jam/IP anonim):** mitigated oleh snapshot build-time + cache `sessionStorage` + fallback diam-diam ke snapshot. Tanpa token tidak ada risiko bocor secret.
2. **GitHub down / network CI gagal:** script fetch tidak boleh menggagalkan build; fallback ke snapshot lama + warning.
3. **Release pre-release / draft / tag aneh:** draft sudah tidak muncul di API publik; filter `prerelease` untuk "latest stable"; parsing tag defensif (strip prefix `v`).
4. **XSS dari Markdown GitHub:** tidak pakai `dangerouslySetInnerHTML`; link hanya diizinkan `http:`/`https:`; teks selalu di-escape oleh React.
5. **Data tidak konsisten / versi mundur:** snapshot & live bisa beda; merge pakai perbandingan versi semver sederhana, live hanya menimpa bila lebih baru / date lebih baru.
6. **SSR/hydration:** jangan akses `window`/`sessionStorage` di luar effect; render awal selalu dari snapshot JSON (deterministik).
7. **Ukuran bundle:** snapshot di-commit & di-bundle; batasi `per_page` (mis. 30) dan body disimpan apa adanya (bisa beberapa KB–ratusan KB) — bila terlalu besar, pangkas body release lama atau simpan `per_page=15`.
8. **Bahasa:** body release dari GitHub hanya Bahasa Inggris; UI label tetap dwibahasa, dan diberi catatan kecil bahwa isi release mengikuti sumber GitHub.
9. **Bahasa routing hash:** `/docs/releases` tetap di bawah `HashRouter` yang sama, tidak perlu rule 404 server.
10. **Build determinisme:** `bun.lock` tidak berubah otomatis (sync versi package manual/terpisah), sehingga build tetap reproducible.
