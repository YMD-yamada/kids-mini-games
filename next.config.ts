import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
// Cloudflare Pages などの静的ホスティング向け（basePath なしで静的書き出し）
const isStaticExport = isGithubPages || process.env.STATIC_EXPORT === "true";
const basePath = isGithubPages ? "/kids-mini-games" : "";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  ...(isStaticExport ? { output: "export" } : {}),
  ...(isGithubPages
    ? {
        basePath,
        assetPrefix: `${basePath}/`,
      }
    : {}),
};

export default nextConfig;
