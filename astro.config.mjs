import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [],
  site: 'https://hubbusiness.com.br',
  trailingSlash: 'never',
  output: 'static',
  compressHTML: true,
  build: {
    assets: '_assets',
  },
  vite: {
    build: {
      cssCodeSplit: true,
    },
  },
});
