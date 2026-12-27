import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { mock } from "bun:test";
import * as React from "react";
import * as JsxRuntime from "react/jsx-runtime";
import path from "node:path";

/** Register global DOM for all Bun tests. */
GlobalRegistrator.register({ url: "http://localhost/" });

// In dev, @sofronzz/sekar-ui is linked from a local folder (symlink), so
// resolving from its realpath picks up the React copy from the sekar-ui repo
// (duplicate React -> "Invalid hook call"). Force all react imports from the
// linked package to use the preview's React copy.
const uiDir = path.resolve(import.meta.dir, "../node_modules/@sofronzz/sekar-ui/dist");
for (const target of ["react", "react/jsx-runtime"]) {
  const resolved = Bun.resolveSync(target, uiDir);
  mock.module(resolved, () => (target === "react" ? React : JsxRuntime));
}

// Browser APIs not yet complete in happy-dom.
Object.defineProperty(window, "scrollTo", { value: () => undefined, writable: true });
Element.prototype.scrollIntoView = () => undefined;

// Tests must not call the real network (e.g. GitHub Releases API).
globalThis.fetch = (async () => {
  throw new Error("fetch jaringan dinonaktifkan di test");
}) as unknown as typeof fetch;
