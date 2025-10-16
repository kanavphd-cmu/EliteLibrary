import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

const repoFromGitHub = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserOrOrgSite = repoFromGitHub?.endsWith(".github.io") ?? false;
const resolvedBasePath =
  process.env.VITE_BASE_PATH ??
  process.env.BASE_PATH ??
  (repoFromGitHub && !isUserOrOrgSite ? `/${repoFromGitHub}/` : "/");
const normalizedBase = resolvedBasePath.endsWith("/")
  ? resolvedBasePath
  : `${resolvedBasePath}/`;

export default defineConfig({
  base: normalizedBase,
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist", "client"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
