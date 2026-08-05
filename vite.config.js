import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vercel serves this app from the domain root, so base "/" is correct there.
// GitHub Pages serves it from https://khaled1411.github.io/adasa-blog/ (a
// subfolder matching the repo name), so only the GitHub Pages build needs
// base "/adasa-blog/" — that's what `npm run deploy` triggers via predeploy.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES ? "/adasa-blog/" : "/",
});
