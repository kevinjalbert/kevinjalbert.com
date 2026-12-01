import { defineConfig } from 'astro/config';
import remarkWikilinks from './integrations/remark-wikilinks.js';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import astroBrokenLinksChecker from 'astro-broken-links-checker';

// https://astro.build/config
export default defineConfig({
  // Configure to read content from the parent content directory
  srcDir: './src',

  // Ensure trailing slashes for consistent URLs
  trailingSlash: 'always',

  // Configure markdown processing
  markdown: {
    processor: unified({
      remarkPlugins: [remarkWikilinks],
    }),
    syntaxHighlight: 'shiki',
    shikiConfig: {
      theme: 'one-light',
      wrap: true
    },
  },

  // Configure site settings
  site: 'https://kevinjalbert.com/', // Update with actual domain

  // Configure build output to temp directory (configurable via env var)
  outDir: process.env.ASTRO_OUT_DIR || './dist',

  // Configure public directory (handled by scripts, not directly by Astro)
  // publicDir: './public',

  // Configure integrations
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap(),
    astroBrokenLinksChecker({
      logFilePath: 'broken-links.log', // Log broken links to a file
      throwError: true, // Fail the build if broken links are detected
      checkExternalLinks: false // Only check internal links
    })
  ]
});
