import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  devToolbar: { enabled: false },
  site: 'https://sugandham-bakes.in',
  integrations: [
    tailwind({ applyBaseStyles: false }), // global.css imported manually in BaseLayout.astro
    svelte(),
    sitemap(),
  ],
  image: {
    // Use Sharp for image optimization
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  compressHTML: true,
});
