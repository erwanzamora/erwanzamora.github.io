import { defineConfig } from 'astro/config';

// GitHub Pages: the deploy workflow sets SITE and BASE_PATH
// (BASE_PATH is "/" for a user site, "/<repo>" for a project site).
export default defineConfig({
  site: process.env.SITE ?? 'https://erwanzamora.github.io',
  base: process.env.BASE_PATH ?? '/',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: false,
  devToolbar: { enabled: false },
});
