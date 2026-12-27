import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative path so assets stay correct on a GitHub Pages project site
  // (https://user.github.io/<repo>/) or a custom domain.
  base: "./",
  plugins: [react()],
  resolve: {
    // @sofronzz/sekar-ui is linked from a local folder (symlink), so its
    // realpath has its own React node_modules. Dedupe so we always
    // use a single React instance from the preview.
    dedupe: ["react", "react-dom"],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          // Split large vendors by group so each chunk's cache stays stable
          // and does not exceed Vite's chunk size warning limit.
          if (!id.includes("node_modules")) return undefined;
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/scheduler/")
          ) {
            return "react";
          }
          if (
            id.includes("node_modules/react-router") ||
            id.includes("node_modules/@remix-run/")
          ) {
            return "router";
          }
          if (
            id.includes("node_modules/@radix-ui/") ||
            id.includes("node_modules/@floating-ui/") ||
            id.includes("node_modules/aria-hidden/") ||
            id.includes("node_modules/react-remove-scroll")
          ) {
            return "radix";
          }
          if (
            id.includes("node_modules/@sofronzz/sekar-ui/") ||
            id.includes("node_modules/class-variance-authority/") ||
            id.includes("node_modules/clsx/") ||
            id.includes("node_modules/tailwind-merge/")
          ) {
            return "sekar-ui";
          }
          return "vendor";
        },
      },
    },
  },
});
