import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { TooltipProvider } from "@sofronzz/sekar-ui";
import { LanguageProvider } from "../i18n";
import { ComponentPlayground, hasPlayground } from "./docs/ComponentPlayground";

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = "en";
});

afterEach(() => {
  cleanup();
});

const CONFIGURED_IDS = [
  "button",
  "badge",
  "alert",
  "input",
  "textarea",
  "checkbox",
  "switch",
  "toggle-button",
  "spinner",
  "progress",
  "avatar",
  "radio-group",
  "slider",
  "select",
  "tabs",
  "accordion",
  "pagination",
  "tooltip",
];

describe("interactive playground configs", () => {
  for (const id of CONFIGURED_IDS) {
    test(`renders the playground preview and generated code for ${id}`, () => {
      expect(hasPlayground(id)).toBe(true);
      render(
        <LanguageProvider>
          <TooltipProvider>
            <ComponentPlayground docId={id} />
          </TooltipProvider>
        </LanguageProvider>,
      );
      expect(screen.getByText(/import \{/)).toBeTruthy();
      expect(screen.getByText(/Reset/i)).toBeTruthy();
    });
  }

  test("components without a config fall back to no playground", () => {
    expect(hasPlayground("tree-view")).toBe(false);
  });
});
