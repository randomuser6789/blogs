import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://randomuser6789.github.io',
  base: '/blogs',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
