// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production URL — used for canonical links, the sitemap, and absolute OG image URLs.
// Update if the site lands on a different domain/subdomain.
export default defineConfig({
  site: 'https://cwnel.com',
  integrations: [mdx(), react(), sitemap()],
  // Old URLs from before the rebuild: the main projects moved from projects/ into log/ posts.
  redirects: {
    '/infrastructure': '/log/bulbasaur',
    '/projects/bulbasaur-infra': '/log/bulbasaur',
    '/projects/balloon': '/log/balloon',
    '/projects/10xlegal': '/log/10xlegal',
    '/projects/sprinkler-service': '/log/sprinkler',
    '/projects/pantry-bot': '/log/pantry-bot',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
