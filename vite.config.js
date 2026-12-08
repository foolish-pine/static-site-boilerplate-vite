import { resolve } from "path";
import { defineConfig } from "vite";

const root = resolve(import.meta.dirname, "src");

export default defineConfig({
  root,
  build: {
    outDir: resolve(import.meta.dirname, "dist"),
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        about: resolve(root, "about.html"),
      },
    },
  },
});
