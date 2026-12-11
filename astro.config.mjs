// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Anton',
      cssVariable: '--title-font',
    },
    {
      provider: fontProviders.google(),
      name: 'Josefin Sans',
      cssVariable: '--text-font',
    },
  ],
});
