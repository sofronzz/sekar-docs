import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { App } from "../App";
import { DEV_EXPERIENCE, DOC_SECTIONS } from "./content";

const ROOT = resolve(import.meta.dir, "../..");

beforeEach(() => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  document.documentElement.lang = "en";
  document.documentElement.removeAttribute("data-sekar-theme");
});

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-sekar-theme");
});

/** Render the app at a specific hash route. */
function renderAt(hash: string) {
  window.location.hash = hash;
  return render(<App />);
}

describe("landing product experience", () => {
  test("menampilkan seluruh narasi produk utama", async () => {
    renderAt("#/");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });

    const headings = [
      /Cream, ink, purple, and hard shadows/i,
      /Built for everyday admin work/i,
      /What you can build/i,
      /Up and running in seconds/i,
      /Open, free, and ready to build together/i,
      /Install Sekar UI and start your next dashboard/i,
    ];
    for (const name of headings) {
      expect(await screen.findByRole("heading", { level: 2, name })).toBeTruthy();
    }
  });

  test("hero memiliki CTA Get Started, Explore Components, dan Live Preview", async () => {
    renderAt("#/");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });

    const getStarted = await screen.findAllByRole("link", { name: /^Get Started$/ });
    expect(getStarted.length).toBeGreaterThan(0);
    expect(getStarted.every((link) => link.getAttribute("href")?.includes("/docs/getting-started"))).toBe(
      true,
    );

    const explore = await screen.findAllByRole("link", { name: /^Explore Components$/ });
    expect(explore.length).toBeGreaterThan(0);
    expect(explore.every((link) => link.getAttribute("href")?.includes("/docs/components"))).toBe(true);

    const preview = await screen.findAllByRole("link", { name: /^Live Preview$/ });
    expect(preview.length).toBeGreaterThan(0);
    expect(preview.every((link) => link.getAttribute("href")?.includes("/preview"))).toBe(true);
  });

  test("language switch mengubah copy landing ke Bahasa Indonesia", async () => {
    renderAt("#/");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });

    const toggle = screen.getByRole("switch", { name: "Switch language" });
    fireEvent.click(toggle);

    expect(
      await screen.findByRole("heading", {
        level: 2,
        name: /Cream, ink, ungu, dan shadow yang tegas/i,
      }),
    ).toBeTruthy();
  });

  test("tombol copy perintah install memberi umpan balik tersalin", async () => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async () => undefined },
      configurable: true,
    });

    renderAt("#/");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });

    const copyButtons = await screen.findAllByRole("button", { name: "Copy to clipboard" });
    fireEvent.click(copyButtons[0]!);

    expect((await screen.findAllByText("Copied!")).length).toBeGreaterThan(0);
  });
});

describe("documentation claims", () => {
  test("tokens dan theming tidak lagi menyebut light-only dan menjelaskan dark/system", () => {
    const serialized = JSON.stringify(DOC_SECTIONS);
    expect(serialized).not.toMatch(/light-only/i);

    const theming = DOC_SECTIONS.find((section) => section.id === "theming");
    const tokens = DOC_SECTIONS.find((section) => section.id === "tokens");
    expect(theming).toBeTruthy();
    expect(tokens).toBeTruthy();

    const themingText = JSON.stringify(theming);
    expect(themingText).toMatch(/dark/i);
    expect(themingText).toMatch(/system/i);

    const tokensText = JSON.stringify(tokens);
    expect(tokensText).toMatch(/data-sekar-theme/i);
  });

  test("getting started memuat split CSS entries dan providers", () => {
    const gettingStarted = DOC_SECTIONS.find((section) => section.id === "getting-started");
    const text = JSON.stringify(gettingStarted);
    expect(text).toContain("@sofronzz/sekar-ui/tokens.css");
    expect(text).toContain("@sofronzz/sekar-ui/base.css");
    expect(text).toContain("@sofronzz/sekar-ui/utilities.css");
    expect(text).toMatch(/SekarLocaleProvider/);
  });

  test("tidak mengklaim playground props tersedia untuk semua komponen", () => {
    const dev = JSON.stringify(DEV_EXPERIENCE);
    expect(dev).not.toContain("Every component has a live preview, code example, props playground");
    expect(dev).not.toContain("Setiap komponen punya preview live, contoh kode, playground props");
    expect(dev).toContain("API reference");
    expect(dev).toContain("referensi API");
    expect(dev).toContain("growing set of components");
    expect(dev).toContain("komponen yang terus bertambah");
  });

  test("tidak mengklaim semua komponen meneruskan atribut HTML native", () => {
    const serialized = JSON.stringify(DOC_SECTIONS);
    expect(serialized).not.toContain(
      "All components forward className and native HTML attributes",
    );
    expect(serialized).not.toContain(
      "Semua komponen meneruskan className dan atribut HTML native",
    );
    expect(serialized).toContain("many also forward standard HTML attributes");
    expect(serialized).toContain("banyak di antaranya juga meneruskan atribut HTML standar");
  });

  test("docs home memakai angka yang terverifikasi", async () => {
    renderAt("#/docs");
    await screen.findByRole("heading", { level: 1, name: /Sekar UI/ }, { timeout: 5000 });
    expect((await screen.findAllByText("60+")).length).toBeGreaterThan(0);
    expect((await screen.findAllByText("170+")).length).toBeGreaterThan(0);
  });
});

describe("theme playground modes", () => {
  test("mengganti mode ke dark mengatur data-sekar-theme", async () => {
    renderAt("#/preview/theme");
    await screen.findByRole("heading", { level: 1, name: "Theme Playground" }, { timeout: 5000 });

    const darkButton = await screen.findByRole("button", { name: "Dark" });
    fireEvent.click(darkButton);

    await waitFor(() => {
      expect(document.documentElement.getAttribute("data-sekar-theme")).toBe("dark");
    });
  });
});

describe("preview icons page", () => {
  test("hanya merender ikon dan tidak crash", async () => {
    renderAt("#/preview/icons");
    await screen.findByRole("heading", { level: 1, name: "Icons" }, { timeout: 5000 });
    const tiles = document.querySelectorAll("div[title]");
    expect(tiles.length).toBeGreaterThanOrEqual(60);
    expect(screen.getByTitle("LayoutDashboard")).toBeTruthy();
  });
});

describe("SEO metadata", () => {
  test("index.html memuat title, canonical, OG absolut, dan JSON-LD valid tanpa typo URL", () => {
    const html = readFileSync(resolve(ROOT, "index.html"), "utf8");

    expect(html).toContain("<title>Sekar UI — React UI Library for Admin Dashboards</title>");
    expect(html).toContain(
      '<link rel="canonical" href="https://sofronzz.github.io/sekar-docs/" />',
    );
    expect(html).toContain(
      '<meta property="og:url" content="https://sofronzz.github.io/sekar-docs/" />',
    );
    expect(html).toContain(
      '<meta property="og:image" content="https://sofronzz.github.io/sekar-docs/og-image.png" />',
    );
    expect(html).not.toMatch(/github\.com\/sofronz(?!z)/);
    expect(html).toContain("<noscript>");
    expect(html).toContain("Sekar UI — React UI Library for Admin Dashboards");

    const script = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(script).toBeTruthy();
    const ld = JSON.parse(script![1]!) as { "@graph": Array<Record<string, unknown>> };
    expect(Array.isArray(ld["@graph"])).toBe(true);

    const app = ld["@graph"].find((node) => node["@type"] === "SoftwareApplication");
    expect(app?.url).toBe("https://sofronzz.github.io/sekar-docs/");
    expect(app?.softwareVersion).toBe("1.4.1");
    expect(app?.codeRepository).toBe("https://github.com/sofronzz/sekar-ui");
  });

  test("robots.txt dan sitemap.xml tersedia untuk GitHub Pages", () => {
    const robots = readFileSync(resolve(ROOT, "public/robots.txt"), "utf8");
    const sitemap = readFileSync(resolve(ROOT, "public/sitemap.xml"), "utf8");
    expect(robots).toContain("Sitemap: https://sofronzz.github.io/sekar-docs/sitemap.xml");
    expect(sitemap).toContain("<loc>https://sofronzz.github.io/sekar-docs/</loc>");
  });
});
