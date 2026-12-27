import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  server: {
    host: true
  },
  devToolbar: {
    enabled: false
  },
  vite: {
    server: {
      // Allows the sandbox preview host to reach the dev server.
      allowedHosts: [".e2b.app"]
    },
    build: {
      // Keep scripts as external files so the strict CSP in public/_headers
      // (default-src 'self') never blocks them.
      assetsInlineLimit: 0
    }
  }
});
