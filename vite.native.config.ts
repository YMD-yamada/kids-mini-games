import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// スマホアプリ版（native/）に入れる 1 ファイルの画面を作る。ウェブ版（Next.js）とは別の入口
const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: here("./native-web"),
  base: "./",
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: [
      { find: "next/link", replacement: here("./native-web/shims/next-link.tsx") },
      { find: "next/navigation", replacement: here("./native-web/shims/next-navigation.ts") },
      { find: /^@\//, replacement: here("./") },
    ],
  },
  define: {
    "process.env.NEXT_PUBLIC_BASE_PATH": JSON.stringify(""),
  },
  build: {
    outDir: here("./dist-native"),
    emptyOutDir: true,
    assetsInlineLimit: 100_000_000,
  },
});
