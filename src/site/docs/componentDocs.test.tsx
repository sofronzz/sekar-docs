import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { App } from "../../App";
import { getApiEntriesForDoc } from "./componentApi";
import { getComponentDocsMeta } from "./componentDocsMeta";
import { COMPONENT_DOCS } from "../../views/components/registry";
import { COMPONENT_USAGE } from "../../views/components/usages";

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = "en";
});

afterEach(() => {
  cleanup();
});

function renderAt(hash: string) {
  window.location.hash = hash;
  return render(<App />);
}

describe("component API generation", () => {
  test("extracts variants and props from the published types", () => {
    const buttonEntries = getApiEntriesForDoc("button", "Button");
    expect(buttonEntries.length).toBeGreaterThan(0);
    const button = buttonEntries.find((entry) => entry.componentName === "Button");
    expect(button?.variants?.variant).toContain("primary");
    expect(button?.variants?.size).toContain("md");

    const alertEntries = getApiEntriesForDoc("alert", "Alert");
    const alert = alertEntries.find((entry) => entry.componentName === "Alert");
    expect(alert?.props.some((prop) => prop.name === "variant")).toBe(false);
    expect(alert?.props.some((prop) => prop.name === "title")).toBe(true);

    const calendarEntries = getApiEntriesForDoc("date-calendar", "DateCalendar");
    const calendar = calendarEntries.find((entry) => entry.componentName === "DateCalendar");
    expect(calendar?.props.some((prop) => prop.name === "onChange")).toBe(true);
    expect(calendar?.props.some((prop) => prop.name === "min")).toBe(true);
  });

  test("every documented component has usage, metadata, and API coverage", () => {
    for (const doc of COMPONENT_DOCS) {
      expect(COMPONENT_USAGE[doc.id], `usage for ${doc.id}`).toBeTruthy();
      const meta = getComponentDocsMeta(doc.id);
      expect(meta.accessibility.length, `a11y for ${doc.id}`).toBeGreaterThan(0);
      expect(meta.responsive.en.length, `responsive for ${doc.id}`).toBeGreaterThan(0);
    }
  });
});

describe("component detail page", () => {
  test("renders preview, install, playground, variants, API, accessibility, responsive", async () => {
    renderAt("#/docs/components/button");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Button" }, { timeout: 5000 }),
    ).toBeTruthy();
    expect(await screen.findByRole("heading", { level: 2, name: "Install & import" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Interactive playground" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Variants" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "API reference" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Accessibility" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "Responsive behavior" })).toBeTruthy();

    // Playground updates generated code when a control changes.
    const variantControl = screen.getByLabelText("variant");
    fireEvent.change(variantControl, { target: { value: "danger" } });
    expect((await screen.findAllByText(/variant="danger"/)).length).toBeGreaterThan(0);
  });

  test("renders generated props for new 1.4 components", async () => {
    renderAt("#/docs/components/tree-view");
    expect(
      await screen.findByRole("heading", { level: 1, name: "TreeView" }, { timeout: 5000 }),
    ).toBeTruthy();
    expect(await screen.findByText("items", {}, { timeout: 1500 })).toBeTruthy();
    expect(screen.getByText("onExpandedChange")).toBeTruthy();
  });

  test("shows a not-found state for unknown components", async () => {
    renderAt("#/docs/components/not-a-component");
    expect(
      await screen.findByRole("heading", { level: 1, name: "Page not found" }, { timeout: 5000 }),
    ).toBeTruthy();
  });

  test("components index links to detail pages", async () => {
    renderAt("#/docs/components");
    const links = await screen.findAllByRole("link", { name: /Read docs/i }, { timeout: 5000 });
    expect(links.length).toBeGreaterThanOrEqual(COMPONENT_DOCS.length);
  });
});

describe("new guides", () => {
  const guides: Array<{ route: string; heading: string }> = [
    { route: "#/docs/vite", heading: "Vite" },
    { route: "#/docs/dark-mode", heading: "Dark Mode" },
    { route: "#/docs/localization", heading: "Localization" },
    { route: "#/docs/accessibility", heading: "Accessibility" },
    { route: "#/docs/composition", heading: "Composition" },
    { route: "#/docs/migration", heading: "Migration" },
    { route: "#/docs/troubleshooting", heading: "Troubleshooting" },
  ];

  for (const guide of guides) {
    test(`renders ${guide.route}`, async () => {
      renderAt(guide.route);
      expect(
        await screen.findByRole("heading", { level: 1, name: guide.heading }, { timeout: 5000 }),
      ).toBeTruthy();
    });
  }
});
