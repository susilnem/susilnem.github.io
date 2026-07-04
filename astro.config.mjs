// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://susiltiwari.com.np',

  // Nav is a persistent sidebar on every page, so hovering a link before
  // clicking is the common case — prefetch its HTML on hover to cut
  // perceived navigation latency. Low complexity: one flag, no extra code.
  prefetch: {
    defaultStrategy: 'hover',
  },

  vite: {
    plugins: [tailwindcss()],
  },

  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },

  integrations: [mdx(), sitemap()],
});
