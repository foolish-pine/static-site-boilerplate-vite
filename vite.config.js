import { resolve } from "path";
import { defineConfig } from "vite";

const root = resolve(__dirname, "src");

export default defineConfig({
  root,
  build: {
    outDir: resolve(__dirname, "dist"),
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        about: resolve(root, "about.html"),
      },
    },
  },
});
