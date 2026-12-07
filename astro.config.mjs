import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://steveqwang.github.io',
  integrations: [mdx(), sitemap()],
  markdown: {
    // Code blocks get light + dark colors; CSS picks the right one.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
