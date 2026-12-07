import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://steveqwang.github.io',
  integrations: [sitemap()],
  markdown: {
    // Code blocks get light + dark colors; CSS picks the right one.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
