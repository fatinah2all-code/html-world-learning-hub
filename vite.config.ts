import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isGitHubPages = process.env["GITHUB_PAGES"] === "true";
const repositoryName = process.env["VITE_REPO_NAME"] || "html-world-new";

export default defineConfig({
  vite: {
    base: isGitHubPages ? `/${repositoryName}/` : "/",
  },
  ...(isGitHubPages ? { nitro: false } : {}),
  tanstackStart: {
    server: { entry: "server" },
    pages: [],
    ...(isGitHubPages ? { spa: { enabled: true, maskPath: "/", prerender: { outputPath: "/index" } } } : {}),
    prerender: {
      enabled: isGitHubPages,
      autoStaticPathsDiscovery: false,
      crawlLinks: false,
      failOnError: true,
      concurrency: 4,
    },
  },
});
