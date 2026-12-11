import { OGImageRoute } from 'astro-og-canvas';
import { defaultConfig } from '../../custom';

/** Convierte un color hexadecimal (#rrggbb) a tupla [R, G, B] para astro-og-canvas */
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [15, 20, 35];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

const bgRgb = hexToRgb(defaultConfig.theme.custom.background);
const surfaceRgb = hexToRgb(defaultConfig.theme.custom.surface);
const accentRgb = hexToRgb(defaultConfig.theme.custom.accent);

export const { getStaticPaths, GET } = await OGImageRoute({
  pages: {
    profile: {
      title: defaultConfig.meta.title || defaultConfig.profile.name,
      description: defaultConfig.meta.description || defaultConfig.profile.bio || '',
    },
  },
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [bgRgb, surfaceRgb],
    border: {
      color: accentRgb,
      width: 12,
      side: 'inline-start',
    },
    ...(defaultConfig.avatar
      ? {
          logo: {
            path: `./public${defaultConfig.avatar}`,
            size: [140],
          },
        }
      : {}),
  }),
});

