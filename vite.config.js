import { defineConfig } from "vite";
import { resolve } from "path";

// Projekti ka tre faqe HTML, ndaj i tregojme Vite-it te gjitha
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        ora: resolve(__dirname, "ora.html"),
        porosia: resolve(__dirname, "porosia.html"),
      },
    },
  },
});
