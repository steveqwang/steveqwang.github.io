import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
// rehypeHeadingIds ships with Astro (it is what normally adds heading ids); running it
// first lets the heading-link plugin see the ids.
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import rehypeHeadingLinks from './src/utils/rehype-heading-links.mjs';

export default defineConfig({
  site: 'https://steveqwang.github.io',
  integrations: [mdx(), sitemap()],
  // Put the CSS inside each page. A page and its styles then always arrive together:
  // a browser holding a cached page from before a deploy can't ask for a stylesheet
  // that the deploy deleted (which showed the page unstyled).
  build: { inlineStylesheets: 'always' },
  markdown: {
    rehypePlugins: [rehypeHeadingIds, rehypeHeadingLinks],
    // Code blocks get light + dark colors; CSS picks the right one.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
