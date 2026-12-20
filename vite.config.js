import { defineConfig } from "vite";
import { resolve } from "path";

// Projekti ka kater faqe HTML, i tregojme Vite te gjitha
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        ora: resolve(__dirname, "ora.html"),
        porosia: resolve(__dirname, "porosia.html"),
        kontakti: resolve(__dirname, "kontakti.html"),
      },
    },
  },
});
