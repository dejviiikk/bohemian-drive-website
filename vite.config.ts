import { defineConfig } from "vite";
import { resolve } from "node:path";
const routes = [
  "",
  "o-hre",
  "stazeni",
  "novinky",
  "podpora",
  "prava",
  "soukromi",
  "en",
  "en/about",
  "en/download",
  "en/news",
  "en/support",
  "en/rights",
  "en/privacy",
];
export default defineConfig({
  root: ".generated",
  publicDir: "../public",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(
        routes.map((route, i) => [
          `page${i}`,
          resolve(".generated", route, "index.html"),
        ]),
      ),
    },
  },
});
