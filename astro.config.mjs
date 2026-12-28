// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://98danh.github.io',
  base: '/linkbox',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--title-font',
      weights: [400, 500, 600, 700],
    },
    {
      provider: fontProviders.google(),
      name: 'Josefin Sans',
      cssVariable: '--text-font',
      weights: [400, 500, 600, 700],
    },
  ],
});
