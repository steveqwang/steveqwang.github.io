import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://steveqwang.github.io', integrations: [sitemap()] });
