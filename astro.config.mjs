import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { pageLastmod } from './src/utils/sitemapLastmod.mjs';

// Optional: set BASE_PATH in CI only when deploying to a subpath
const basePath = process.env.BASE_PATH;

export default defineConfig({
  // Set to your live domain for correct canonical URLs
  site: 'https://72ai.in',
  // Dropped project pages: send old links to the projects index
  redirects: {
    '/projects/martech': '/projects/',
    '/projects/insightbridge': '/projects/',
    '/projects/hospitality-hub': '/projects/',
    '/projects/tire-analytics': '/projects/',
  },
  ...(basePath ? { base: basePath } : {}),
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      // noindex and meta-refresh pages; tests/e2e/sitemap.spec.ts catches new ones
      filter: (page) =>
        !['/thanks/', '/careers/thanks/', '/en/careers/'].includes(new URL(page).pathname),
      serialize(item) {
        // Set custom priority and changefreq based on URL
        if (item.url === 'https://72ai.in/') {
          item.priority = 1.0;
          item.changefreq = 'daily';
        } else if (item.url.includes('/about') || item.url.includes('/solutions')) {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/projects')) {
          item.priority = 0.8;
          item.changefreq = 'weekly';
        } else if (item.url.includes('/blog')) {
          item.priority = 0.7;
          item.changefreq = 'weekly';
        } else {
          item.priority = 0.5;
          item.changefreq = 'monthly';
        }
        // Google ignores changefreq and priority but uses an accurate lastmod to schedule recrawls
        item.lastmod = pageLastmod(new URL(item.url).pathname);
        return item;
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  // Astro 7 defaults to 'jsx', which drops the space between inline elements on separate lines
  compressHTML: true,
  devToolbar: {
    enabled: false
  },
  build: {
    assets: 'assets'
  },
  markdown: {
    // The default github-dark comment colour is 3.05:1 on its own background
    shikiConfig: { theme: 'github-dark-high-contrast' }
  }
});
